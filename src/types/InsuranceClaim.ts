export type InsuranceClaimInterface = {
  id: number;
  patientInstitutionId: number;
  patientInstitution: PatientInstitutionInterface;
  institutionId: number;
  institution: InstitutionInterface;
  insuranceId: number;
  insurance: InsuranceInterface;

  status: number;

  treatmentStartDate: Date;
  treatmentEndDate: Date;
  treatmentCount: number;
  diseaseCause: number;
  visitReason: string;
  memo: string;

  assignedExpertId: number;
  assignedExpert: ExpertInterface;
  writerId: number;
  writer: ExpertInterface;

  bankId: number;
  accountNumber: string;

  documents: [];

  createdAt: Date;
  needToPayment: boolean;
}

export type InsuranceInterface = {
  id: number;
  name: string;
  siteUrl: string;
}

export type ExpertInterface = {
  id: number;
  loginUserId: number;
  name: string;
  profileImage: string;
  phoneNumber: string;
  email: string;
  ci: string;
  expertType: number;
  licenseNumber: string;
  introduction: string;
  shortCaption: string;
  expertise: string;
  seal: string;
  active: boolean;
}

export type PatientInstitutionInterface = {
  id: number;
  institutionId: number;
  institution: InstitutionInterface;
  chartNumber: string;
  patientId: number;
  patient: PatientInterface;
}

export type PatientInterface = {
  id: number;
  name: string;
  birth: Date;
  gender: number;
  zipcode: string;
  address: string;
  addressDetail: string;
  phoneNumber: string;
}

export type InstitutionInterface = {
  id: number;
  name: string;
  representativeName: string;
  representativePhoneNumber: string;
  representativeCi: string;
  zipcode: string;
  address: string;
  addressDetail: string;
  institutionNumber: string;
  registrationNumber: string;
  nickname: string;
  email: string;
  phoneNumber: string;
  faxNumber: string;
  status: number;
  expertInstitutions: ExpertInstitutionInterface[];
}

export type ExpertInstitutionInterface = {
  id: number;
  expertId: number;
  expert: ExpertInterface;
  institutionId: number;
  institution: InstitutionInterface;
  role: number;
  roleText: string;
}