import AmountCard from '../components/AmountCard';

export default function Landing() {
  return (
    <div className="min-h-screen pt-14">
      <div className="max-w-5xl mx-auto px-6">
        <div className="pt-24 pb-16">
          <div className="max-w-2xl mx-auto text-center mb-12 animate-in">
            <h1 className="text-[40px] leading-tight font-semibold text-text-primary mb-4 tracking-tight">
              Secure payments with Stripe Checkout
            </h1>
            <p className="text-lg text-text-secondary leading-relaxed">
              Accept payments through Stripe's pre-built, hosted payment page. Fast, secure, and optimized for conversion.
            </p>
          </div>

          <div className="animate-in" style={{ animationDelay: '100ms' }}>
            <AmountCard />
          </div>

          <div className="mt-20 max-w-xl mx-auto animate-in" style={{ animationDelay: '200ms' }}>
            <p className="text-center text-text-muted text-xs uppercase tracking-wider mb-4">Test cards</p>
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-surface-secondary border border-border rounded-lg px-4 py-3 text-center">
                <p className="text-text-primary font-mono text-xs">4242 4242 4242 4242</p>
                <p className="text-text-muted text-[11px] mt-1">Succeeds</p>
              </div>
              <div className="bg-surface-secondary border border-border rounded-lg px-4 py-3 text-center">
                <p className="text-text-primary font-mono text-xs">4000 0000 0000 9995</p>
                <p className="text-text-muted text-[11px] mt-1">Declines</p>
              </div>
              <div className="bg-surface-secondary border border-border rounded-lg px-4 py-3 text-center">
                <p className="text-text-primary font-mono text-xs">4000 0025 0000 3155</p>
                <p className="text-text-muted text-[11px] mt-1">3D Secure</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
