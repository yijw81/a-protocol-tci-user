import { S3Client } from '@aws-sdk/client-s3'
import { Upload } from '@aws-sdk/lib-storage'
import ExifReader from 'exifreader';

const env = process.env.NODE_ENV || 'development'

const s3 = new S3Client({
  region: 'ap-northeast-2', // S3 버킷의 리전
  credentials: {
    accessKeyId: 'AKIASU566NTH32RPOG4W',
    secretAccessKey: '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',
  },
});

async function getOrientation(file: File): Promise<number> {
  const buffer = await file.arrayBuffer()
  const tags = ExifReader.load(buffer)
  return tags.Orientation?.value || 1
}

// Orientation 기준 회전 처리
function drawRotatedImage(img: HTMLImageElement, orientation: number): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')!
  const width = img.width
  const height = img.height

  // Orientation 5~8은 가로/세로 전환
  if ([5, 6, 7, 8].includes(orientation)) {
    canvas.width = height
    canvas.height = width
  } else {
    canvas.width = width
    canvas.height = height
  }

  ctx.save()

  switch (orientation) {
    case 2: ctx.translate(width, 0); ctx.scale(-1, 1); break                // horizontal flip
    case 3: ctx.translate(width, height); ctx.rotate(Math.PI); break       // 180°
    case 4: ctx.translate(0, height); ctx.scale(1, -1); break              // vertical flip
    case 5: ctx.rotate(0.5 * Math.PI); ctx.scale(1, -1); break             // vertical flip + 90° CW
    case 6: ctx.translate(height, 0); ctx.rotate(0.5 * Math.PI); break     // 90° CW
    case 7: ctx.translate(height, 0); ctx.rotate(0.5 * Math.PI); ctx.scale(-1, 1); break // flip + rotate
    case 8: ctx.translate(0, width); ctx.rotate(-0.5 * Math.PI); break     // 90° CCW
    default: break // 1: no rotation
  }

  ctx.drawImage(img, 0, 0)
  ctx.restore()

  return canvas
}

async function rotateResizeAndCompress(file: File): Promise<Blob> {
  const orientation = await getOrientation(file)

  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const img = new Image()
      img.onload = async () => {
        const maxSize = 1024
        const originalWidth = img.width
        const originalHeight = img.height

        const scale = 1 // Math.min(maxSize / originalWidth, maxSize / originalHeight, 1)
        const scaledWidth = originalWidth * scale
        const scaledHeight = originalHeight * scale

        const isRotated = [5, 6, 7, 8].includes(orientation)

        const canvas = document.createElement('canvas')
        canvas.width = isRotated ? scaledHeight : scaledWidth
        canvas.height = isRotated ? scaledWidth : scaledHeight

        const ctx = canvas.getContext('2d')!
        ctx.save()

        // ✅ 반드시 회전된 좌표계 기준으로 scaled 크기로 drawImage
        ctx.drawImage(img, 0, 0, scaledWidth, scaledHeight)
        ctx.restore()

        // ✅ 압축 반복
        let quality = 0.8
        let blob: Blob | null = null
        while (quality >= 0.5) {
          const dataURL = canvas.toDataURL('image/jpeg', quality)
          blob = await fetch(dataURL).then(res => res.blob())
          if (blob.size <= 2 * 1024 * 1024) break
          quality -= 0.1
        }

        if (blob && blob.size <= 2 * 1024 * 1024) {
          resolve(blob)
        } else {
          reject(new Error('2MB 이하로 압축 실패'))
        }
      }

      img.onerror = reject
      img.src = e.target?.result as string
    }

    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}


export async function uploadImage(file: File, process: string, storage: string) {
  if (storage === 's3') {
    return await uploadToS3(file, process);
  }

  return null;
}

export async function uploadToS3(file: File, process: string) {
  if (!file) return

  const randomStr = Math.random().toString(36).substring(2, 12)
  const ext = file.name.split('.').pop()
  const newFilename = `${randomStr}.${ext}`
  const myBucket = 'a-protocol-assets'
  const key = `${process}/${env}/${newFilename}`
  const contentType = file.type || 'application/octet-stream'

  try {
    const cleanBlob = await rotateResizeAndCompress(file)

    const uploadParams = {
      Bucket: myBucket,
      Key: key,
      Body: cleanBlob,
      ContentType: contentType,
    }

    const upload = new Upload({
      client: s3,
      params: uploadParams,
    })

    upload.on('httpUploadProgress', (progress) => {
      // 진행률 처리
    })

    await upload.done()
    return key
  } catch (err) {
    console.error('S3 업로드 중 오류 발생:', err)
    throw err
  }
}
