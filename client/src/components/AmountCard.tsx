import { useState } from 'react';
import { createCheckoutSession, parseAmount } from '../lib/api';

const MIN_AMOUNT = 1;
const MAX_AMOUNT = 1000000;
const DEFAULT_CURRENCY = 'TRY';

export default function AmountCard() {
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^\d.,]/g, '');
    setAmount(value);
    setError(null);
  };

  const validateAmount = (value: number): string | null => {
    if (isNaN(value) || value <= 0) {
      return 'Please enter a valid amount';
    }
    if (value < MIN_AMOUNT) {
      return `Minimum amount is ₺${MIN_AMOUNT}`;
    }
    if (value > MAX_AMOUNT) {
      return `Maximum amount is ₺${MAX_AMOUNT.toLocaleString()}`;
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const numericAmount = parseAmount(amount);
    const validationError = validateAmount(numericAmount);
    
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await createCheckoutSession({
        amount: numericAmount,
        currency: DEFAULT_CURRENCY,
      });
      window.location.href = response.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create checkout session');
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-[400px] mx-auto">
      <div className="bg-surface border border-border rounded-2xl p-8 shadow-card">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="amount" className="block text-sm font-medium text-text-secondary mb-3">
              Amount
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted text-2xl font-light">₺</span>
              <input
                type="text"
                id="amount"
                value={amount}
                onChange={handleAmountChange}
                placeholder="0.00"
                className="w-full bg-surface-secondary border border-border rounded-xl pl-12 pr-4 py-4 text-2xl font-medium text-text-primary placeholder-text-muted focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                disabled={loading}
                autoFocus
              />
            </div>
          </div>

          {error && (
            <div className="px-4 py-3 rounded-lg bg-error/10 border border-error/20 text-error text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !amount}
            className="w-full bg-accent hover:bg-accent-hover text-white font-medium py-3.5 px-6 rounded-xl transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                </svg>
                <span>Processing...</span>
              </>
            ) : (
              <span>Continue to payment</span>
            )}
          </button>

          <p className="text-center text-text-muted text-xs">
            Test mode — no real charge will be made
          </p>
        </form>
      </div>
    </div>
  );
}
