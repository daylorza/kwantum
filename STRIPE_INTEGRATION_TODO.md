# Hosted Stripe Checkout: $249 AI Audit

The server endpoint is in place. The audit page still uses its booking form or
the existing Payment Link. **Do not enable live checkout until the steps below are complete.**

## Values to Replace

**Files containing placeholders:**
- [src/routes/api/create-checkout-session/+server.js](src/routes/api/create-checkout-session/+server.js)
- [.env.example](.env.example) (template only; set private values in your local `.env`)

| Field | Current value | What to set |
|---|---|---|
| `mode` | `payment` | Keep `payment` for the one-time audit. Only use `subscription` with a recurring Price and `payment_method_collection: 'always'`. |
| `success_url` | `${env.DOMAIN}/success?session_id={CHECKOUT_SESSION_ID}` | Create `/success` or point to a real confirmation page. Keep the literal `{CHECKOUT_SESSION_ID}` token. |
| `cancel_url` | `env.DOMAIN` | Choose the return URL, e.g. `${env.DOMAIN}/audit` to resume booking. |
| `line_items[].price` | `price_...` | Use the [Stripe Price ID](https://dashboard.stripe.com/prices) for one $249 USD audit, quantity `1`. Use the sandbox Price for testing and its live counterpart for production. |
| `STRIPE_SECRET_KEY` | Blank | Set a restricted server key with permission to create Checkout Sessions in the same Stripe environment as the Price. |
| `DOMAIN` | `http://localhost:3000` | Use the running site's origin without a trailing slash, e.g. `http://localhost:5173` for Vite or your HTTPS origin in production. |

## Configured Parameters

**File containing the Checkout Studio settings:**
- [src/routes/api/create-checkout-session/+server.js](src/routes/api/create-checkout-session/+server.js)

| Parameter | Value |
|---|---|
| `ui_mode` | `hosted_page` (Stripe Node SDK 23.3.0) |
| `billing_address_collection` | `auto` |
| `phone_number_collection` | `{ enabled: false }` |
| `automatic_tax` | `{ enabled: false }` |
| `allow_promotion_codes` | `false` |
| `submit_type` | `auto` |
| `integration_identifier` | `hosted_web_0001` |
| `origin_context` | `web` |
| `payment_method_collection` | `always` for subscriptions only. Omitted for this one-time payment. |

## Setup and Next Steps

### Files and flow

- [New SvelteKit endpoint](src/routes/api/create-checkout-session/+server.js): a browser POST to `/api/create-checkout-session` creates a server-priced Session and returns a `303` redirect to Stripe. Stripe returns the customer to the success or cancellation URL.
- [This checklist](STRIPE_INTEGRATION_TODO.md): tracks the remaining work. No new datastore, webhook or confirmation page was added.

### Test in a Stripe sandbox

1. Run `npm ci` to install the locked dependencies, including `stripe`. Add `STRIPE_SECRET_KEY` and `DOMAIN` to the existing untracked `.env` using the [template](.env.example). Use a [sandbox key](https://dashboard.stripe.com/test/apikeys). Never prefix either variable with `VITE_` or `PUBLIC_`. This redirect flow needs no browser key.
2. Replace the sample Price and return URLs above. Run `npm run dev` and confirm `DOMAIN` matches the printed origin. Restart after environment changes.
3. To test without changing the site, run this in the browser console on the local site:

   ```js
   const form = document.createElement('form');
   form.method = 'POST';
   form.action = '/api/create-checkout-session';
   document.body.append(form);
   form.submit();
   ```

4. Verify the amount and currency. In sandbox only, use `4242 4242 4242 4242` for success, `4000 0025 0000 3155` for authentication and `4000 0000 0000 0002` for a decline. Use a future expiry and any three-digit CVC. Start a fresh session to test cancellation.
5. Confirm successful payment in the sandbox Dashboard and verify both return destinations. Missing server configuration returns `503`; Stripe errors or a missing redirect URL return `502`.

### Before accepting payments

1. Connect the [audit purchase CTA](src/routes/audit/+page.svelte) with a normal POST form as above. `PUBLIC_STRIPE_AUDIT_URL` is for the separate Payment Link flow; do not put the endpoint or a secret there.
2. Add a [verified webhook](https://docs.stripe.com/checkout/fulfillment) and store its signing secret as `STRIPE_WEBHOOK_SECRET` server-side. Verify the raw body and signature. Handle `checkout.session.completed` and `checkout.session.async_payment_succeeded` only when paid; handle `checkout.session.async_payment_failed` without fulfillment. The success page is not proof of payment.
3. Record the Session ID against the audit order, deduplicate deliveries, and trigger scheduling once. Test the refund process for the five-hours-per-week guarantee.
4. Confirm the live product, Price, currency and return URLs. Configure the matching live key and webhook secret in the deployment secret store. Keep sandbox and live resources separate.

Resources: [Stripe Support](https://support.stripe.com) | [Stripe MCP](https://docs.stripe.com/mcp)
