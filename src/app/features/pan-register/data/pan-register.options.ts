import type { ApplicantCategory, PanApplicationType } from '../models/pan-register.model';

export const PAN_APPLICATION_TYPES: readonly PanApplicationType[] = [
  'new-indian-citizen',
  'new-indian-entity',
  'new-foreign-citizen',
  'new-foreign-entity',
  'change-reprint',
] as const;

export const APPLICANT_CATEGORIES: readonly ApplicantCategory[] = [
  'individual',
  'aop',
  'boi',
  'company',
  'trust',
  'llp',
  'firm',
  'government',
  'huf',
  'ajp',
  'local-authority',
] as const;
