/** Whether the holder is a person or one who represents a company. */
export const CERTIFICATE_KINDS = [
  "natural_person",
  "legal_representative",
] as const;

export type CertificateKind = (typeof CERTIFICATE_KINDS)[number];
