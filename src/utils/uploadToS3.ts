// utils/uploadToS3.ts
import axios from 'axios'

const host = 'https://api.a-protocol.com'

export async function uploadFileToS3(file: File, key: string, contentType: string) {
  const presignedRes = await axios.post(`${host}/upload-url`, {
      filename: key,
      contentType: contentType,
  })

  const { uploadUrl } = presignedRes.data

  await axios.put(uploadUrl, file, {
    headers: {
      'Content-Type': contentType,
      'Accept': '*/*',
    },
    withCredentials: false
  })

  return { key, url: `https://assets.a-protocol.com/${key}` }
}

export async function uploadBlobToS3(blob: Blob, key: string, contentType: string) {
  const presignedRes = await axios.post(`${host}/upload-url`, {
    filename: key,
    contentType: contentType,
  })

  const { uploadUrl } = presignedRes.data

  await axios.put(uploadUrl, blob, {
    headers: {
      'Content-Type': contentType,
      'Accept': '*/*',
    },
    withCredentials: false
  })

}