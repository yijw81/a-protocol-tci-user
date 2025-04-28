import type { ExpertInterface } from '@/types/ExpertInterface'

export interface ExpertInstitutionInterface {
  id: number;
  role: number;
  roleText: string;
  expert: ExpertInterface;
  createdAt: string;
  introduction: string;
  shortCaption: string;
  expertise: string;
}