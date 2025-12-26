interface DetailRowProps {
  label: string;
  value: string | null | undefined;
  isLink?: boolean;
  href?: string;
}

function DetailRow({ label, value, isLink, href }: DetailRowProps) {
  if (!value) return null;
  
  return (
    <div className="flex justify-between py-2.5 border-b border-border last:border-0">
      <span className="text-sm text-text-muted">{label}</span>
      {isLink && href ? (
        <a 
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-accent hover:text-accent-hover transition-colors"
        >
          {value}
        </a>
      ) : (
        <span className="text-sm text-text-primary">{value}</span>
      )}
    </div>
  );
}

interface DetailSectionProps {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export function DetailSection({ title, icon, children }: DetailSectionProps) {
  return (
    <div className="bg-surface border border-border rounded-xl overflow-hidden">
      <div className="px-5 py-3 border-b border-border flex items-center gap-2">
        {icon && <span className="text-text-muted">{icon}</span>}
        <h4 className="text-sm font-medium text-text-primary">{title}</h4>
      </div>
      <div className="px-5 py-1">
        {children}
      </div>
    </div>
  );
}

interface SessionDetailsProps {
  sessionStatus: string;
  paymentStatus: string;
  customerEmail?: string | null;
  customerId?: string | null;
}

export function SessionDetailsSection({ sessionStatus, paymentStatus, customerEmail, customerId }: SessionDetailsProps) {
  const truncateId = (id: string | null | undefined) => {
    if (!id || typeof id !== 'string') return '—';
    if (id.length <= 16) return id;
    return `${id.slice(0, 8)}…${id.slice(-6)}`;
  };

  return (
    <DetailSection 
      title="Checkout session"
      icon={
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      }
    >
      <DetailRow label="Session status" value={sessionStatus === 'complete' ? 'Completed successfully' : sessionStatus} />
      <DetailRow label="Payment status" value={paymentStatus.charAt(0).toUpperCase() + paymentStatus.slice(1)} />
      {customerEmail && <DetailRow label="Customer email" value={customerEmail} />}
      {customerId && <DetailRow label="Customer ID" value={truncateId(customerId)} />}
    </DetailSection>
  );
}

interface PaymentMethodDetailsProps {
  brand: string | null;
  last4: string | null;
  expMonth: number | null;
  expYear: number | null;
  funding?: string | null;
  country?: string | null;
}

export function PaymentMethodSection({ brand, last4, expMonth, expYear, funding, country }: PaymentMethodDetailsProps) {
  if (!brand || !last4) {
    return (
      <DetailSection 
        title="Payment method"
        icon={
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
          </svg>
        }
      >
        <div className="py-4 text-center text-text-muted text-sm">No payment method data</div>
      </DetailSection>
    );
  }

  const brandName = brand.charAt(0).toUpperCase() + brand.slice(1);
  const expiry = expMonth && expYear ? `${String(expMonth).padStart(2, '0')}/${String(expYear).slice(-2)}` : null;

  return (
    <DetailSection 
      title="Payment method"
      icon={
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
        </svg>
      }
    >
      <DetailRow label="Card" value={`${brandName} •••• ${last4}`} />
      {expiry && <DetailRow label="Expires" value={expiry} />}
      {funding && <DetailRow label="Card type" value={funding.charAt(0).toUpperCase() + funding.slice(1)} />}
      {country && <DetailRow label="Card country" value={country.toUpperCase()} />}
    </DetailSection>
  );
}

interface ChargeDetailsProps {
  chargeId?: string | null;
  receiptUrl?: string | null;
  riskLevel?: string | null;
  riskScore?: number | null;
}

export function ChargeSection({ chargeId, receiptUrl, riskLevel, riskScore }: ChargeDetailsProps) {
  const truncateId = (id: string | null | undefined) => {
    if (!id || typeof id !== 'string') return '—';
    if (id.length <= 16) return id;
    return `${id.slice(0, 8)}…${id.slice(-6)}`;
  };

  if (!chargeId) return null;

  return (
    <DetailSection 
      title="Charge details"
      icon={
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z" />
        </svg>
      }
    >
      <DetailRow label="Charge ID" value={truncateId(chargeId)} />
      {receiptUrl && <DetailRow label="Stripe receipt" value="View receipt →" isLink href={receiptUrl} />}
      {riskLevel && <DetailRow label="Risk assessment" value={`${riskLevel}${riskScore ? ` (score: ${riskScore})` : ''}`} />}
    </DetailSection>
  );
}

interface BillingDetailsProps {
  name?: string | null;
  email?: string | null;
  country?: string | null;
  postalCode?: string | null;
}

export function BillingSection({ name, email, country, postalCode }: BillingDetailsProps) {
  if (!name && !email && !country && !postalCode) return null;

  return (
    <DetailSection 
      title="Billing details"
      icon={
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      }
    >
      {name && <DetailRow label="Name" value={name} />}
      {email && <DetailRow label="Email" value={email} />}
      {country && <DetailRow label="Country" value={country.toUpperCase()} />}
      {postalCode && <DetailRow label="Postal code" value={postalCode} />}
    </DetailSection>
  );
}
