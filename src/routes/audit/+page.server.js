import { env } from '$env/dynamic/private';
import { checkoutMode } from '$lib/server/audit.js';

export function load({ url }) {
  const notice = url.searchParams.get('checkout');
  return {
    mode: checkoutMode(env),
    notice: ['cancelled', 'unavailable'].includes(notice) ? notice : null
  };
}
