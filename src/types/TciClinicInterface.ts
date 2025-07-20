import type { PatientInstitutionInterface } from '@/types/PatientInstitutionInterface'
import type { ExpertInterface } from '@/types/ExpertInterface'
import type { InstitutionInterface } from '@/types/InstitutionInterface'

export interface TciClinicInterface {
  id: number;
  claimAt: Date;
  institutionId: number;
  institution?: InstitutionInterface,
  patientInstitutionId: number;
  patientInstitution?: PatientInstitutionInterface;
  beforeTciId: number;
  afterTciId: number;
  beforeTci?: TciInterface;
  afterTci?: TciInterface;
  status: number; // 0 - 대기, 1 - 접수, 2 - 완료
  createdAt: Date;
}

export interface TciInterface {
  id: number;
  tciNumber: string;
  patientInstitutionId: number;
  patientId: number;
  institutionId: number;
  shootingAt: Date;
  shootingType: number;
  shootingExpertId: number;
  shootingExpert?: ExpertInterface;
  analysisExpertId: number;
  analysisExpert?: ExpertInterface;
  tciPictureId: number;
  tciPicture?: TciPictureInterface;
  displayType: number; // 0 - 전문가, 1 - AI 판독
  analysisAt?: Date; // 분석 완료 시간
  status: number;
  comment: string;
  updatedAt: Date;
  patient?: PatientInstitutionInterface;
}

export interface TciPictureInterface {
  id: number;
  tciId: number;
  pictureUrl: string;
  aiResult: TciAiResultInterface;
  score: TciScoreInterface;
  coordinates: any;
}

export interface TciAiResultInterface {
  id: number;
  tciPictureId: number;
  segmentation: number[];
  splition: number[];
  scores: number[];
  createdAt: Date;
}

export interface TciScoreInterface {
  id: number;
  expertId: number;
  expert: ExpertInterface;
  tciPictureId: number;
  scores: number[];
  totalScore: number;
  comment: string;
  createdAt: Date;
}