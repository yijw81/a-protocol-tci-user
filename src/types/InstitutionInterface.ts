import type { ExpertInstitutionInterface } from '@/types/ExpertInstitutionInterface'

export interface InstitutionInterface {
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
  mobile: string;
  faxNumber: string;
  status: number;
  expertInstitutions: ExpertInstitutionInterface[];
  images?: string[];

  shortCaption?: string;
  seal?: string;
  introduction?: string;
  logoImage?: string;

  relationship?: number;
}