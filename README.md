# OneQR

OneQR is a privacy-first, no-login QR code generator built with Next.js.  
It lets users generate and download static QR codes for URLs, WiFi, and vCards directly in the browser.

## Features

- No account required
- Static QR codes (no expiry)
- URL, WiFi, and vCard support
- Export options: PNG, SVG, PDF
- Light/Dark theme toggle
- SEO pages, docs, privacy policy, and terms routes

## Tech Stack

- Next.js 16 (App Router, Turbopack)
- React 19
- TypeScript
- `qr-code-styling`
- `jspdf`
- `lucide-react`

## Project Structure

- `src/app` - routes, metadata, global layout/styles
- `src/components/layout` - shared header/footer/shell components
- `src/components/theme` - local theme provider/toggle
- `src/components/marketing` - shared style tokens for marketing pages
- `public` - static assets (logo/icons/images)
- `scripts` - helper scripts

## Local Development

```bash
npm install
npm run dev
```

App runs at `http://localhost:3000`.

## Quality Checks

```bash
npm run lint
npm run build
```

## Deployment

This is a standard Next.js app and can be deployed to Vercel or any Node-compatible host.

Recommended environment:

- Node.js `>=18.17.0`

Build/start commands:

```bash
npm run build
npm run start
```

## Product Notes

- QR generation is client-side for privacy.
- Current product focus is speed, simplicity, and reliability.
- Architecture is prepared for future optional dynamic QR features.
