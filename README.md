# SofaStore frontend

A responsive, showroom-first sofa catalogue built with React + Vite.

## Features
- Responsive landing page and sofa catalogue
- Category filters and live search
- Product quick-view modal
- WhatsApp enquiry links for each sofa
- Showroom address and phone call section
- No login, registration, cart, checkout or payment flow

## Run locally
1. Install Node.js (18+ recommended).
2. Open this folder in VS Code / terminal.
3. Run `npm install`
4. Run `npm run dev`
5. Open the local URL printed by Vite.

## Important: customize before publishing
Open `src/main.jsx` and update:
- `WHATSAPP_NUMBER` — country code + number, digits only. Example format: `919876543210`
- `SHOWROOM_PHONE` — your public showroom phone number
- `SHOWROOM_ADDRESS` — full showroom address

Replace the sample sofa names, prices, specifications and photos in the `products` array with your real inventory. The current products and prices are demonstration content, not verified store stock or offers.

## Build for deployment
Run `npm run build`. Vite creates the production website in `dist/`.

## Free deployment
- Push this folder to a GitHub repository.
- Import the repository into Vercel.
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

The WhatsApp number, phone number, address, product content and images are currently placeholders/sample data and must be updated before the site goes public.
