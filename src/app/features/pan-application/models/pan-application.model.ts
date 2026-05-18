export interface ServiceLink {
  id: string;
  title: string;
  provider: string;
  description: string;
  url: string;
  ariaLabel: string;
}

export interface PortalQuickLink {
  id: string;
  label: string;
  description: string;
  url: string;
  ariaLabel: string;
}

export interface RequiredDocument {
  id: string;
  category: string;
  description: string;
  examples: string;
}

export interface FeeStructure {
  id: string;
  label: string;
  amountInr: number;
  displayAmount: string;
  note?: string;
}

export interface KeyInformation {
  id: string;
  summary: string;
  emphasis?: string;
}

export interface EkycStep {
  id: string;
  title: string;
  content: string;
}
