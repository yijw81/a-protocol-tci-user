<script setup lang="ts">
import Step0 from '@/components/ApplyInsuranceDetails/Step0.vue'
import Step01 from '@/components/ApplyInsuranceDetails/Step0-1.vue'
import Step1 from '@/components/ApplyInsuranceDetails/Step1.vue'
import Step2 from '@/components/ApplyInsuranceDetails/Step2.vue'
import Step3 from '@/components/ApplyInsuranceDetails/Step3.vue'
import Step4 from '@/components/ApplyInsuranceDetails/Step4.vue'
import Step5 from '@/components/ApplyInsuranceDetails/Step5.vue'
import Step6 from '@/components/ApplyInsuranceDetails/Step6.vue'
import MobileLayout from '@/layouts/MobileLayout.vue'
import { onMounted, ref, toRefs } from 'vue'
import { useInsuranceClaimStore } from '@/stores/Insurance/useInsuranceClaimStore'
import { useAuth } from '@/stores/Auth/useAuth'
import CryptoJS from "crypto-js";

const { fetchUser } = useAuth()
const { user } = toRefs(useAuth())

const { saveInsuranceClaim } = useInsuranceClaimStore()
const currentStep = ref(0)

const insuranceClaim = ref({
  insuranceId: -1,
  institutionId: -1,
  docs: [
  ],
})

function nextClicked(params={}) {
  insuranceClaim.value = { ...insuranceClaim.value, ...params }
  currentStep.value++
}

const INIStdPay = window.INIStdPay;
const IMP = window.IMP;
onMounted(async () => {
  await fetchUser()
})

async function paymentByPortone() {
  if (IMP) {
    IMP.init('imp61836801');
  }

  const merchantUid = new Date();
  const docs = insuranceClaim.value.docs
  const total = docs.reduce((acc, doc) => acc + doc.amount, 0)

  if (total > 0) {
    if (IMP) {
      IMP.request_pay(
        {
          pg: 'html5_inicis.INIpayTest',
          channelKey: 'channel-key-566f5460-bbdf-4213-acd7-f522e12f3fa3',
          pay_method: 'card',
          merchant_uid: `order_${merchantUid.getTime()}`,
          name: `보험청구`,
          amount: total,
          buyer_email: user.value.email,
          buyer_name: user.value.name,
          buyer_tel: user.value.phoneNumber,
          buyer_addr: user.value.address,
          buyer_postcode: "",

        },
        async (rsp: any) => {
          if (rsp.imp_uid && rsp.success) {
            await saveInsuranceClaim(insuranceClaim.value)
            currentStep.value++
          } else {
            console.error('error', rsp);
          }
        }
      );
    }
  } else {
    await saveInsuranceClaim(insuranceClaim.value)
    currentStep.value++
  }
}

async function payment() {
  const mid = "INIpayTest";                                               // 상점아이디
  const signKey = "SU5JTElURV9UUklQTEVERVNfS0VZU1RS";

  const docs = insuranceClaim.value.docs
  const total = docs.reduce((acc, doc) => acc + doc.amount, 0)
  if (total > 0) {
    // const oid =
    const timestamp = (new Date()).getTime()
    const oid = `Order-${insuranceClaim.value?.institutionId}-${user.value?.id}-${timestamp}`
    const signature = `oid=${oid}&price=${total}&timestamp=${timestamp}`
    const verification = `oid=${oid}&price=${total}&signKey=${signKey}&timestamp=${timestamp}`
    const hashedSignature = CryptoJS.SHA256(signature).toString(CryptoJS.enc.Hex);
    const hashedVerification = CryptoJS.SHA256(verification).toString(CryptoJS.enc.Hex);
    const mKey = CryptoJS.SHA256(signKey).toString(CryptoJS.enc.Hex);
    const host = `${window.location.protocol}//${window.location.host}`

    const paymentData = {
      boolCard: true,
      version: "1.0", // 결제 버전
      gopaymethod: "Card", // 결제 방법
      mid: mid,
      oid: oid, // 주문 번호
      price: total.toString(), // 결제 금액
      timestamp: timestamp.toString(), // 주문 시각
      use_chkfake: "Y",
      signature: hashedSignature,
      verification: hashedVerification,
      currency: "WON",
      mKey: mKey,
      goodname: "보험 청구", // 상품 이름
      buyername: user.value.name, // 구매자 이름
      buyertel: user.value.phoneNumber, // 구매자 전화번호
      buyerEmail: '', // 구매자 이메일
      popup: true,
      // returnUrl: '', // 결제 완료 후 돌아올 URL
      returnUrl: `${host}/auth/signup`, // 결제 완료 후 돌아올 URL
      closeUrl: `${host}/payment/close`, // 결제창 닫기 후 돌아올 URL
    };

    const form = document.createElement("form");
    form.setAttribute("id", "SendPayForm_id");
    form.setAttribute("method", "POST");
    // form.setAttribute("action", "https://stdpay.inicis.com/payRequest");

    for (const key in paymentData) {
      const input = document.createElement("input");
      input.setAttribute("type", "hidden");
      input.setAttribute("name", key);
      input.setAttribute("value", paymentData[key]);
      form.appendChild(input);
    }

    document.body.appendChild(form);
    // form.submit()
    INIStdPay.pay('SendPayForm_id');
    // INIStdPay.init();
    // INIStdPay.check_pay(document.getElementById('SendPayForm_id'));
    // INIStdPay.submit();
  }

  await saveInsuranceClaim(insuranceClaim.value)
  currentStep.value++
}
</script>

<template>
  <MobileLayout
    :title="currentStep === 0 ? $t('step00.title') : $t('step1.title')"
    :show-back-button="currentStep < 1"
    :show-header="currentStep < 7"
    :key="currentStep"
  >
    <Step0 @next="(values) => nextClicked(values)" v-show="currentStep === 0" />
    <Step01 @next="(values) => nextClicked(values)" @back="currentStep--"  v-show="currentStep === 1" />
    <Step1 @next="(docs) => nextClicked(docs)" @back="currentStep--" v-show="currentStep === 2" :insurance-claim="insuranceClaim" />
    <Step2 @next="(values) => nextClicked(values)" @back="currentStep--" v-show="currentStep === 3" />
    <Step3 @next="currentStep++" @back="currentStep--" v-if="currentStep === 4" :insurance-claim="insuranceClaim" />
    <Step4 @next="(values) => nextClicked(values)" @back="currentStep--" v-show="currentStep === 5" />
    <Step5 @next="paymentByPortone" v-if="currentStep === 6" :insurance-claim="insuranceClaim" @back="currentStep--" />
    <Step6 :insurance-claim="insuranceClaim" v-if="currentStep === 7" />
  </MobileLayout>
</template>
