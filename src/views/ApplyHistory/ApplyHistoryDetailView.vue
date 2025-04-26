<script setup lang="ts">
import MobileLayout from '@/layouts/MobileLayout.vue'
import { AppliedDocumentState, type InsuranceInfo } from '@/types/insurance'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { cn } from '@/utils'
import Divider from '@/components/Divider/Divider.vue'
import { toMoneyFormat } from '@/utils/money'
import { useInsuranceClaimStore } from '@/stores/Insurance/useInsuranceClaimStore'
import { computed, onMounted, toRefs } from 'vue'
import { useAuth } from '@/stores/Auth'
const { fetchInsuranceClaimDetail, clearInsuranceClaimDetail, cancelInsuranceClaim, updatePayments } = useInsuranceClaimStore()
const { selectedClaim } = toRefs(useInsuranceClaimStore())
const { fetchUser } = useAuth()
const { user } = toRefs(useAuth())
import axios from '@/axios'

const { t } = useI18n()

onMounted(async () => {
  await fetchUser()

  if (Number(route.params.id) != selectedClaim.value?.id) {
    await clearInsuranceClaimDetail()
  }

  await fetchInsuranceClaimDetail(route.params.id)
})

function getStringFromState(state: number) {
  // case AppliedDocumentState.REQUESTED:
  // case AppliedDocumentState.COMPLETED:
  // case AppliedDocumentState.DOWNLOADABLE:
  switch (state) {
    case -1:
      return t('insuranceDocument.state.canceled')
    case 0:
      return t('insuranceDocument.state.requested')
    case 1:
      return t('insuranceDocument.state.completed')
    case 2:
      return t('insuranceDocument.state.downloadable')
  }
}

const route = useRoute()

const banks = [
  { name: '카카오뱅크', image: '/images/banks/kakao-bank.png', value: 'kakao-bank' },
  { name: 'NH농협', image: '/images/banks/nh-nonghyup.png', value: 'nh-nonghyup' },
  { name: 'KB국민', image: '/images/banks/kb-kookmin.png', value: 'kb-kookmin' },
  { name: '토스뱅크', image: '/images/banks/toss-bank.png', value: 'toss-bank' },
  { name: '신한', image: '/images/banks/shinhan.png', value: 'shinhan' },
  { name: '우리', image: '/images/banks/we.png', value: 'we' },
  { name: 'IBK기업', image: '/images/banks/ibk-enterprise.png', value: 'ibk-enterprise' },
  { name: '하나', image: '/images/banks/one.png', value: 'one' },
  { name: '새마을', image: '/images/banks/new-village.png', value: 'new-village' },
  { name: '부산', image: '/images/banks/busan.png', value: 'busan' },
  { name: 'iM뱅크(대구)', image: '/images/banks/im-bank.png', value: 'im-bank' },
  { name: '케이뱅크', image: '/images/banks/k-bank.png', value: 'k-bank' },
  { name: '신협', image: '/images/banks/shinhyup.png', value: 'shinhyup' },
  { name: '우체국', image: '/images/banks/post-office.png', value: 'post-office' },
  { name: 'SC제일', image: '/images/banks/sc-first.png', value: 'sc-first' },
  { name: '경남', image: '/images/banks/busan.png', value: 'kyongnam' },
  { name: '광주', image: '/images/banks/jeonbuk.png', value: 'gwangju' },
  {
    name: '수협',
    image: '/images/banks/fishery-cooperative.png',
    value: 'fishery-cooperative'
  },
  { name: '전북', image: '/images/banks/jeonbuk.png', value: 'jeonbuk' },
  { name: 'SBI저축', image: '/images/banks/sbi-savings.png', value: 'sbi-savings' },
  { name: '제주', image: '/images/banks/shinhan.png', value: 'jeju' },
  { name: '씨티', image: '/images/banks/citi.png', value: 'citi' },
  { name: 'KDB산업', image: '/images/banks/kdb-industry.png', value: 'kdb-industry' },
  {
    name: '산림조합',
    image: '/images/banks/forestry-cooperative.png',
    value: 'forestry-cooperative'
  }
]


const INIStdPay = window.INIStdPay;
const IMP = window.IMP;
function getBankName(value: number) {
  return banks[value]?.name || ''
}

const getDiseaseCause = computed(() =>  {
  switch (selectedClaim.value?.diseaseCause) {
    case 0:
      return '질병'
    case 1:
      return '상해'
  }

  return '기타';
})

