# OneQR

**Create precise, private, and permanent QR codes in your browser.**

OneQR is a no-login QR code generator available at [oneqr.space](https://oneqr.space). It supports URLs, WiFi networks, and digital contact cards, with customization and export tools for everyday and print use.

## Highlights

- **Privacy-first generation** - QR content is encoded locally in the browser.
- **No account required** - Start generating immediately with no sign-up flow.
- **Static QR codes** - The encoded data is contained in the code rather than a redirect service.
- **Flexible customization** - Choose foreground and background colors, dot patterns, and an optional brand mark.
- **Multiple QR types** - Generate codes for links, WiFi credentials, and vCards.
- **Print-ready exports** - Download as PNG, SVG, or PDF and share or copy the result.
- **Light and dark themes** - Theme preference is saved locally.
- **Responsive interface** - Designed for desktop and mobile browsers.

## Live product

- **Website:** [oneqr.space](https://oneqr.space)
- **Generator:** [oneqr.space](https://oneqr.space)
- **Documentation:** [oneqr.space/docs](https://oneqr.space/docs)

## Supported QR codes

| Type | Use case |
| --- | --- |
| URL | Share websites, profiles, menus, products, or campaign links |
| WiFi | Let guests connect with an SSID, password, and encryption type |
| vCard | Share a name, organization, phone number, and email address |

Static QR codes do not use OneQR as a redirect or scan-tracking layer. They continue working without OneQR being involved after creation, subject to the underlying URL or WiFi credentials remaining valid.

## Technology

- [Next.js 16](https://nextjs.org/) with the App Router
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [qr-code-styling](https://github.com/kozakdenys/qr-code-styling) for browser-side QR rendering
- [jsPDF](https://github.com/parallax/jsPDF) for PDF support
- [Lucide](https://lucide.dev/) for interface icons

## Project structure

```text
src/
├── app/
│   ├── page.tsx                 # Main generator
│   ├── qr-generator/            # Generator landing page
│   ├── qr-code-for-wifi/        # WiFi QR use-case page
│   ├── qr-code-for-business/    # Business QR use-case page
│   ├── vcard/                   # Dedicated vCard generator
│   ├── static-vs-dynamic-qr/    # Static and dynamic QR comparison
│   ├── docs/                    # In-app documentation
│   ├── (legal)/                 # Privacy and terms pages
│   ├── layout.tsx               # Global metadata and app shell
│   ├── sitemap.ts               # Search engine sitemap
│   └── robots.ts                # Robots configuration
├── components/
│   ├── layout/                  # Header, footer, and page shells
│   ├── marketing/               # Reusable marketing styles
│   └── theme/                   # Theme provider and toggle
public/
└── logo.png                     # OneQR brand asset

scripts/                         # Repository maintenance helpers
```

## Getting started

### Requirements

- Node.js 18.17 or newer
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Quality checks

```bash
npm run lint
npm run build
```

### Production

```bash
npm run build
npm run start
```

## Deployment

OneQR is a standard Next.js application and can be deployed on any platform that supports Node.js or Next.js. Set the production host to `https://oneqr.space`, as that domain is used for canonical URLs and SEO metadata.

No environment variables are required for the default local setup.

## Privacy and data handling

OneQR is designed to keep QR payload generation in the browser. URLs, WiFi credentials, contact details, logos, and customization choices are not sent to an application API or stored by the OneQR generator.

The only explicit browser persistence in the core interface is the selected light or dark theme preference. See [oneqr.space/privacy-policy](https://oneqr.space/privacy-policy) for the product privacy policy.

## Contributing

1. Create a focused branch.
2. Keep changes consistent with the existing Next.js App Router structure.
3. Run `npm run lint` and `npm run build` before opening a pull request.
4. Describe the user-facing behavior and include screenshots for visual changes.

## License

The package metadata declares the OneQR project as MIT licensed.
