import test from 'node:test';
import assert from 'node:assert/strict';
import { handlePlannerWebhook } from '../src/lib/design-lab/fulfillment-orchestration.mjs';
const config={enabled:true,webhookSecret:'test-only',live:false,priceId:'price_T',productId:'prod_T',linkId:'plink_T'};
function fixture() {
 let session={id:'cs_test_T',livemode:false,payment_link:'plink_T',mode:'payment',status:'complete',payment_status:'paid',currency:'usd',amount_subtotal:900,amount_total:900,payment_intent:'pi_T',customer_details:{email:'buyer@example.com'}};
 let lineItems={data:[{quantity:1,currency:'usd',amount_subtotal:900,amount_discount:0,price:{id:'price_T',product:'prod_T',unit_amount:900,currency:'usd',type:'one_time'}}],has_more:false};
 let intent={id:'pi_T',livemode:false,status:'succeeded',currency:'usd',amount_received:900,latest_charge:'ch_T'};
 let charge={id:'ch_T',payment_intent:'pi_T',livemode:false,paid:true,captured:true,refunded:false,amount_refunded:0,disputed:false,currency:'usd',amount:900};
 let event={id:'evt_T',type:'checkout.session.completed',livemode:false,data:{object:{id:'cs_test_T'}}};
 const entitlements=new Map();
 const stripe={webhooks:{constructEvent:(raw,sig,secret)=>{if(sig!=='valid'||raw!=='raw'||secret!=='test-only')throw Error('invalid');return event}},checkout:{sessions:{retrieve:async()=>session,listLineItems:async()=>lineItems}},paymentIntents:{retrieve:async()=>intent},charges:{retrieve:async()=>charge}};
 // Mock ONLY: production must enforce this atomically in durable storage.
 const store={reserveAndEnqueue:async (row)=>{if(entitlements.has(row.sessionId))return 'duplicate';entitlements.set(row.sessionId,row);return 'created'}};
 const invoke=(options={})=>handlePlannerWebhook({rawBody:'raw',signature:'valid',stripe,store,config,...options});
 return {session,lineItems,intent,charge,event,stripe,store,entitlements,invoke};
}
test('dormant config does not receive webhook',async()=>{let f=fixture();assert.equal((await f.invoke({config:{...config,enabled:false}})).status,503);assert.equal(f.entitlements.size,0)});
test('invalid signature rejects before reading or enqueueing',async()=>{let f=fixture();assert.equal((await f.invoke({signature:'fake'})).status,400);assert.equal(f.entitlements.size,0)});
test('completion then asynchronous success creates one entitlement',async()=>{let f=fixture();assert.equal((await f.invoke()).code,'queued');f.event.id='evt_T2';f.event.type='checkout.session.async_payment_succeeded';assert.equal((await f.invoke()).code,'already_queued');assert.equal(f.entitlements.size,1)});
test('concurrent deliveries queue once in atomic store mock',async()=>{let f=fixture();let r=await Promise.all([f.invoke(),f.invoke()]);assert.deepEqual(r.map(x=>x.code).sort(),['already_queued','queued']);assert.equal(f.entitlements.size,1)});
test('earlier unpaid event does not deliver; later paid event does',async()=>{let f=fixture();f.session.payment_status='unpaid';assert.equal((await f.invoke()).code,'awaiting_payment');assert.equal(f.entitlements.size,0);f.session.payment_status='paid';f.event.type='checkout.session.async_payment_succeeded';assert.equal((await f.invoke()).code,'queued')});
test('other products unaffected',async()=>{let f=fixture();f.session.payment_link='plink_Other';assert.equal((await f.invoke()).code,'ignored_product');assert.equal(f.entitlements.size,0)});
test('settlement mismatch fails closed',async()=>{let f=fixture();f.charge.disputed=true;assert.equal((await f.invoke()).status,503);assert.equal(f.entitlements.size,0)});
test('unconfirmed durable state retries',async()=>{let f=fixture();f.store.reserveAndEnqueue=async()=>undefined;assert.equal((await f.invoke()).status,503);assert.equal(f.entitlements.size,0)});
test('durable store exception retries',async()=>{let f=fixture();f.store.reserveAndEnqueue=async()=>{throw Error('offline')};assert.equal((await f.invoke()).status,503);assert.equal(f.entitlements.size,0)});
test('out of order refund detection rejects fresh state',async()=>{let f=fixture();f.charge.refunded=true;f.charge.amount_refunded=900;assert.equal((await f.invoke()).status,503);assert.equal(f.entitlements.size,0)});
