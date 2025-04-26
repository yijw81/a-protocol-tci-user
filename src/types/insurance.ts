export enum AppliedDocumentState {
  REQUESTED = 'REQUESTED',
  COMPLETED = 'COMPLETED',
  DOWNLOADABLE = 'DOWNLOADABLE'
}

export type GeneralInsuranceInfo = {
  id: string
  state: AppliedDocumentState
  requestDate: string
  clinicName: string
}

type InsuredPersonInfo = {
  name: string
  mobile: string
}

type BackAccountInfo = {
  bankName: string
  accountNumber: string
  depositor: string
}

type DocumentInfo = {
  documentName: string
  documentUrl: string
  fileName: string
}

type PaymentInfo = {
  paymentMethod: string
  paymentDate: string
  paymentTotal: number
  paymentDetails: PaymentDetail[]
}

type PaymentDetail = {
  category: string
  amount: number
}

export type InsuranceInfo = {
  insuranceCompany: string
  dentalClinic: string
  insuredPerson: InsuredPersonInfo
  occurrenceDate: string
  accidentType: string
  bankAccount: BackAccountInfo
  paymentInfo: PaymentInfo
  documents: DocumentInfo[]
} & GeneralInsuranceInfo
