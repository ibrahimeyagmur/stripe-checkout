import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { getSessionDetails } from '../lib/api';
import { SessionDetails } from '../types';
import CardPreview from '../components/CardPreview';
import ReceiptCard from '../components/ReceiptCard';
import { 
  SessionDetailsSection, 
  PaymentMethodSection, 
  ChargeSection, 
  BillingSection 
} from '../components/DetailSection';

export default function Result() {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<SessionDetails | null>(null);

  useEffect(() => {
    if (!sessionId) {
      setError('No session ID provided');
      setLoading(false);
      return;
    }

    const fetchSession = async () => {
      try {
        const result = await getSessionDetails(sessionId);
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load session details');
      } finally {
        setLoading(false);
      }
    };

    fetchSession();
  }, [sessionId]);

  if (loading) {
    return (
      <div className="min-h-screen pt-14 flex items-center justify-center">
        <div className="text-center">
          <svg className="w-8 h-8 text-accent animate-spin mx-auto mb-4" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
          </svg>
          <p className="text-text-muted text-sm">Loading payment details...</p>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen pt-14 flex items-center justify-center">
        <div className="text-center max-w-sm">
          <div className="w-12 h-12 rounded-full bg-error/10 flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-error" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01" />
            </svg>
          </div>
          <h2 className="text-lg font-semibold text-text-primary mb-2">Unable to load payment</h2>
          <p className="text-text-muted text-sm mb-6">{error || 'Session data not available'}</p>
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-sm text-accent hover:text-accent-hover transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Back to home</span>
          </Link>
        </div>
      </div>
    );
  }

  const { summary, session, charge, paymentMethod } = data;
  const isSuccess = summary.paymentStatus === 'paid';

  const chargeData = charge as Record<string, unknown> | null;
  const methodData = paymentMethod as Record<string, unknown> | null;
  const cardData = methodData?.card as Record<string, unknown> | null;
  const billingDetails = chargeData?.billing_details as Record<string, unknown> | null;
  const outcomeData = chargeData?.outcome as Record<string, unknown> | null;

  return (
    <div className="min-h-screen pt-14">
      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            {isSuccess ? (
              <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center">
                <svg className="w-5 h-5 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            ) : (
              <div className="w-10 h-10 rounded-full bg-error/20 flex items-center justify-center">
                <svg className="w-5 h-5 text-error" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
            )}
            <div>
              <h1 className="text-2xl font-semibold text-text-primary">
                {isSuccess ? 'Payment successful' : 'Payment failed'}
              </h1>
              <p className="text-text-muted text-sm">
                {isSuccess 
                  ? 'Your transaction has been processed successfully.' 
                  : 'We could not process your payment.'}
              </p>
            </div>
          </div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="flex justify-center lg:justify-start">
              <CardPreview 
                brand={summary.cardBrand}
                last4={summary.cardLast4}
                expMonth={summary.cardExpMonth}
                expYear={summary.cardExpYear}
                holderName={summary.customerName || summary.customerEmail?.split('@')[0]}
              />
            </div>
            
            <PaymentMethodSection
              brand={summary.cardBrand}
              last4={summary.cardLast4}
              expMonth={summary.cardExpMonth}
              expYear={summary.cardExpYear}
              funding={cardData?.funding as string | null}
              country={cardData?.country as string | null}
            />

            <BillingSection
              name={billingDetails?.name as string | null}
              email={billingDetails?.email as string | null}
              country={(billingDetails?.address as Record<string, unknown>)?.country as string | null}
              postalCode={(billingDetails?.address as Record<string, unknown>)?.postal_code as string | null}
            />
            
            <div className="pt-4">
              <Link 
                to="/" 
                className="inline-flex items-center justify-center gap-2 w-full bg-accent hover:bg-accent-hover text-white text-sm font-medium py-3 px-4 rounded-xl transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                <span>Make another payment</span>
              </Link>
            </div>
          </div>
          
          <div className="space-y-6">
            <ReceiptCard 
              status={summary.paymentStatus}
              amount={summary.amount}
              currency={summary.currency}
              created={summary.created}
              sessionId={(session as Record<string, unknown>)?.id as string || sessionId || ''}
              paymentIntentId={(session as Record<string, unknown>)?.payment_intent as string | null}
              receiptUrl={chargeData?.receipt_url as string | null}
            />
            
            <SessionDetailsSection
              sessionStatus={(session as Record<string, unknown>)?.status as string || 'unknown'}
              paymentStatus={summary.paymentStatus}
              customerEmail={summary.customerEmail}
              customerId={(session as Record<string, unknown>)?.customer as string | null}
            />
            
            <ChargeSection
              chargeId={chargeData?.id as string | null}
              receiptUrl={chargeData?.receipt_url as string | null}
              riskLevel={outcomeData?.risk_level as string | null}
              riskScore={outcomeData?.risk_score as number | null}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
