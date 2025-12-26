export interface CreateSessionRequest {
  amount: number;
  currency?: string;
}

export interface CreateSessionResponse {
  url: string;
  id: string;
}

export interface PaymentSummary {
  amount: number;
  amountFormatted: string;
  currency: string;
  status: string;
  paymentStatus: string;
  customerEmail: string | null;
  customerName: string | null;
  cardBrand: string | null;
  cardLast4: string | null;
  cardExpMonth: number | null;
  cardExpYear: number | null;
  created: number;
  metadata: Record<string, string>;
}

export interface SessionDetails {
  session: Record<string, unknown>;
  customer: Record<string, unknown> | null;
  paymentIntent: Record<string, unknown> | null;
  charge: Record<string, unknown> | null;
  paymentMethod: Record<string, unknown> | null;
  summary: PaymentSummary;
}

export interface ApiError {
  error: string;
}
