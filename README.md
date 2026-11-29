# Dolce Cacao

Premium chocolate storefront for **Dolce Cacao**, by Palak Chhabhaiya.

## Stack
- Next.js 15 / React 19
- Three.js for the interactive WebGL chocolate hero
- Supabase for enquiry persistence and planned customer data
- Razorpay for planned online payments
- Resend for planned order and enquiry email notifications

## Run locally
1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and configure server-side credentials.
4. Run `npm run dev`.

## Current storefront
The deployed storefront includes a responsive chocolate collection, interactive Three.js 3D chocolate hero, pointer-responsive motion, scroll-triggered reveal transitions, product cards, cart interaction and a server-side enquiry endpoint.

Customer sign-in, saved addresses, order history and tracking, owner dashboard, coupon management, verified Razorpay checkout and owner email delivery remain pending implementation and end-to-end testing. Do not accept live payments until those flows and production credentials have been verified.

Never commit Supabase service-role keys, Razorpay secrets or email provider API keys. Add them only as server-side deployment environment variables.
