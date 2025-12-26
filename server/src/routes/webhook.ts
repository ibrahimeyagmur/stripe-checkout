import { Router, Request, Response } from 'express';
import { stripe } from '../lib/stripe';
import Stripe from 'stripe';
import { WebhookEvent } from '../types';

const router = Router();

const sessionStatusMap = new Map<string, { status: string; updatedAt: number }>();

const webhookEvents: WebhookEvent[] = [];
const MAX_EVENTS = 100;

function logEvent(event: Stripe.Event) {
  const webhookEvent: WebhookEvent = {
    id: event.id,
    type: event.type,
    created: event.created,
  };

  if (event.type === 'checkout.session.completed' || event.type === 'checkout.session.expired') {
    const session = event.data.object as Stripe.Checkout.Session;
    webhookEvent.sessionId = session.id;
    webhookEvent.status = session.status || undefined;
    
    sessionStatusMap.set(session.id, {
      status: session.status || 'unknown',
      updatedAt: Date.now(),
    });
    
    console.log(`[Webhook] ${event.type}: Session ${session.id} - Status: ${session.status}`);
  }

  if (event.type === 'payment_intent.succeeded' || event.type === 'payment_intent.payment_failed') {
    const paymentIntent = event.data.object as Stripe.PaymentIntent;
    webhookEvent.status = paymentIntent.status;
    
    console.log(`[Webhook] ${event.type}: PaymentIntent ${paymentIntent.id} - Status: ${paymentIntent.status}`);
  }

  webhookEvents.unshift(webhookEvent);
  if (webhookEvents.length > MAX_EVENTS) {
    webhookEvents.pop();
  }
}

router.post('/', async (req: Request, res: Response) => {
  const sig = req.headers['stripe-signature'];
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  let event: Stripe.Event;

  if (webhookSecret && sig) {
    try {
      event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      console.error(`[Webhook] Signature verification failed: ${message}`);
      return res.status(400).json({ error: `Webhook signature verification failed: ${message}` });
    }
  } else {
    console.warn('[Webhook] No webhook secret configured, skipping signature verification');
    try {
      event = JSON.parse(req.body.toString());
    } catch {
      return res.status(400).json({ error: 'Invalid JSON body' });
    }
  }

  console.log(`[Webhook] Received event: ${event.type} (${event.id})`);

  switch (event.type) {
    case 'checkout.session.completed':
    case 'checkout.session.expired':
    case 'payment_intent.succeeded':
    case 'payment_intent.payment_failed':
    case 'payment_intent.created':
    case 'charge.succeeded':
    case 'charge.failed':
      logEvent(event);
      break;
    default:
      console.log(`[Webhook] Unhandled event type: ${event.type}`);
  }

  res.json({ received: true });
});

router.get('/status/:sessionId', (req: Request<{ sessionId: string }>, res: Response) => {
  const { sessionId } = req.params;
  const status = sessionStatusMap.get(sessionId);
  
  if (status) {
    res.json(status);
  } else {
    res.status(404).json({ error: 'Session status not found' });
  }
});

router.get('/events', (_req: Request, res: Response) => {
  res.json(webhookEvents.slice(0, 20));
});

export default router;
