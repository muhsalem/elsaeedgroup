# Architecture rules
- Keep AI providers, prompts, credentials and gateway state handling in server-only modules; browser pages use an authenticated streaming HTTP route so long calls can progress and be stopped.
- Keep shopping-list validation and schemas in a client-safe module; validate requests and AI output independently to prevent invalid quantities entering editable lists.
- Wholesale requests use a shared validation schema and a public insert-only server function; serialize requested items into existing request details so the admin inbox retains all quantities without changing historical records.
- The Baqala storefront reuses the connected Shopify catalog and cart; delivery and payment remain in the API-generated Shopify checkout to avoid duplicate or simulated orders.