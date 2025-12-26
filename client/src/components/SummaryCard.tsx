import { PaymentSummary } from '../types';
import { formatDate } from '../lib/api';

interface SummaryCardProps {
  summary: PaymentSummary;
}

export default function SummaryCard({ summary }: SummaryCardProps) {
  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-success/10 text-success';
      case 'unpaid': return 'bg-warning/10 text-warning';
      default: return 'bg-text-muted/10 text-text-muted';
    }
  };

  return (
    <div className="bg-surface border border-border rounded-xl overflow-hidden">
      <div className="p-5 border-b border-border">
        <div className="flex items-baseline justify-between">
          <span className="text-3xl font-semibold text-text-primary">{summary.amountFormatted}</span>
          <span className={`px-2.5 py-1 rounded-md text-xs font-medium ${getStatusStyle(summary.paymentStatus)}`}>
            {summary.paymentStatus}
          </span>
        </div>
      </div>
      
      <div className="p-5 space-y-4">
        <div className="flex justify-between">
          <span className="text-sm text-text-muted">Customer</span>
          <span className="text-sm text-text-primary">{summary.customerEmail || '—'}</span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-sm text-text-muted">Payment method</span>
          <span className="text-sm text-text-primary">
            {summary.cardBrand && summary.cardLast4 
              ? `${summary.cardBrand.charAt(0).toUpperCase() + summary.cardBrand.slice(1)} •••• ${summary.cardLast4}`
              : '—'}
          </span>
        </div>

        {summary.cardExpMonth && summary.cardExpYear && (
          <div className="flex justify-between">
            <span className="text-sm text-text-muted">Expires</span>
            <span className="text-sm text-text-primary">
              {String(summary.cardExpMonth).padStart(2, '0')}/{summary.cardExpYear}
            </span>
          </div>
        )}
        
        <div className="flex justify-between">
          <span className="text-sm text-text-muted">Date</span>
          <span className="text-sm text-text-primary">{formatDate(summary.created)}</span>
        </div>
      </div>
    </div>
  );
}
