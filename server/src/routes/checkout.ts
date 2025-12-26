import { Router, Request, Response } from 'express';
import { stripe, validateAmount, toMinorUnit, fromMinorUnit, formatCurrency } from '../lib/stripe';
import { CreateSessionRequest, CreateSessionResponse, SessionDetails } from '../types';
import Stripe from 'stripe';

const router = Router();

const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

router.post('/session', async (req: Request<{}, {}, CreateSessionRequest>, res: Response) => {
  try {
    const { amount, currency = 'TRY' } = req.body;

    const validation = validateAmount(amount, currency);
    if (!validation.valid) {
      return res.status(400).json({ error: validation.error });
    }

    const amountInMinorUnit = toMinorUnit(amount, currency);

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card'],
      customer_creation: 'always',
      line_items: [
        {
          price_data: {
            currency: currency.toLowerCase(),
            product_data: {
              name: 'Account Top-up',
              description: `Balance load of ${formatCurrency(amount, currency)}`,
            },
            unit_amount: amountInMinorUnit,
          },
          quantity: 1,
        },
      ],
      success_url: `${CLIENT_URL}/result?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${CLIENT_URL}/cancel`,
      metadata: {
        requested_amount: amount.toString(),
        currency: currency.toUpperCase(),
      },
    });

    const response: CreateSessionResponse = {
      url: session.url!,
      id: session.id,
    };

    res.json(response);
  } catch (error) {
    console.error('Error creating checkout session:', error);
    res.status(500).json({ error: 'Failed to create checkout session' });
  }
});

router.get('/session/:id', async (req: Request<{ id: string }>, res: Response) => {
  try {
    const { id } = req.params;

    const session = await stripe.checkout.sessions.retrieve(id, {
      expand: ['payment_intent', 'customer', 'payment_intent.latest_charge'],
    });

    let customer: Stripe.Customer | Stripe.DeletedCustomer | null = null;
    let paymentIntent: Stripe.PaymentIntent | null = null;
    let charge: Stripe.Charge | null = null;
    let paymentMethod: Stripe.PaymentMethod | null = null;

    if (session.customer) {
      customer = session.customer as Stripe.Customer | Stripe.DeletedCustomer;
    }

    if (session.payment_intent) {
      paymentIntent = session.payment_intent as Stripe.PaymentIntent;
      
      if (paymentIntent.latest_charge) {
        charge = paymentIntent.latest_charge as Stripe.Charge;
      }

      if (paymentIntent.payment_method && typeof paymentIntent.payment_method === 'string') {
        try {
          paymentMethod = await stripe.paymentMethods.retrieve(paymentIntent.payment_method);
        } catch (e) {
          console.warn('Could not retrieve payment method:', e);
        }
      } else if (paymentIntent.payment_method) {
        paymentMethod = paymentIntent.payment_method as Stripe.PaymentMethod;
      }
    }

    const currency = session.currency?.toUpperCase() || 'TRY';
    const amountTotal = session.amount_total || 0;

    let cardBrand: string | null = null;
    let cardLast4: string | null = null;
    let cardExpMonth: number | null = null;
    let cardExpYear: number | null = null;

    if (paymentMethod?.card) {
      cardBrand = paymentMethod.card.brand;
      cardLast4 = paymentMethod.card.last4;
      cardExpMonth = paymentMethod.card.exp_month;
      cardExpYear = paymentMethod.card.exp_year;
    } else if (charge?.payment_method_details?.card) {
      const cardDetails = charge.payment_method_details.card;
      cardBrand = cardDetails.brand;
      cardLast4 = cardDetails.last4;
      cardExpMonth = cardDetails.exp_month;
      cardExpYear = cardDetails.exp_year;
    }

    const customerData = customer as Stripe.Customer | null;

    const response: SessionDetails = {
      session,
      customer,
      paymentIntent,
      charge,
      paymentMethod,
      summary: {
        amount: fromMinorUnit(amountTotal, currency),
        amountFormatted: formatCurrency(fromMinorUnit(amountTotal, currency), currency),
        currency,
        status: session.status || 'unknown',
        paymentStatus: session.payment_status,
        customerEmail: session.customer_details?.email || customerData?.email || null,
        customerName: session.customer_details?.name || customerData?.name || null,
        cardBrand,
        cardLast4,
        cardExpMonth,
        cardExpYear,
        created: session.created,
        metadata: (session.metadata as Record<string, string>) || {},
      },
    };

    res.json(response);
  } catch (error) {
    console.error('Error retrieving session:', error);
    if ((error as Stripe.StripeRawError).type === 'StripeInvalidRequestError') {
      return res.status(404).json({ error: 'Session not found' });
    }
    res.status(500).json({ error: 'Failed to retrieve session details' });
  }
});

export default router;
