<p align="center"><img src="https://raw.githubusercontent.com/biswal-prem-5677/hanami-house-spa-freelance/main/assets/banner.svg" alt="Hanami House Spa" width="100%"/></p>

# Hanami House Spa

Designed and built by Prem Biswal ([github.com/biswal-prem-5677](https://github.com/biswal-prem-5677)).

Live demo: https://biswal-prem-5677.github.io/hanami-house-spa-freelance/ (demo mode: no backend, so accounts, bookings and reviews are saved in the visitor's browser and no payment is taken).

Cherry blossom day spa and med spa site with a working booking backend. Demo business: all names, prices and reviews are fictional.

## Run it
    node server.js                       # http://localhost:3000, needs Node 18+
    STRIPE_SECRET_KEY=sk_test_... BASE_URL=http://localhost:3000 node server.js

`index.html` talks to the API when `server.js` is running. Opened without the server it falls back to a demo mode that saves accounts, bookings and reviews in the visitor's browser only.

## What the backend does
Accounts (scrypt-hashed passwords, bearer sessions), bookings with server-side pricing, booking history and cancellation, notifications and discount alerts, reviews, owner list at `GET /api/owner/bookings` (header `x-admin-key`).
Pricing, offers and the treatment catalog live in `core.js`, shared by the browser and the server.

## Stripe
Set `STRIPE_SECRET_KEY` (test key first). Booking creates a Stripe Checkout Session for the deposit, guests return to `/?paid=...`, and the server verifies the payment with Stripe before confirming. For tab-closed cases add a webhook endpoint `https://YOUR-DOMAIN/api/stripe/webhook` for `checkout.session.completed` and set `STRIPE_WEBHOOK_SECRET`. Keys stay in the server environment, never in the page.

## Before going live
Add automatic WhatsApp/email sending in `notify()` (WhatsApp Cloud API, Twilio, Resend), rate limiting, HTTPS, and a database in place of `data.json`. Host on Render, Railway or Fly with a persistent disk; GitHub Pages cannot run the backend. Replace address, phone, hours and social links, and use photos you own.

## Swapping in your own photos or video
Photos live in the `IM` object near the top of the page script (keys 1 to 16, data URIs). Slots: hero portrait = 15, concierge headshot = 16, sensory journey = 5, 13, 14, final banner = 8, treatment cards cycle through the rest. Replace a value with your own image (or a file path) to change a slot. For a looping hero video, set `hero_video` in the `SPA` object to an MP4 URL (muted, 5 to 10 seconds, under 4 MB); it plays inside the arch above the photo.

## Realistic host: how to get the best result
The hero uses a real photograph of a woman in a spa (arch frame, 3D tilt, soft glare), and "Mia" the concierge uses a real headshot. The supplied photos are small, so replace them with high-resolution ones: keys `15` (hero portrait, 3:4, 1600 px wide or more) and `16` (square headshot, 800 px) in the `IM` object.
To generate one consistent AI woman for every slot, use an image model that supports a character reference (Midjourney `--cref`, Flux Kontext, Ideogram, Firefly) with a prompt like: "photorealistic half-length portrait of a woman in her early 30s, eyes softly closed, white waffle spa robe and white hair towel, natural dewy skin with visible pores and fine peach fuzz, warm rosewater light from camera left, shallow depth of field, 85mm, blush and plum palette". Add "no plastic skin, no airbrushing, no text" as negatives. Reuse the same character for the journey shots (tea in a steam suite, oil being poured onto a back, salt scrub in a lounge) and a front-facing headshot for Mia.
For motion, animate the hero still with an image-to-video tool (5 to 8 seconds, slow breathing, petals drifting) and set `hero_video` in `SPA`. For real 3D, export a `.glb` under 1.5 MB (Avaturn or Ready Player Me from a selfie, Sketchfab, or a 3D artist) and set `model` in `SPA`; the page then shows it with realistic lighting via model-viewer.

## Deploy the backend
The included Dockerfile runs on Render, Railway or Fly.io. Set `BASE_URL` to your public URL plus `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` and `ADMIN_KEY`, and mount a persistent disk at `/data` with `DATA_FILE=/data/data.json` so accounts and bookings survive restarts. Add the Stripe webhook `https://YOUR-DOMAIN/api/stripe/webhook` for the `checkout.session.completed` event.

## Tests
`tests/e2e.py` clicks through every control in a real browser (booking steps, cart, sign up and sign in, all dialogs and their close buttons, reviews, FAQ, rails, sound toggle, concierge). Run it with `pip install playwright && playwright install chromium && python3 tests/e2e.py`.
