import Stripe from 'stripe';

export interface CreateSessionRequest {
  amount: number;
  currency?: string;
}

export interface CreateSessionResponse {
  url: string;
  id: string;
}

export interface SessionDetails {
  session: Stripe.Checkout.Session;
  customer: Stripe.Customer | Stripe.DeletedCustomer | null;
  paymentIntent: Stripe.PaymentIntent | null;
  charge: Stripe.Charge | null;
  paymentMethod: Stripe.PaymentMethod | null;
  summary: {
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
  };
}

export interface WebhookEvent {
  id: string;
  type: string;
  created: number;
  sessionId?: string;
  status?: string;
}
