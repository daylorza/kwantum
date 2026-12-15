import { error, redirect } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';
import { auditCheckout, checkoutMode } from '$lib/server/audit.js';
import Stripe from 'stripe';

export async function POST({ url, request }) {
  const configured = checkoutMode(env);
  const location = configured && await auditCheckout(new Stripe(env.STRIPE_SECRET_KEY), env, url.origin)
    .catch(() => null);
  if (location) redirect(303, location);
  if (request.headers.get('accept')?.includes('text/html')) redirect(303, '/audit?checkout=unavailable');
  error(configured ? 502 : 503, 'Checkout is unavailable.');
}
