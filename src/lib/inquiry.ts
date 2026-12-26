export interface InquiryDraft {
  email?: string;
  name?: string;
  brief?: string;
  projectType?: string;
  nonce: number;
}

export type InquiryRequest = Omit<InquiryDraft, 'nonce'>;
