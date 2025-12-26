import { formatAmount, formatDate } from '../lib/api';

interface ReceiptCardProps {
  status: string;
  amount: number;
  currency: string;
  created: number;
  sessionId: string;
  paymentIntentId?: string | null;
  receiptUrl?: string | null;
}

export default function ReceiptCard({ 
  status, 
  amount, 
  currency, 
  created, 
  sessionId,
  paymentIntentId,
  receiptUrl 
}: ReceiptCardProps) {
  const isSuccess = status === 'paid' || status === 'complete';
  
  const truncateId = (id: string | null | undefined) => {
    if (!id || typeof id !== 'string') return '—';
    if (id.length <= 16) return id;
    return `${id.slice(0, 8)}…${id.slice(-6)}`;
  };

  return (
    <div className="bg-surface border border-border rounded-xl overflow-hidden">
      <div className="p-5 border-b border-border">
        <div className="flex items-center gap-3 mb-1">
          {isSuccess ? (
            <div className="w-6 h-6 rounded-full bg-success/20 flex items-center justify-center">
              <svg className="w-3.5 h-3.5 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          ) : (
            <div className="w-6 h-6 rounded-full bg-error/20 flex items-center justify-center">
              <svg className="w-3.5 h-3.5 text-error" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
          )}
          <h3 className="text-base font-semibold text-text-primary">Payment receipt</h3>
        </div>
        <p className="text-text-muted text-sm ml-9">
          {isSuccess ? 'Your payment was confirmed.' : 'Payment could not be processed.'}
        </p>
      </div>
      
      <div className="p-5 space-y-4">
        <div className="flex justify-between items-baseline">
          <span className="text-sm text-text-muted">Amount paid</span>
          <span className="text-lg font-semibold text-text-primary">{formatAmount(amount, currency)}</span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-sm text-text-muted">Currency</span>
          <span className="text-sm text-text-primary">{currency.toUpperCase()}</span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-sm text-text-muted">Status</span>
          <span className={`px-2 py-0.5 rounded text-xs font-medium ${
            isSuccess ? 'bg-success/10 text-success' : 'bg-error/10 text-error'
          }`}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-sm text-text-muted">Payment date</span>
          <span className="text-sm text-text-primary">{formatDate(created)}</span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-sm text-text-muted">Checkout reference</span>
          <span className="text-sm text-text-primary font-mono">{truncateId(sessionId)}</span>
        </div>
        
        {paymentIntentId && (
          <div className="flex justify-between">
            <span className="text-sm text-text-muted">Payment reference</span>
            <span className="text-sm text-text-primary font-mono">{truncateId(paymentIntentId)}</span>
          </div>
        )}
      </div>
      
      <div className="px-5 py-4 bg-surface-secondary border-t border-border">
        <p className="text-text-muted text-xs">
          This is a test transaction. No real charge was made.
        </p>
        
        {receiptUrl && (
          <a 
            href={receiptUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 mt-3 text-accent hover:text-accent-hover text-sm font-medium transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            <span>View Stripe receipt</span>
          </a>
        )}
      </div>
    </div>
  );
}
