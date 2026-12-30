/**
 * Dormant planner-specific policy. Called only with fresh Stripe objects from
 * a server SDK after the raw webhook signature is verified. This module is
 * NOT a webhook, payment processor or storage adapter.
 */
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';

export const PLANNER_CENTS = 900;
const SESSION_ID = /^cs_(test|live)_[A-Za-z0-9]+$/;
const PRICE_ID = /^price_[A-Za-z0-9]+$/;
const PRODUCT_ID = /^prod_[A-Za-z0-9]+$/;
const LINK_ID = /^plink_[A-Za-z0-9]+$/;

export function approvedEvent(type) {
  return type === 'checkout.session.completed' ||
    type === 'checkout.session.async_payment_succeeded';
}

function objectId(value) {
  return typeof value === 'string' ? value : value?.id;
}

/** Strict allowlist; do not infer eligibility from a success URL or metadata. */
export function verifyPlannerPayment({ session, lineItems, intent, charge }, allowed) {
  if (typeof allowed?.live !== 'boolean' || !PRICE_ID.test(allowed.priceId || '') ||
      !PRODUCT_ID.test(allowed.productId || '') || !LINK_ID.test(allowed.linkId || '')) {
    return { ok:false, reason:'configuration' };
  }
  const prefix = allowed.live ? 'cs_live_' : 'cs_test_';
  if (!SESSION_ID.test(session?.id || '') || !session.id.startsWith(prefix) ||
      session.livemode !== allowed.live || objectId(session.payment_link) !== allowed.linkId ||
      session.mode !== 'payment' || session.status !== 'complete' ||
      session.payment_status !== 'paid' || session.currency !== 'usd' ||
      session.amount_subtotal !== PLANNER_CENTS ||
      !Number.isSafeInteger(session.amount_total) || session.amount_total < PLANNER_CENTS) {
    return { ok:false, reason:'session' };
  }
  const rows = lineItems?.data;
  const line = rows?.[0];
  if (!Array.isArray(rows) || rows.length !== 1 || lineItems.has_more !== false ||
      line?.quantity !== 1 || line.currency !== 'usd' ||
      line.amount_subtotal !== PLANNER_CENTS || line.amount_discount !== 0 ||
      line.price?.id !== allowed.priceId || objectId(line.price?.product) !== allowed.productId ||
      line.price?.unit_amount !== PLANNER_CENTS || line.price?.currency !== 'usd' ||
      line.price?.type !== 'one_time') {
    return { ok:false, reason:'product' };
  }
  if (!intent?.id || intent.id !== objectId(session.payment_intent) ||
      intent.livemode !== allowed.live || intent.status !== 'succeeded' ||
      intent.currency !== 'usd' || intent.amount_received !== session.amount_total ||
      !charge?.id || charge.id !== objectId(intent.latest_charge) ||
      objectId(charge.payment_intent) !== intent.id || charge.livemode !== allowed.live ||
      charge.paid !== true || charge.captured !== true || charge.refunded !== false ||
      charge.amount_refunded !== 0 || charge.disputed !== false ||
      charge.currency !== 'usd' || charge.amount !== session.amount_total) {
    return { ok:false, reason:'settlement' };
  }
  const email = session.customer_details?.email;
  if (typeof email !== 'string' || email.length > 254 ||
      !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) ||
      /[\r\n\x00-\x1f\x7f]/.test(email)) {
    return { ok:false, reason:'email' };
  }
  return { ok:true, sessionId:session.id, paymentIntentId:intent.id, email, total:session.amount_total };
}

/** Random capability only. Store token hash, not token, in entitlement record.
 * An encrypted token copy belongs in an outbox while a delivery email retries.
 * Never include capability in logs/analytics, public HTML or the success URL.
 */
export function createDownloadCapability() {
  const token = randomBytes(32).toString('base64url');
  return { token, hash:hashCapability(token) };
}
export function hashCapability(token) {
  if (typeof token !== 'string' || !/^[A-Za-z0-9_-]{43}$/.test(token)) return null;
  const bytes = Buffer.from(token, 'base64url');
  if (bytes.length !== 32 || bytes.toString('base64url') !== token) return null;
  return createHash('sha256').update(bytes).digest('hex');
}
export function checkCapability(token, storedHash) {
  const computed = hashCapability(token);
  if (!computed || typeof storedHash !== 'string' || !/^[a-f0-9]{64}$/.test(storedHash)) return false;
  return timingSafeEqual(Buffer.from(computed,'hex'),Buffer.from(storedHash,'hex'));
}
