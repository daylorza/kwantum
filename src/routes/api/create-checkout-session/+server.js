import { error, redirect } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';
import Stripe from 'stripe';

export async function POST() {
  if (!env.STRIPE_SECRET_KEY || !env.DOMAIN) error(503, 'Checkout is not configured.');

  const stripe = new Stripe(env.STRIPE_SECRET_KEY);
  const session = await stripe.checkout.sessions.create({
    ui_mode: 'hosted_page',
    mode: 'payment',
    billing_address_collection: 'auto',
    phone_number_collection: { enabled: false },
    automatic_tax: { enabled: false },
    allow_promotion_codes: false,
    submit_type: 'auto',
    integration_identifier: 'hosted_web_0001',
    origin_context: 'web',
    success_url: `${env.DOMAIN}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: env.DOMAIN,
    line_items: [{ price: 'price_...', quantity: 1 }]
  }).catch(() => null);

  if (!session?.url) error(502, 'Checkout is unavailable.');
  redirect(303, session.url);
}
