import Stripe from 'stripe';
import dotenv from 'dotenv';

dotenv.config();

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('STRIPE_SECRET_KEY is required');
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2023-10-16',
  typescript: true,
});

export const CURRENCY_CONFIG: Record<string, { min: number; max: number; decimals: number }> = {
  TRY: { min: 1, max: 1000000, decimals: 2 },
  USD: { min: 1, max: 1000000, decimals: 2 },
  EUR: { min: 1, max: 1000000, decimals: 2 },
  GBP: { min: 1, max: 1000000, decimals: 2 },
};

export function validateAmount(amount: number, currency: string): { valid: boolean; error?: string } {
  const config = CURRENCY_CONFIG[currency.toUpperCase()] || CURRENCY_CONFIG.TRY;
  
  if (typeof amount !== 'number' || isNaN(amount)) {
    return { valid: false, error: 'Amount must be a valid number' };
  }
  
  if (amount < config.min) {
    return { valid: false, error: `Amount must be at least ${config.min} ${currency}` };
  }
  
  if (amount > config.max) {
    return { valid: false, error: `Amount cannot exceed ${config.max.toLocaleString()} ${currency}` };
  }
  
  return { valid: true };
}

export function toMinorUnit(amount: number, currency: string): number {
  const config = CURRENCY_CONFIG[currency.toUpperCase()] || CURRENCY_CONFIG.TRY;
  return Math.round(amount * Math.pow(10, config.decimals));
}

export function fromMinorUnit(amount: number, currency: string): number {
  const config = CURRENCY_CONFIG[currency.toUpperCase()] || CURRENCY_CONFIG.TRY;
  return amount / Math.pow(10, config.decimals);
}

export function formatCurrency(amount: number, currency: string): string {
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: currency.toUpperCase(),
  }).format(amount);
}
