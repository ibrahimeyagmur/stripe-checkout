interface StatusHeroProps {
  status: 'paid' | 'unpaid' | 'no_payment_required' | 'canceled' | string;
}

export default function StatusHero({ status }: StatusHeroProps) {
  const isSuccess = status === 'paid' || status === 'complete';
  const isCanceled = status === 'canceled' || status === 'expired';
  const isPending = status === 'unpaid';

  return (
    <div className="flex items-center gap-3 mb-8">
      {isSuccess && (
        <>
          <div className="w-8 h-8 rounded-full bg-success/20 flex items-center justify-center">
            <svg className="w-4 h-4 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-xl font-semibold text-text-primary">Payment successful</h1>
        </>
      )}
      {isCanceled && (
        <>
          <div className="w-8 h-8 rounded-full bg-warning/20 flex items-center justify-center">
            <svg className="w-4 h-4 text-warning" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <h1 className="text-xl font-semibold text-text-primary">Payment canceled</h1>
        </>
      )}
      {isPending && (
        <>
          <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
            <svg className="w-4 h-4 text-accent animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
          </div>
          <h1 className="text-xl font-semibold text-text-primary">Processing payment</h1>
        </>
      )}
      {!isSuccess && !isCanceled && !isPending && (
        <>
          <div className="w-8 h-8 rounded-full bg-error/20 flex items-center justify-center">
            <svg className="w-4 h-4 text-error" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01" />
            </svg>
          </div>
          <h1 className="text-xl font-semibold text-text-primary">Payment failed</h1>
        </>
      )}
    </div>
  );
}
