# The Curated Edit: catalog preview and direct Stripe release gates

## What this branch does

The preview adds a noindex `/shop/` catalog and a Shop link to the existing desktop and mobile menu. This branch is not a checkout integration. It has no payment endpoint, webhook, secret, download capabilities or new tracking. The three existing Stan product pages are explicitly labelled as external listings. Journal Clips Classic and Design Lab Studio Clips are labelled Coming Soon with digital concept images, no price and no order link. Do not merge or send traffic to this branch as a live shop.

Physical holder photography shows the custom example from the studio's product assets. The standard option has no logo. The Planner artwork is the existing English promotional image, not the digital product files. Both Clips images are previews of the existing studio concepts, not photos of physical production samples. No STL, paid Planner PDF, editable source, private download or preview capability is included.

## Exact catalog terms to mirror in a verified Stripe sandbox

| Internal SKU | Item subtotal in USD | Shipping | Total before applicable tax | Fulfillment |
| --- | --- | --- | --- | --- |
| signature-mic-standard | 21.00 | 4.95 | 25.95 | Standard black holder, no engraving |
| signature-mic-custom-logo | 26.99 | 4.95 | 31.94 | Includes the 5.99 logo customization |
| design-lab-planner | 9.00 | None | 9.00 | Existing bilingual digital package, not a second copy or delivery flow |

These are the published Stan offers, not active direct Stripe prices. Do not reuse another product's Price or shipping rate. Physical orders are for one compatible holder initially, fulfilled only to U.S. addresses, with electronic transmitter not included. Confirm service to Alaska, Hawaii and territories separately before making a narrower or broader delivery claim. Mirror the reviewed processing window (ships within seven days, after usable artwork for the custom option; transit additional). Decide how incomplete or inaccessible art is handled before accepting a live personalized order.

## Checkout design, not activated here

1. Use Stripe-hosted Checkout Sessions in payment mode. Create sessions on the existing Astro/Vercel server, using an allowlisted SKU and server-controlled, environment-specific Product and Price IDs. Never accept prices or Stripe destination URLs supplied by the browser. Require the intended quantity and currency; allow only the approved shipping and discount policy. Keep keys and webhook signatures in server-only Vercel sensitive environment settings. Create no live links to test.
2. For physical SKUs collect a U.S. shipping address through Stripe and use an approved fixed 495-cent shipping rate; do not bundle the shipping rate and separately charge shipping a second time. For Custom Logo require a clearly labelled text field (shareable HTTPS artwork link, at most 255 characters, PNG or SVG). Confirm Hollyland LARK M2 compatibility clearly before checkout. Collect addresses and contact details through the provider's designated fields, not a custom field. Only the fulfillment team should see the logo link; don't automatically fetch arbitrary buyer URLs or pass them to analytics, public pages or receipts.
3. Verify tax treatment for each physical and digital SKU with the merchant: active registrations, classification, shipping treatment, price display and exact tax-exclusive totals. Never assume active tax settings mean all locations are covered or that a zero tax line is universally correct. Verify a Florida address and plausible non-Florida cases in sandbox, disabled/unsupported cases, and no accidental changes to existing products.
4. Reuse the existing direct Planner delivery design in draft [#162](https://github.com/ofelipebsouza/paulaambrosio-template/pull/162). Adapt its single paid-entitlement flow to recognize the approved Shop Checkout Session channel instead of adding a second workflow. Validate provider objects and the exact approved Price/Product IDs and amounts. Paid files stay private. The buyer retrieves both language editions through the private fulfillment service. No bearer capability or source file in a public URL, success page, committed assets, logs or analytics.
5. Receive signed Stripe events in a dedicated server endpoint, using exact raw-body verification and environment checks. Check the fresh Session and line items server-side, confirm settled paid status and separate physical fulfillment from the Planner entitlement. Handle both `checkout.session.completed` and `checkout.session.async_payment_succeeded` without duplicating an order; do not fulfill an unpaid or async-failed Session. Use an atomic, durable order store and an outbox to survive retries and duplicates. No process-memory fallback, success-page fulfillment or unrelated checkout handling.
6. For physical orders, record verified shipping details and customization status in a restricted order queue. Keep receipt, internal order and shipping tracking distinct. Verify customer receipts, order support, refund and cancellation handling, and shipment confirmation with tracking where available. Set minimal access, retention and appropriate handling of buyer information. Configure branding and support contact only in the authorized merchant account.
7. Test in a separate Stripe sandbox, with sandbox keys and assets. Run each SKU through mobile and desktop Checkout, including correct totals, domestic address validation, outside-US rejection, missing and unusable logo art, return and cancellation, delayed payments, failed and duplicate webhooks, wrong account/price/session, refunds, operations recovery, and an actual paid Sandbox Planner entitlement and retrieval of both private packages. Test receipts and physical order handoff. Do not make a live purchase as a test.

## Blockers before live / direct checkout

- Confirm an isolated Stripe sandbox and authorized test keys, preview access, and fulfillment personnel. The connected account is live only; do not test charges there.
- Verify the merchant's exact approved Products/Prices, shipping scope, tax classifications and customer-facing terms. Provision only after the owner approves. No new Stripe objects were created by this preview branch.
- Verify Vercel server secrets, private storage, durable queue, receipt/transaction email and order support. The Planner retains #162's private delivery blockers, not a fallback to public URLs or an unverified handoff.
- Approve preview and test evidence before switching the page to a Stripe-hosted direct checkout. Keep live provider checkout links absent until approval. Decide whether to index the store then and update this page's noindex and sitemap exclusion together. Traffic campaigns are not in scope.
- The two Clip collections require printed prototypes and fit/durability checks, approved final artwork and terms, and separate product setup. No price or purchase in this preview.

## References

- [Stripe Checkout Sessions](https://docs.stripe.com/api/checkout/sessions/create)
- [Shipping addresses and rates](https://docs.stripe.com/payments/collect-addresses)
- [Checkout custom fields](https://docs.stripe.com/payments/checkout/custom-components)
- [Fulfill orders](https://docs.stripe.com/checkout/fulfillment)
- [Stripe Tax setup](https://docs.stripe.com/tax/set-up)
- [Stripe sandboxes](https://docs.stripe.com/sandboxes)
