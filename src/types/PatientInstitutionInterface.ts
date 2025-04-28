import type { InstitutionInterface } from '@/types/InstitutionInterface'
import type { PatientInterface } from '@/types/PatientInterface'

export interface PatientInstitutionInterface {
  id: number;
  institutionId: number;
  institution: InstitutionInterface;
  chartNumber: string;
  patientId: number;
  patient: PatientInterface;
  gender: number;
  birth: Date;
  name: string;
  phoneNumber: string;
}
