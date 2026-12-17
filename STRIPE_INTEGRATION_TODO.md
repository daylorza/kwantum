# Hosted Stripe Checkout: $249 AI Audit

The audit page, hosted Checkout, confirmation screen and signed webhook are wired.
**Start in a Stripe sandbox.** Live Checkout Sessions are off by default.
The paid session is 45 minutes; the public 30-minute introduction is a different event.

## Tuesday, December 15, 2026 - Production checklist

Sandbox checkout and the purchase notification to Gmail worked. Live payments are still off.

- [ ] Verify `kwantumtech.com` in [Resend](https://resend.com/domains). Test the branded sender and delivery to `hello@kwantumtech.com`.
- [ ] Confirm Stripe account activation and payouts. Create the live $249 USD one-time Price and restricted key. Enable customer receipts.
- [ ] Review and commit the checkout changes. Deploy to Netlify with `prod=false`, no sandbox credentials and no legacy Payment Link in production.
- [ ] Register `https://kwantumtech.com/api/webhook` in live [Stripe Workbench](https://dashboard.stripe.com/workbench/webhooks) for the three events below. Configure the production-only Netlify variables, including the new signing secret.
- [ ] Confirm manual scheduling and the five-hour refund process. After launch approval, set `prod=true`, redeploy and check the first real purchase for webhook success, studio notification and customer receipt.

## Values to Replace

**Configuration template:** [.env.example](.env.example). Set values in the ignored `.env`
for local testing and in the platform's server-side secrets store for deployment.
Keep Stripe credentials out of `PUBLIC_` and `VITE_` variables. Do not commit them.

| Field | Current value | What to set |
|---|---|---|
| `STRIPE_AUDIT_PRICE_ID` | Blank in template | Active, one-time [Price](https://dashboard.stripe.com/prices) for $249 USD. Use the matching sandbox or live Price. |
| `STRIPE_SECRET_KEY` | Blank | Restricted key for the same environment. Allow creating, retrieving (with line items) and updating Checkout Sessions. |
| `DOMAIN` | `http://localhost:3000` | Use the site origin, HTTPS in production. Loopback development uses the actual local port. |
| `AUDIT_SCHEDULING_URL` | Blank | Leave blank for manual follow-up by the studio. For self-scheduling, use a dedicated 45-minute event, `https://calendly.com/<account>/<event>`, not the intro call. |
| `STRIPE_WEBHOOK_SECRET` | Blank | Signing secret for the local listener or deployed endpoint, not the API key. |
| `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` | Existing contact settings | Use a verified Resend sender. Purchase alerts go directly to `hello@kwantumtech.com`, independently of contact form recipients. |
| `STRIPE_TEST_EMAIL` | Blank | Optional controlled inbox for sandbox email tests. Blank suppresses sandbox mail. Never used for live payments. |
| `prod` | `false` | Server-only flag. Set `true` only after completing the live checklist. Overrides the older `STRIPE_LIVE_ENABLED` setting when present. |
| `PUBLIC_STRIPE_AUDIT_URL` | Blank | Leave blank. A valid legacy Payment Link is a separate checkout flow, not covered by this fulfillment handler. |

## Configured Parameters

**File containing the Checkout Studio settings:**
- [src/lib/server/audit.js](src/lib/server/audit.js)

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
| `mode`, `line_items` | `payment`, one unit of `STRIPE_AUDIT_PRICE_ID` |
| `success_url` | `{origin}/success?session_id={CHECKOUT_SESSION_ID}` |
| `cancel_url` | `{origin}/audit?checkout=cancelled` |

## Setup and Next Steps

### Files and flow

1. The [audit page](src/routes/audit/+page.svelte) uses the [server checkout mode](src/routes/audit/+page.server.js). Both purchase buttons submit to [POST /api/create-checkout-session](src/routes/api/create-checkout-session/+server.js). The browser follows a `303` to Stripe. The inquiry form remains available.
2. The [confirmation page](src/routes/success/+page.svelte) uses a [server lookup](src/routes/success/+page.server.js), not the redirect alone. After verified payment it explains the studio will follow up, or shows the calendar when configured. Reloading the page never sends email.
3. Independently, [POST /api/webhook](src/routes/api/webhook/+server.js) verifies the raw body and signature, then rechecks the Session, payment, environment, Price, amount and quantity. For a paid audit it sends the studio the buyer's name and email, amount, status and Stripe references, even if the browser never returns. Reply to the live alert to arrange the session. With Calendly configured, the buyer also gets a separate invitation. No messages are sent for pending or failed payments.
4. Track orders in Stripe by Checkout Session ID and `metadata.service=ai-audit`. `audit_studio_email_id` and `audit_email_id` record Resend acceptance for the alert and invitation respectively, not delivery or booking. `audit_payment_failed` flags a delayed failure. Each message has its own per-Session idempotency key covering concurrent retries for 24 hours. If Stripe metadata writes fail for longer, reconcile with Resend before replaying to avoid duplicate mail.

### Test in a Stripe sandbox

1. Run `npm ci` (Node 22.12+), then `node --test scripts/*.test.mjs`. The [payment tests](scripts/audit-checkout.test.mjs) simulate Stripe and Resend locally. Set the [sandbox key](https://dashboard.stripe.com/test/apikeys) and Price above.
2. With the Stripe CLI signed into the same sandbox, forward the three events to the actual Vite port:

   ```sh
   stripe listen --events checkout.session.completed,checkout.session.async_payment_succeeded,checkout.session.async_payment_failed --forward-to http://localhost:5173/api/webhook
   ```

3. Put the listener's signing secret in `STRIPE_WEBHOOK_SECRET`. Set `STRIPE_TEST_EMAIL` to an inbox you control. The `onboarding@resend.dev` sender can only send to your Resend account email. For delivery to the studio, [verify your domain](https://resend.com/domains) and use a `CONTACT_FROM_EMAIL` on that domain. This sends real email to the test inbox only. Restart the server after changes.
4. Open `/audit`, confirm test mode and $249 USD, then buy through the actual CTA. In sandbox only, use `4242 4242 4242 4242` for success, `4000 0025 0000 3155` for authentication or `4000 0000 0000 0002` for a decline. Use a future expiry and any three-digit CVC. Test cancellation separately.
5. Verify the Dashboard payment, return screen, webhook delivery, email and duplicate handling. A generic CLI fixture will not match this audit. Calendly can create real bookings even when Stripe is in test mode; use a test event.

### Before accepting payments

1. Register the HTTPS `/api/webhook` destination for the same three events in [Workbench](https://dashboard.stripe.com/workbench/webhooks). Use the destination's own signing secret. Monitor failed deliveries and retry after fixing the underlying issue.
2. Verify the email sender, studio inbox, follow-up process and manual full-refund process for the five-hour guarantee. If using Calendly, verify the event is 45 minutes. It is a reusable link, not a single-use booking token.
3. Set the live key, live Price, public HTTPS origin, webhook secret and verified sender, then set `prod=true` in the server environment. A mismatched test key disables new Checkout Sessions. The receipt and email routing always use Stripe's verified payment mode, not a URL flag. Confirm the live Price is $249 USD before switching. If changing Prices later, reconcile outstanding delayed payments first; the verifier expects the configured Price. Changing the amount also requires updating the site copy and server total check.

Resources: [Stripe Support](https://support.stripe.com) | [Stripe MCP](https://docs.stripe.com/mcp)
