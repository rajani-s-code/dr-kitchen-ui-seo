export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactResponse {
  success?: boolean;
  message?: string;
  mode?: "smtp" | "simulation";
  messageId?: string;
  error?: string;
  details?: string;
}

export interface DiagnosticResult {
  vata: number;
  pitta: number;
  kapha: number;
  prakriti: string;
  description: string;
  recommendations: string[];
}
