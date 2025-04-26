<script setup lang="ts">
import { setCookie, getCookie, removeCookie } from '@/utils/cookieUtils'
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
import { useRoute, useRouter } from 'vue-router'
import { useOrder } from '@/stores/Order/useOrder'

const { createOrder } = useOrder()

const { fetchUser } = useAuth()
const { user } = toRefs(useAuth())

const currentStep = ref(0)

const router = useRouter()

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
const route = useRoute()
onMounted(async () => {
  await fetchUser()
  INIStdPay.init()

  const message = route.query.msg
  if (message && message.length > 0) {
    alert(message)
  }

  // const _insuranceClaim = localStorage.getItem("insuranceClaim")
  const _insuranceClaim = getCookie("insuranceClaim")
  if (_insuranceClaim != null) {
    removeCookie("insuranceClaim")
    insuranceClaim.value = JSON.parse(decodeURIComponent(_insuranceClaim))
    currentStep.value = 6
  }
})

async function payment() {
  const mid = "sentdiah01";  // 상점아이디
  const signKey = "VjhQN1dBYkw1OHlyUzNzWTY0TlIyZz09";

  const docs = insuranceClaim.value.docs;
  const total = docs.reduce((acc, doc) => acc + doc.amount, 0);

  // localStorage.setItem("insuranceClaim", JSON.stringify(insuranceClaim.value));
  setCookie("insuranceClaim", JSON.stringify(insuranceClaim.value), 1);
  // console.log(getCookie("insuranceClaim"))
  if (total > 0) {
    const timestamp = Date.now();
    const oid = `Order-${user.value.id}-${timestamp}`;

    const documentIds = docs.map(doc => doc.id)
    await createOrder(documentIds, oid)

    const signature = `oid=${oid}&price=${total}&timestamp=${timestamp}`;
    const verification = `oid=${oid}&price=${total}&signKey=${signKey}&timestamp=${timestamp}`;
    const hashedSignature = CryptoJS.SHA256(signature).toString(CryptoJS.enc.Hex);
    const hashedVerification = CryptoJS.SHA256(verification).toString(CryptoJS.enc.Hex);
    const mKey = CryptoJS.SHA256(signKey).toString(CryptoJS.enc.Hex);
    const host = `${window.location.protocol}//${window.location.host}`;

    const paymentData = {
      version: "1.0",
      gopaymethod: "Card",
      mid: mid,
      oid: oid,
      price: total.toString(),
      timestamp: timestamp.toString(),
      use_chkfake: "Y",
      signature: hashedSignature,
      verification: hashedVerification,
      currency: "WON",
      mKey: mKey,
      goodname: "보험 청구",
      buyername: user.value.name,
      buyertel: user.value.phoneNumber,
      buyerEmail: '',
      popup: true,
      returnUrl: `${host}/api/payment/complete`,
      closeUrl: `${host}/payment/close`,
    };
    const paymentMobileData = {
      P_INI_PAYMENT: 'Card',
      P_MID: mid,
      P_OID: oid,
      P_AMT: total.toString(),
      P_GOODS: '보험 청구',
      P_UMANE: user.value.name,
      P_MOBILE: user.value.phoneNumber,
      P_EMAIL: '',
      P_NEXT_URL: `${host}/api/payment/mcomplete`,
      P_CHARSET: 'utf8',
      P_RESERVED: 'below1000=Y&vbank_receipt=Y&centerCd=Y',
      P_NOTI: oid
    }

    // 사용자 이벤트에서 동기적으로 팝업 실행 (팝업 차단 방지용)
    const tempButton = document.createElement('button')
    tempButton.style.display = 'none'
    tempButton.onclick = () => {
      // INIStdPay.boolMobile = false;
      // INIStdPay.INIModal_init()

      if (INIStdPay.boolMobile) {
        paymentMobile(paymentMobileData)
      } else {
        paymentPc(paymentData)
      }
    }
    document.body.appendChild(tempButton)
    tempButton.click()
  } else {
    router.push(`/payments/complete`)
  }
}

async function paymentMobile(paymentMobileData: any) {
  const form = document.createElement("form");
  form.setAttribute("name", "mobileweb");
  form.setAttribute('action', 'https://mobile.inicis.com/smart/payment/')
  form.setAttribute('target', '_self')
  document.body.appendChild(form);

  for (const key in paymentMobileData) {
    const input = document.createElement("input");
    input.setAttribute("type", "hidden");
    input.setAttribute("name", key);
    input.setAttribute("value", paymentMobileData[key]);
    form.appendChild(input);
  }

  form.submit();
}

async function paymentPc(paymentData: any) {
  const form = document.createElement("form");
  form.setAttribute("id", "SendPayForm_id");
  form.setAttribute("method", "POST");
  form.setAttribute("accept-charset", "euc-kr");
  form.setAttribute("action", "https://stdpay.inicis.com/payRequest");

  document.body.appendChild(form);

  for (const key in paymentData) {
    const input = document.createElement("input");
    input.setAttribute("type", "hidden");
    input.setAttribute("name", key);
    input.setAttribute("value", paymentData[key]);
    form.appendChild(input);
  }

  INIStdPay.pay("SendPayForm_id");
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
    <Step5 @next="payment" v-if="currentStep === 6" :insurance-claim="insuranceClaim" @back="currentStep--" />
    <Step6 :insurance-claim="insuranceClaim" v-if="currentStep === 7" />
  </MobileLayout>
</template>
