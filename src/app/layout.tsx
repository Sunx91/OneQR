import type { Metadata, Viewport } from 'next';
import './globals.css';
import { SeasonalSnowfall } from '@/components/SeasonalSnowfall';
import { ThemeProvider } from '@/components/theme/ThemeProvider';

const SITE_URL = 'https://oneqr.space';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'OneQR | Free QR Code Generator – No Login, Never Expires',
    template: '%s | OneQR',
  },
  description: 'Generate free, high-fidelity QR codes instantly. No sign-up, no tracking, and static codes that never expire. Supports URL, WiFi, vCard, PNG, SVG, and PDF export.',
  keywords: [
    'free qr code generator',
    'qr code generator no login',
    'static qr code generator',
    'qr code never expires',
    'wifi qr code generator',
    'vcard qr code',
    'svg qr code',
    'qr code for business',
    'no signup qr code',
    'privacy qr code generator',
  ],
  authors: [{ name: 'OneQR' }],
  creator: 'OneQR',
  publisher: 'OneQR',
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'OneQR | Free QR Code Generator – No Login, Never Expires',
    description: 'Create professional QR codes for URLs, WiFi, and contacts. No account required. Static codes that work forever.',
    url: SITE_URL,
    siteName: 'OneQR',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'OneQR – Free QR Code Generator',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OneQR | Free QR Code Generator',
    description: 'Generate static QR codes instantly. No login, no tracking, never expires.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: '#5b4dff',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'OneQR',
    url: SITE_URL,
    description: 'Free QR code generator. No login, no tracking, codes never expire.',
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'All',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/logo.png" type="image/png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                if (typeof window === 'undefined') return;
                var fallback = function(query) {
                  return {
                    matches: false,
                    media: query || '',
                    onchange: null,
                    addListener: function() {},
                    removeListener: function() {},
                    addEventListener: function() {},
                    removeEventListener: function() {},
                    dispatchEvent: function() { return false; }
                  };
                };

                var originalMatchMedia = typeof window.matchMedia === 'function'
                  ? window.matchMedia.bind(window)
                  : null;

                window.matchMedia = function(query) {
                  var result = originalMatchMedia ? originalMatchMedia(query) : null;
                  if (!result) return fallback(query);
                  if (!result.addListener && result.addEventListener) {
                    result.addListener = function(listener) { result.addEventListener('change', listener); };
                    result.removeListener = function(listener) { result.removeEventListener('change', listener); };
                  }
                  return result;
                };

                if (window.MediaQueryList && window.MediaQueryList.prototype) {
                  var proto = window.MediaQueryList.prototype;
                  if (!proto.addListener && proto.addEventListener) {
                    proto.addListener = function(listener) { this.addEventListener('change', listener); };
                    proto.removeListener = function(listener) { this.removeEventListener('change', listener); };
                  }
                }
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <ThemeProvider>
          {children}
          <SeasonalSnowfall />
        </ThemeProvider>
      </body>
    </html>
  );
}
