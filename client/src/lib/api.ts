import { CreateSessionRequest, CreateSessionResponse, SessionDetails, ApiError } from '../types';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4242';

async function handleResponse<T>(response: Response): Promise<T> {
  const data = await response.json();
  if (!response.ok) {
    throw new Error((data as ApiError).error || 'An error occurred');
  }
  return data as T;
}

export async function createCheckoutSession(request: CreateSessionRequest): Promise<CreateSessionResponse> {
  const response = await fetch(`${API_BASE}/api/checkout/session`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  });
  return handleResponse<CreateSessionResponse>(response);
}

export async function getSessionDetails(sessionId: string): Promise<SessionDetails> {
  const response = await fetch(`${API_BASE}/api/checkout/session/${sessionId}`);
  return handleResponse<SessionDetails>(response);
}

export function formatAmount(amount: number, currency: string = 'TRY'): string {
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: currency.toUpperCase(),
    minimumFractionDigits: 2,
  }).format(amount);
}

export function parseAmount(value: string): number {
  const cleaned = value.replace(/[^\d.,]/g, '').replace(',', '.');
  return parseFloat(cleaned) || 0;
}

export function formatDate(timestamp: number): string {
  return new Date(timestamp * 1000).toLocaleString('tr-TR', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

export function getCardBrandIcon(brand: string | null): string {
  const brands: Record<string, string> = {
    visa: '💳 Visa',
    mastercard: '💳 Mastercard',
    amex: '💳 Amex',
    discover: '💳 Discover',
    diners: '💳 Diners',
    jcb: '💳 JCB',
    unionpay: '💳 UnionPay',
  };
  return brand ? brands[brand.toLowerCase()] || `💳 ${brand}` : '💳 Card';
}
