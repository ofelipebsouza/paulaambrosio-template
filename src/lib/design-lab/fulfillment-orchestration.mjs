/**
 * Dormant webhook orchestration. An eventual server endpoint must inject a
 * configured Stripe SDK instance and durable, atomic entitlement/outbox store.
 * No endpoint or checkout is enabled by this file.
 */
import { approvedEvent, verifyPlannerPayment } from './fulfillment-policy.mjs';

const idOf = (value) => typeof value === 'string' ? value : value?.id;
const reply = (status, code) => ({ status, code });

/**
 * Durable store contract: reserveAndEnqueue commits event ID + unique session
 * entitlement + encrypted email outbox in ONE atomic operation; returns
 * "created" or "duplicate". Never return duplicate without a durable record.
 * The worker sends the same capability on retries; it acknowledges after
 * successful delivery. No send occurs inline here, and no memory fallback.
 */
export async function handlePlannerWebhook({ rawBody, signature, stripe, store, config }) {
  if (!config?.enabled || !config.webhookSecret || !stripe || !store ||
      typeof store.reserveAndEnqueue !== 'function') {
    return reply(503, 'not_configured');
  }
  if (typeof signature !== 'string' || !signature || typeof rawBody !== 'string') {
    return reply(400, 'invalid_request');
  }
  let event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, config.webhookSecret);
  } catch {
    return reply(400, 'invalid_signature');
  }
  if (!approvedEvent(event?.type)) return reply(200, 'ignored_event');
  if (event.livemode !== config.live) return reply(400, 'wrong_environment');
  const sessionId = event.data?.object?.id;
  if (typeof sessionId !== 'string' || !/^cs_(test|live)_[A-Za-z0-9]+$/.test(sessionId) ||
      typeof event.id !== 'string' || !/^evt_[A-Za-z0-9]+$/.test(event.id)) {
    return reply(400, 'invalid_event');
  }
  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    // This webhook may receive unrelated checkouts for the existing business.
    // Never treat those as planner entitlements or change their records.
    if (idOf(session.payment_link) !== config.linkId) return reply(200, 'ignored_product');
    // Delayed payment methods produce a completion event before settlement.
    if (session.payment_status !== 'paid') return reply(200, 'awaiting_payment');
    const intentId = idOf(session.payment_intent);
    if (!intentId) return reply(503, 'payment_not_retrievable');
    const [lineItems, intent] = await Promise.all([
      stripe.checkout.sessions.listLineItems(session.id, { limit: 2 }),
      stripe.paymentIntents.retrieve(intentId)
    ]);
    const chargeId = idOf(intent.latest_charge);
    if (!chargeId) return reply(503, 'charge_not_retrievable');
    const charge = await stripe.charges.retrieve(chargeId);
    const verdict = verifyPlannerPayment({session,lineItems,intent,charge}, config);
    // A genuine paid planner event failing policy is unexpected: alert an
    // operator using non-sensitive metadata outside this helper and let Stripe
    // retry. Do not send a product or mark it fulfilled.
    if (!verdict.ok) return reply(503, 'payment_validation_failed');
    const result = await store.reserveAndEnqueue({
      eventId:event.id, sessionId:verdict.sessionId,
      paymentIntentId:verdict.paymentIntentId, buyerEmail:verdict.email,
      total:verdict.total, currency:'usd', sku:'design-lab-planner-bilingual-v1'
    });
    if (result !== 'created' && result !== 'duplicate') {
      return reply(503, 'durable_commit_unconfirmed');
    }
    return reply(200, result === 'created' ? 'queued' : 'already_queued');
  } catch {
    // Network, Stripe API, or durable-store errors are retryable.
    return reply(503, 'retry');
  }
}
