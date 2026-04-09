import type { Metadata } from 'next';
import { QrCode, Globe, Mail, ArrowRight, Wifi, Contact, Shield, PenTool, RefreshCcw } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Free QR Code Generator – No Login, No Expiration',
  description: 'Create customizable QR codes for URLs, WiFi networks, and digital business cards. Completely free, no account required. Static QR codes that never expire.',
  alternates: { canonical: '/qr-generator' },
  openGraph: {
    title: 'Free QR Code Generator – No Login Required',
    description: 'Professional-grade QR codes generated in your browser. Supports URL, WiFi, and vCard formats with PNG, SVG, and PDF export.',
  },
};

export default function QRGeneratorPage() {
  return (
    <>
      <header>
        <div className="logo">
          <div className="logo-icon">
            <QrCode size={20} />
          </div>
          <span className="logo-text">OneQR</span>
        </div>
        <nav className="nav-links">
          <Link href="/">Generator</Link>
          <Link href="/docs">Documentation</Link>
        </nav>
      </header>

      <main style={{ maxWidth: '900px', margin: '0 auto', padding: '64px 24px' }}>
        <article>
          <h1 style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '24px', lineHeight: 1.15 }}>
            Free QR Code Generator <span style={{ color: '#5b4dff' }}>Without Limits</span>
          </h1>
          <p style={{ fontSize: '1.25rem', color: '#6b7280', marginBottom: '48px', lineHeight: 1.6, maxWidth: '700px' }}>
            OneQR lets you generate professional QR codes completely free, with no sign-up, no tracking, and no expiration. Every code is static—meaning it works forever, without relying on our servers.
          </p>

          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '64px' }}>
            <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#5b4dff', color: 'white', padding: '14px 28px', borderRadius: '10px', fontWeight: 600, textDecoration: 'none', fontSize: '1rem' }}>
              Start Generating <ArrowRight size={18} />
            </Link>
            <Link href="/static-vs-dynamic-qr" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#f3f4f6', color: '#111827', padding: '14px 28px', borderRadius: '10px', fontWeight: 600, textDecoration: 'none', fontSize: '1rem' }}>
              Why Static QR?
            </Link>
          </div>

          <section style={{ marginBottom: '64px' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid #e5e7eb' }}>What Can You Generate?</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px', marginTop: '32px' }}>
              <div style={{ background: 'white', borderRadius: '16px', padding: '32px' }}>
                <Globe size={24} color="#5b4dff" style={{ marginBottom: '16px' }} />
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '8px' }}>URL QR Codes</h3>
                <p style={{ color: '#6b7280', lineHeight: 1.6 }}>Encode any website link into a scannable QR code. Perfect for marketing materials, business cards, and product packaging.</p>
              </div>
              <div style={{ background: 'white', borderRadius: '16px', padding: '32px' }}>
                <Wifi size={24} color="#5b4dff" style={{ marginBottom: '16px' }} />
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '8px' }}>WiFi QR Codes</h3>
                <p style={{ color: '#6b7280', lineHeight: 1.6 }}>Let guests connect to your Wi-Fi instantly by scanning. No more spelling out passwords. <Link href="/qr-code-for-wifi" style={{ color: '#5b4dff', textDecoration: 'none' }}>Learn more →</Link></p>
              </div>
              <div style={{ background: 'white', borderRadius: '16px', padding: '32px' }}>
                <Contact size={24} color="#5b4dff" style={{ marginBottom: '16px' }} />
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '8px' }}>vCard / Contact QR</h3>
                <p style={{ color: '#6b7280', lineHeight: 1.6 }}>Share your professional contact details. Scanning adds your name, phone, and email directly. <Link href="/qr-code-for-business" style={{ color: '#5b4dff', textDecoration: 'none' }}>Learn more →</Link></p>
              </div>
            </div>
          </section>

          <section style={{ marginBottom: '64px' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid #e5e7eb' }}>Why Choose OneQR?</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px', marginTop: '32px' }}>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <div style={{ background: 'rgba(91,77,255,0.1)', borderRadius: '12px', padding: '12px', flexShrink: 0 }}>
                  <Shield size={24} color="#5b4dff" />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '4px' }}>Privacy First</h3>
                  <p style={{ color: '#6b7280', fontSize: '0.9375rem' }}>All QR codes are generated locally in your browser. We never see, store, or track your data.</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <div style={{ background: 'rgba(91,77,255,0.1)', borderRadius: '12px', padding: '12px', flexShrink: 0 }}>
                  <PenTool size={24} color="#5b4dff" />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '4px' }}>Vector Output</h3>
                  <p style={{ color: '#6b7280', fontSize: '0.9375rem' }}>Download as SVG for infinite scaling. Perfect for large-format printing and signage.</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <div style={{ background: 'rgba(91,77,255,0.1)', borderRadius: '12px', padding: '12px', flexShrink: 0 }}>
                  <RefreshCcw size={24} color="#5b4dff" />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '4px' }}>Never Expires</h3>
                  <p style={{ color: '#6b7280', fontSize: '0.9375rem' }}>Static QR codes embed data directly. No server dependency means they work forever. <Link href="/static-vs-dynamic-qr" style={{ color: '#5b4dff', textDecoration: 'none' }}>Compare →</Link></p>
                </div>
              </div>
            </div>
          </section>

          <section style={{ marginBottom: '64px' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid #e5e7eb' }}>Export Formats</h2>
            <p style={{ color: '#374151', lineHeight: 1.7, marginBottom: '16px' }}>
              OneQR supports three professional-grade export formats:
            </p>
            <ul style={{ paddingLeft: '24px', color: '#374151', lineHeight: 1.8 }}>
              <li><strong>PNG</strong> – High-resolution raster images, ideal for sharing on social media, emails, and digital displays.</li>
              <li><strong>SVG</strong> – Infinitely scalable vector graphics for print, signage, and architectural applications.</li>
              <li><strong>PDF</strong> – Ready-to-print documents that maintain quality across all devices and printers.</li>
            </ul>
          </section>

          <section style={{ background: '#5b4dff', color: 'white', borderRadius: '16px', padding: '48px', textAlign: 'center' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '16px' }}>Ready to Generate?</h2>
            <p style={{ opacity: 0.9, marginBottom: '24px', maxWidth: '500px', margin: '0 auto 24px' }}>
              Open the generator and create your first QR code in seconds. No sign-up needed.
            </p>
            <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'white', color: '#5b4dff', padding: '14px 32px', borderRadius: '10px', fontWeight: 600, textDecoration: 'none' }}>
              Open Generator <ArrowRight size={18} />
            </Link>
          </section>
        </article>
      </main>

      <footer style={{ borderTop: '1px solid #e5e7eb', padding: '32px 48px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '900px', margin: '0 auto', flexWrap: 'wrap', gap: '16px' }}>
          <strong style={{ fontSize: '0.875rem' }}>OneQR</strong>
          <div style={{ display: 'flex', gap: '24px', fontSize: '0.875rem', color: '#6b7280' }}>
            <Link href="/qr-generator" style={{ color: 'inherit', textDecoration: 'none' }}>Generator</Link>
            <Link href="/static-vs-dynamic-qr" style={{ color: 'inherit', textDecoration: 'none' }}>Static vs Dynamic</Link>
            <Link href="/qr-code-for-wifi" style={{ color: 'inherit', textDecoration: 'none' }}>WiFi QR</Link>
            <Link href="/qr-code-for-business" style={{ color: 'inherit', textDecoration: 'none' }}>Business QR</Link>
          </div>
          <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>&copy; 2024 OneQR</span>
        </div>
      </footer>
    </>
  );
}
