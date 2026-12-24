import test from 'node:test';
import assert from 'node:assert/strict';
import { verifyPlannerPayment, approvedEvent, createDownloadCapability, checkCapability, hashCapability } from '../src/lib/design-lab/fulfillment-policy.mjs';
const allowed={live:false,priceId:'price_T',productId:'prod_T',linkId:'plink_T'};
const ok={
 session:{id:'cs_test_T',livemode:false,payment_link:'plink_T',mode:'payment',status:'complete',payment_status:'paid',currency:'usd',amount_subtotal:900,amount_total:963,payment_intent:'pi_T',customer_details:{email:'buyer@example.com'}},
 lineItems:{data:[{quantity:1,currency:'usd',amount_subtotal:900,amount_discount:0,price:{id:'price_T',product:'prod_T',unit_amount:900,currency:'usd',type:'one_time'}}],has_more:false},
 intent:{id:'pi_T',livemode:false,status:'succeeded',currency:'usd',amount_received:963,latest_charge:'ch_T'},
 charge:{id:'ch_T',payment_intent:'pi_T',livemode:false,paid:true,captured:true,refunded:false,amount_refunded:0,disputed:false,currency:'usd',amount:963}
};
test('one verified $9 purchase with extra tax is one entitlement',()=>{const r=verifyPlannerPayment(ok,allowed);assert.equal(r.ok,true);assert.equal(r.sessionId,ok.session.id);assert.equal(r.email,'buyer@example.com')});
const cases=[
 ['no config',x=>x,{},'configuration'],
 ['unpaid',x=>x.session.payment_status='unpaid',allowed,'session'],
 ['wrong live mode',x=>x.session.livemode=true,allowed,'session'],
 ['other payment link',x=>x.session.payment_link='plink_Other',allowed,'session'],
 ['no checkout completion',x=>x.session.status='open',allowed,'session'],
 ['wrong price',x=>x.lineItems.data[0].price.id='price_Other',allowed,'product'],
 ['more than one',x=>x.lineItems.data[0].quantity=2,allowed,'product'],
 ['pagination',x=>x.lineItems.has_more=true,allowed,'product'],
 ['discount',x=>x.lineItems.data[0].amount_discount=10,allowed,'product'],
 ['wrong currency',x=>x.session.currency='eur',allowed,'session'],
 ['wrong product',x=>x.lineItems.data[0].price.product='prod_Other',allowed,'product'],
 ['refund',x=>x.charge.amount_refunded=100,allowed,'settlement'],
 ['dispute',x=>x.charge.disputed=true,allowed,'settlement'],
 ['capture incomplete',x=>x.charge.captured=false,allowed,'settlement'],
 ['mismatched intent',x=>x.session.payment_intent='pi_Other',allowed,'settlement'],
 ['mismatched charge',x=>x.intent.latest_charge='ch_Other',allowed,'settlement'],
 ['inadequate total',x=>x.intent.amount_received=899,allowed,'settlement'],
 ['inject email',x=>x.session.customer_details.email='bad@example.com\r\nBCC:other@example.com',allowed,'email']
];
for(const [name,mutate,config,reason] of cases) test('deny '+name,()=>{const fresh=structuredClone(ok);mutate(fresh);assert.deepEqual(verifyPlannerPayment(fresh,config),{ok:false,reason})});
test('only expected fulfillment event types accepted',()=>{assert(approvedEvent('checkout.session.completed'));assert(approvedEvent('checkout.session.async_payment_succeeded'));assert(!approvedEvent('payment_intent.succeeded'));assert(!approvedEvent('checkout.session.async_payment_failed'));});
test('capability is unique, random, canonical and hashed',()=>{const a=createDownloadCapability(),b=createDownloadCapability();assert.notEqual(a.token,b.token);assert.equal(a.token.length,43);assert.equal(a.hash.length,64);assert(checkCapability(a.token,a.hash));assert(!checkCapability(b.token,a.hash));assert.equal(hashCapability(a.token+'='),null);assert(!checkCapability(a.token,'0'.repeat(64)));assert(!checkCapability(null,a.hash))});
