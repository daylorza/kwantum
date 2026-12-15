import { env } from '$env/dynamic/private';
import { AuditEmailError, processWebhook } from '$lib/server/audit.js';
import Stripe from 'stripe';

export async function POST({ request }) {
  if (!env.STRIPE_SECRET_KEY || !env.STRIPE_WEBHOOK_SECRET) return new Response(null, { status: 503 });
  const stripe = new Stripe(env.STRIPE_SECRET_KEY);
  const body = new Uint8Array(await request.arrayBuffer());
  const status = await processWebhook(stripe, env, body, request.headers.get('stripe-signature'))
    .catch(error => {
      // Never log webhook bodies, provider responses or buyer details.
      console.error('Audit webhook:', error instanceof AuditEmailError ? error.message : 'Session processing failed');
      return 503;
    });
  return new Response(null, { status });
}
