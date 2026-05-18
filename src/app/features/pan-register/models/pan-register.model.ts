export type PanApplicationType =
  | 'new-indian-citizen'
  | 'new-indian-entity'
  | 'new-foreign-citizen'
  | 'new-foreign-entity'
  | 'change-reprint';

export type ApplicantCategory =
  | 'individual'
  | 'aop'
  | 'boi'
  | 'company'
  | 'trust'
  | 'llp'
  | 'firm'
  | 'government'
  | 'huf'
  | 'ajp'
  | 'local-authority';

export interface PanRegisterFormValue {
  applicationType: PanApplicationType | '';
  applicantCategory: ApplicantCategory | '';
  firstName: string;
  middleName: string;
  lastName: string;
  dateOfBirth: string;
  email: string;
  mobile: string;
  citizenOfIndia: 'yes' | 'no' | '';
  consent: boolean;
}

export interface IssuedPanCard {
  panNumber: string;
  fullName: string;
  dateOfBirth: string;
  email: string;
  mobile: string;
  applicationType: PanApplicationType;
  applicantCategory: ApplicantCategory;
  citizenOfIndia: boolean;
  issuedAt: string;
  acknowledgementNumber: string;
}
