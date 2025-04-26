<template>
  <div class="flex flex-col justify-center">
    <div class="flex justify-end mt-4">
      <button class="" @click="clearCanvas">지우기</button>
      <button class="ml-4" @click="saveSignature" v-if="!saved">저장</button>
    </div>
    <div class="mt-4">
      <canvas
        ref="canvas"
        width="300"
        height="200"
        style="border:1px solid #ddd; margin: 0 auto"
      ></canvas>
    </div>
  </div>
</template>

<script>
import SignaturePad from 'signature_pad';
import { S3Client } from '@aws-sdk/client-s3';
import { Upload } from '@aws-sdk/lib-storage';

export default {
  data() {
    return {
      signaturePad: null,
      s3: null,
      uploadedFileKey: null, // 업로드된 파일의 키를 저장할 변수 (필요에 따라 활용)
      saved: false,
    };
  },
  mounted() {
    // 캔버스 초기화
    const canvas = this.$refs.canvas;
    this.signaturePad = new SignaturePad(canvas, {
      backgroundColor: 'rgb(255, 255, 255)',
      penColor: 'rgb(0, 0, 0)',
    });

    // S3 클라이언트 생성 (실제 서비스에서는 보안에 주의)
    this.s3 = new S3Client({
      region: 'ap-northeast-2', // S3 버킷의 리전
      credentials: {
        accessKeyId: 'AKIASU566NTHUAKAMVNS',
        secretAccessKey: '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',
      },
    });
  },
  methods: {
    clearCanvas() {
      this.signaturePad.clear();
      this.saved = false
      this.$emit('uploaded', null);
    },
    // dataURL을 Blob으로 변환하는 헬퍼 함수
    dataURLToBlob(dataURL) {
      const arr = dataURL.split(',');
      const mime = arr[0].match(/:(.*?);/)[1];
      const bstr = atob(arr[1]);
      let n = bstr.length;
      const u8arr = new Uint8Array(n);
      while (n--) {
        u8arr[n] = bstr.charCodeAt(n);
      }
      return new Blob([u8arr], { type: mime });
    },
    async saveSignature() {
      if (this.signaturePad.isEmpty()) {
        alert('서명이 필요합니다.');
        return;
      }
      // 서명을 dataURL로 추출
      const dataURL = this.signaturePad.toDataURL();
      // dataURL을 Blob으로 변환 후 File 객체 생성
      const blob = this.dataURLToBlob(dataURL);
      // File 객체 생성 시 파일명이 필요합니다.
      const file = new File([blob], 'signature.png', { type: blob.type });

      try {
        // 빈 객체를 document로 넘겨서 업로드 후 파일 키를 저장할 수 있습니다.
        const key = await this.uploadToS3(file);
        this.uploadedFileKey = key;
      } catch (error) {
        console.error('업로드 에러:', error);
      }
    },
    // S3로 파일 업로드하는 함수
    async uploadToS3(file) {
      // 랜덤 문자열로 파일명 생성
      let randomStr = Math.random().toString(36).substring(2, 12);
      const ext = file.name.split('.').pop();
      let newFilename = `${randomStr}.${ext}`;
      let env = 'development';
      const myBucket = 'a-protocol-assets';
      let key = `${env}/signature/${newFilename}`;

      const uploadParams = {
        Bucket: myBucket,
        Key: key,
        Body: file,
      };

      try {
        const upload = new Upload({
          client: this.s3, // 컴포넌트의 s3 인스턴스 사용
          params: uploadParams,
        });

        upload.on('httpUploadProgress', (progress) => {
        });

        await upload.done();
        // 필요에 따라 document 객체에 파일 키를 저장
        this.$emit('uploaded', key);
        this.saved = true
      } catch (error) {
        console.error('Error uploading file:', error);
        throw error;
      }

      return key;
    },
  },
};
</script>
