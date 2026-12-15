import { env } from '$env/dynamic/private';
import { auditReceipt } from '$lib/server/audit.js';
import Stripe from 'stripe';

export async function load({ url, setHeaders }) {
  setHeaders({ 'cache-control': 'private, no-store', 'x-robots-tag': 'noindex, nofollow' });
  const id = url.searchParams.get('session_id');
  if (!id || !env.STRIPE_SECRET_KEY) return { state: 'unknown' };
  return auditReceipt(new Stripe(env.STRIPE_SECRET_KEY), env, id)
    .catch(() => ({ state: 'unknown' }));
}