/*
async function payment() {
  const mid = "sentdiah01";  // 상점아이디
  const signKey = "VjhQN1dBYkw1OHlyUzNzWTY0TlIyZz09";

  const docs = insuranceClaim.value.docs;
  const total = docs.reduce((acc, doc) => acc + doc.amount, 0);

  localStorage.setItem("insuranceClaim", JSON.stringify(insuranceClaim.value));
  if (total > 0) {
    const timestamp = Date.now();
    const oid = `Order-${insuranceClaim.value.id}-${user.value.id}-${timestamp}`;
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
*/

async function download(documentType: number, documentId: number) {
  if (selectedClaim.value?.needToPayment) {
    // if (confirm('추가 결제가 필요합니다. 결제하시겠습니까?')) {
    //   console.log('결제하기')
    // await paymentByPortone()
    await updatePayments(selectedClaim.value?.id)
    // }
  } else {
    if (documentType == 0) {
      await axios.get(`/api/v1/patients/insurances/${selectedClaim.value?.id}/insurance-document/${documentId}`).then(res => {
        const fileKey = res.data.fileKey
        window.open(`https://assets.a-protocol.com/pdf/${fileKey}.pdf`)
      })
    } else {
      await axios.get(`/api/v1/patients/insurances/${selectedClaim.value?.id}/document/${documentId}`).then(res => {
        const fileKey = res.data.fileKey
        window.open(`https://assets.a-protocol.com/${fileKey}`)
      })
    }
  }
}

async function cancel() {
  if (confirm('취소하시겠습니까?')) {
    await cancelInsuranceClaim(selectedClaim.value?.id)
  }
}

function getInsuranceName(insuranceId: number) {
  let name = ''
  switch(insuranceId) {
    case 1:
      name = '라이나생명'
      break
    case 2:
      name = '삼성생명'
      break
    case 3:
      name = '삼성화재'
      break
    case 4:
      name = 'KB손해보험'
      break
    case 5:
      name = '현대해상'
      break
    case 6:
      name = 'DB손해보험'
      break
    case 7:
      name = '신한생명'
      break
  }

  return name
}
</script>

