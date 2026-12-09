# ShopMart Phase 1 – Frontend

## Included
- Responsive storefront homepage
- 20 sample products in `products.json`
- Category filters, search and sorting
- Browser-based demo cart (localStorage)
- About, Contact, Shipping, Returns, Privacy and Terms placeholder pages

## Run locally
From this folder run:
```bash
python3 -m http.server 8000
```
Then open http://localhost:8000

Do not open index.html directly with file:// because products.json is loaded using fetch().

## Phase 1 limitations
- No backend or database yet
- Cart is stored only in this browser
- Checkout is intentionally a placeholder
- No payment is collected
- Sample product data and policy placeholders are not ready for live advertising

## Next phases
Phase 2: Node.js + Express API and PostgreSQL/Supabase.
Phase 3: Customer authentication and saved addresses.
Phase 4: Razorpay Test Mode and COD workflow. Never expose Razorpay secret keys in frontend code.
Phase 5: Admin product, inventory and order management.
Phase 6: Deployment, domain, HTTPS and production hardening.
Phase 7: Merchant Center feed, shipping configuration and Google Ads conversion tracking.
