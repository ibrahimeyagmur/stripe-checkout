interface CardPreviewProps {
  brand: string | null;
  last4: string | null;
  expMonth: number | null;
  expYear: number | null;
  holderName?: string | null;
}

export default function CardPreview({ brand, last4, expMonth, expYear, holderName }: CardPreviewProps) {
  if (!brand || !last4) {
    return (
      <div className="bg-surface-secondary border border-border rounded-xl p-6 text-center">
        <div className="w-10 h-10 rounded-full bg-surface-tertiary flex items-center justify-center mx-auto mb-3">
          <svg className="w-5 h-5 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
          </svg>
        </div>
        <p className="text-text-muted text-sm">No card data available</p>
      </div>
    );
  }

  const getBrandLogo = () => {
    switch (brand.toLowerCase()) {
      case 'visa':
        return (
          <svg className="h-8" viewBox="0 0 48 16" fill="none">
            <path d="M19.5 15.5L21.9 0.5H25.5L23.1 15.5H19.5Z" fill="white"/>
            <path d="M35.7 0.8C34.9 0.5 33.7 0.1 32.2 0.1C28.7 0.1 26.2 1.9 26.2 4.5C26.2 6.4 27.9 7.5 29.2 8.2C30.6 8.9 31.1 9.4 31.1 10C31.1 11 29.9 11.5 28.8 11.5C27.2 11.5 26.4 11.3 25.1 10.7L24.5 10.4L23.9 14.1C24.9 14.5 26.7 14.9 28.5 14.9C32.2 14.9 34.7 13.1 34.7 10.3C34.7 8.8 33.8 7.6 31.8 6.6C30.6 6 29.8 5.5 29.8 4.9C29.8 4.3 30.5 3.7 31.9 3.7C33.1 3.7 34 3.9 34.6 4.2L34.9 4.4L35.7 0.8Z" fill="white"/>
            <path d="M40.7 0.5H37.9C37 0.5 36.3 0.7 35.9 1.7L30.7 15.5H34.4L35.1 13.3H39.6L40 15.5H43.3L40.7 0.5ZM36.1 10.3C36.4 9.5 37.7 5.9 37.7 5.9C37.7 5.9 38 5 38.2 4.4L38.5 5.7C38.5 5.7 39.3 9.3 39.5 10.3H36.1Z" fill="white"/>
            <path d="M15.8 0.5L12.4 10.6L12 8.8C11.3 6.5 9.1 4 6.6 2.8L9.7 15.5H13.4L19.5 0.5H15.8Z" fill="white"/>
            <path d="M8.7 0.5H3.1L3 0.8C7.4 1.9 10.3 4.7 11.3 8L10.2 1.7C10 0.8 9.4 0.5 8.7 0.5Z" fill="#F9A51A"/>
          </svg>
        );
      case 'mastercard':
        return (
          <div className="flex items-center">
            <div className="w-7 h-7 rounded-full bg-red-500 -mr-2"></div>
            <div className="w-7 h-7 rounded-full bg-yellow-500 opacity-80"></div>
          </div>
        );
      case 'amex':
        return <span className="text-white font-bold text-lg tracking-tight">AMEX</span>;
      default:
        return <span className="text-white font-semibold text-sm uppercase">{brand}</span>;
    }
  };

  const displayName = holderName || 'Stripe Customer';
  const expiry = expMonth && expYear ? `${String(expMonth).padStart(2, '0')}/${String(expYear).slice(-2)}` : '••/••';

  return (
    <div className="space-y-3">
      <div 
        className="relative w-full aspect-[1.586/1] max-w-[320px] rounded-2xl p-5 overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #1a1f2e 0%, #2d3548 50%, #1a1f2e 100%)',
          boxShadow: '0 10px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)'
        }}
      >
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
        </div>
        
        <div className="relative h-full flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div className="w-10 h-7 rounded bg-gradient-to-br from-yellow-300 to-yellow-500 flex items-center justify-center">
              <div className="w-6 h-4 border border-yellow-600/50 rounded-sm"></div>
            </div>
            <div className="opacity-90">
              {getBrandLogo()}
            </div>
          </div>
          
          <div className="space-y-3">
            <div className="text-white/90 text-xl tracking-[0.2em] font-light">
              •••• •••• •••• {last4}
            </div>
            
            <div className="flex justify-between items-end">
              <div>
                <p className="text-white/40 text-[10px] uppercase tracking-wider mb-0.5">Card Holder</p>
                <p className="text-white/90 text-sm font-medium uppercase tracking-wide">{displayName}</p>
              </div>
              <div className="text-right">
                <p className="text-white/40 text-[10px] uppercase tracking-wider mb-0.5">Expires</p>
                <p className="text-white/90 text-sm font-medium tracking-wide">{expiry}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <p className="text-text-muted text-xs text-center">
        {brand.charAt(0).toUpperCase() + brand.slice(1)} ending in {last4} · Masked card data from Stripe
      </p>
    </div>
  );
}
