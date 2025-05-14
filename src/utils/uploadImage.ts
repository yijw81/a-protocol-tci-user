import { S3Client } from '@aws-sdk/client-s3'
import { Upload } from '@aws-sdk/lib-storage'
const env = process.env.NODE_ENV || 'development'

const s3 = new S3Client({
  region: 'ap-northeast-2', // S3 버킷의 리전
  credentials: {
    accessKeyId: 'AKIASU566NTH32RPOG4W',
    secretAccessKey: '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',
  },
});

export async function uploadImage(file: File, process: string, storage: string) {
  if (storage === 's3') {
    return await uploadToS3(file, process);
  }

  return null;
}

async function uploadToS3 (file: File, process: string) {
  if (!file) {
    return
  }
  const randomStr: string = Math.random().toString(36).substring(2, 12);
  const ext: string | undefined = file.name.split('.').pop();
  const newFilename: string = `${randomStr}.${ext}`;
  const myBucket: string = 'a-protocol-assets';
  const key: string = `${process}/${env}/${newFilename}`;

  const contentType = file.type || 'application/octet-stream';

  const uploadParams = {
    Bucket: myBucket,
    Key: key,
    Body: file,
    ContentType: contentType,
  };

  try {
    const upload = new Upload({
      client: s3,
      params: uploadParams,
    });

    upload.on('httpUploadProgress', (progress) => {
    });

    await upload.done();
  } catch (error) {
    console.error('Error uploading file:', error);
  }

  return key;
}
