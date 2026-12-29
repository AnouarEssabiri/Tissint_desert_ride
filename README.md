# Tissint Desert Ride

Production-ready landing page for Tissint Desert Ride, built with the Next.js App Router, TypeScript, Tailwind CSS, and Lucide icons. The original `index.html` is retained as the migration source.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Configuration

Copy `.env.example` to `.env.local` and set:

- `NEXT_PUBLIC_WHATSAPP_NUMBER`: international WhatsApp number using digits only. Defaults to the public number already present in the original page.
- `NEXT_PUBLIC_SITE_URL`: optional canonical site origin, for example the deployed website URL. When omitted, sitemap and robots URLs use the incoming request origin.

Booking requests are prepared in WhatsApp; the visitor sends them there, and a booking is only confirmed after the team replies. No booking data is stored by this site.

## Project structure

- `src/app`: App Router page, shared metadata, and sitemap/robots routes.
- `src/components`: interactive landing-page UI.
- `src/config`: business and environment configuration.
- `src/data`: original localized copy and centralized section/package content.
- `src/lib`: pricing, validation, and WhatsApp message generation.
- `src/types`: reusable TypeScript types.
- `public/images`: local WebP assets extracted from the original page.

## Checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```