<template>
  <MobileLayout :title="$t('applyHistory.issuesDocument')">
    <div class="pb-[70px]" v-if="selectedClaim != null">
      <div class="flex items-center justify-between px-6">
        <span class="font-semibold text-lg leading-normal text-black-11">{{
            selectedClaim.createdAt
          }}</span>
        <span
          :class="
            cn('badge text-[0.625rem] font-semibold leading-normal', {
              'badge-warning': selectedClaim.status === 0,
              'badge-success': selectedClaim.status === 1,
              'badge-primary': selectedClaim.status === 2
            })
          "
        >{{ getStringFromState(selectedClaim.status) }}
        </span>
      </div>
      <Divider class="my-6 h-2 bg-black-02" />
      <p class="text-black-11 font-semibold text-base leading-normal px-6">
        {{ $t('insuranceDocument.billingDetail') }}
      </p>
      <div class="mt-6 flex flex-col gap-4 px-6">
        <span class="text-black-11 text-sm leading-normal">{{
            $t('insuranceDocument.billingInfo')
          }}</span>
        <div class="py-3 px-4 rounded-[8px] border border-black-04 flex flex-col gap-2">
          <div class="flex items-center justify-between">
            <span class="text-black-07 text-sm leading-normal">{{
                $t('insuranceDocument.insuranceCompany')
              }}</span>
            <span class="text-black-11 text-sm leading-normal">{{
                selectedClaim.insurance.name
              }}</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-black-07 text-sm leading-normal">{{
                $t('insuranceDocument.dentalClinic')
              }}</span>
            <span class="text-black-11 text-sm leading-normal">{{
                selectedClaim.institution.name
              }}</span>
          </div>

          <div class="flex items-center justify-between">
            <span class="text-black-07 text-sm leading-normal">{{
                $t('insuranceDocument.occurrenceDate')
              }}</span>
            <span class="text-black-11 text-sm leading-normal">{{
                selectedClaim.treatmentStartDate
              }}</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-black-07 text-sm leading-normal">{{
                $t('insuranceDocument.accidentType')
              }}</span>
            <span class="text-black-11 text-sm leading-normal">{{
                getDiseaseCause
              }}</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-black-07 text-sm leading-normal">{{
                $t('insuranceDocument.bankName')
              }}</span>
            <span class="text-black-11 text-sm leading-normal">{{
                getBankName(selectedClaim.bankId)
              }}</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-black-07 text-sm leading-normal">{{
                $t('insuranceDocument.accountNumber')
              }}</span>
            <span class="text-black-11 text-sm leading-normal">{{
                selectedClaim.accountNumber
              }}</span>
          </div>
        </div>
      </div>

      <div class="mt-6 flex flex-col gap-4 px-6" v-if="selectedClaim.status == 2">
        <span class="text-black-11 text-sm leading-normal">{{
            $t('insuranceDocument.optionsDocument')
          }}</span>

        <template v-if="selectedClaim.documents && selectedClaim.documents.length > 0">
          <div
            class="py-3 px-4 rounded-[8px] border border-black-04"
            v-for="(document, index) in selectedClaim.documents"
            :key="index"
          >
            <p class="text-black-11 text-sm leading-normal">{{ document.name }}</p>
            <button class="btn btn-primary mt-4 w-full" @click="download(1, document.id)">{{ $t('common.download') }}</button>
          </div>
        </template>

        <template v-for="(document, index) in selectedClaim.customDocuments" :key="index">
          <div
            class="py-3 px-4 rounded-[8px] border border-black-04"
            v-if="selectedClaim.insuranceId == document.insuranceId"
          >
            <p class="text-black-11 text-sm leading-normal">{{ $t('common.document') + ' (' + getInsuranceName(document.insuranceId) + ')' }}</p>
            <button class="btn btn-primary mt-4 w-full" @click="download(0, document.id)">{{ $t('common.download') }}</button>
          </div>
        </template>
      </div>

      <div class="mt-6 flex flex-col gap-4 px-6" v-else-if="selectedClaim.status == 0">
        <div
          class="py-3 px-4 rounded-[8px] border border-black-04"
        >
          <button class="btn btn-primary mt-4 w-full" @click="cancel">{{ $t('common.cancel') }}</button>
        </div>
      </div>
      <Divider class="my-6 h-2 bg-black-02" />

      <template v-if="selectedClaim.paymentInfo">
        <p class="text-black-11 font-semibold text-base leading-normal px-6">
          {{ $t('insuranceDocument.payment.title') }}
        </p>
        <div class="mt-6 flex flex-col gap-4 px-6">
        <span class="text-black-11 text-sm leading-normal">{{
            $t('insuranceDocument.payment.info')
          }}</span>
          <div class="py-3 px-4 rounded-[8px] border border-black-04 flex flex-col gap-2">
            <div class="flex items-center justify-between">
            <span class="text-black-07 text-sm leading-normal">{{
                $t('insuranceDocument.payment.date')
              }}</span>
              <span class="text-black-11 text-sm leading-normal">{{
                  selectedClaim.paymentInfo.paymentDate
                }}</span>
            </div>
            <div class="flex items-center justify-between">
            <span class="text-black-07 text-sm leading-normal">{{
                $t('insuranceDocument.payment.method')
              }}</span>
              <span class="text-black-11 text-sm leading-normal">{{
                  selectedClaim.paymentInfo.paymentMethod
                }}</span>
            </div>
          </div>
        </div>

        <div class="mt-6 flex flex-col gap-4 px-6">
        <span class="text-black-11 text-sm leading-normal">{{
            $t('insuranceDocument.payment.amount')
          }}</span>
          <div class="py-3 px-4 rounded-[8px] border border-black-04 flex flex-col gap-4">
            <div class="flex flex-col gap-2">
              <div
                class="flex items-center justify-between"
                v-for="(detail, index) in selectedClaim.paymentInfo.paymentDetails"
                :key="index"
              >
                <span class="text-black-07 text-sm leading-normal">{{ detail.category }}</span>
                <span class="text-black-11 text-sm leading-normal">{{
                    $t('common.won', { amount: toMoneyFormat(detail.amount) })
                  }}</span>
              </div>
            </div>

            <Divider />
            <div class="flex items-center justify-between">
            <span class="text-black-07 text-sm leading-normal">{{
                $t('insuranceDocument.payment.total')
              }}</span>
              <span class="text-black-11 text-sm leading-normal font-bold">{{
                  $t('common.won', { amount: toMoneyFormat(selectedClaim.paymentInfo.paymentTotal) })
                }}</span>
            </div>
          </div>
        </div>
      </template>

      <a href="https://example.com/receipt.pdf" target="_blank">
        <p class="text-sm leading-normal text-main px-6 mt-4 underline">
          {{ $t('insuranceDocument.goToInsuranceCompany') }}
        </p>
      </a>
    </div>
  </MobileLayout>
</template>
