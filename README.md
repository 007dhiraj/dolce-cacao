# Dolce Cacao

Premium chocolate storefront for **Dolce Cacao**, by Palak Chhabhaiya.

## Stack
- Next.js 15 / React 19
- Three.js for interactive 3D chocolate artwork
- Supabase Auth and Postgres with row-level security
- Razorpay checkout planned (not enabled for live payments yet)
- Resend owner notifications planned (email provider configuration required)

## Run locally
1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and configure the Supabase public URL and publishable key.
4. Run `npm run dev`.

## Current features
- Responsive animated storefront with Three.js chocolate hero and scroll reveal effects.
- Product collection, persistent shopping cart, quantity controls and order enquiry.
- Customer sign-up and email/password login.
- Forgot-password email flow and password update after recovery.
- Google OAuth sign-in UI (requires Google OAuth credentials/provider to be enabled in Supabase).
- Customer profile, own order history and up to three saved delivery addresses.
- Customer-owned records protected by Supabase row-level security.
- Enquiry endpoint uses the public Supabase key and the existing RLS-protected anonymous insert policy; no service-role key is exposed.

## Still required before taking live orders
- Configure and verify Google OAuth credentials and Supabase redirect allow-list.
- Implement secure Razorpay order creation, payment signature verification and checkout.
- Finish owner/admin dashboard and owner order notifications.
- Test email confirmation, password recovery, address CRUD, customer data isolation and full checkout end-to-end.

Never commit Supabase service-role keys, Razorpay secrets or email provider API keys. Never accept live payments until payment verification and order handling have been tested.
