import type { Metadata } from 'next';
import { Globe, ArrowRight, Wifi, Contact, Shield, PenTool, RefreshCcw } from 'lucide-react';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import { bodyTextStyle, ctaSectionStyle, headingStyle, sectionStyle } from '@/components/marketing/contentStyles';

export const metadata: Metadata = {
  title: 'Free QR Code Generator – No Login, No Expiration',
  description: 'Create customizable QR codes for URLs, WiFi networks, and digital business cards. Completely free, no account required. Static QR codes that never expire.',
  alternates: { canonical: '/qr-generator' },
  openGraph: {
    title: 'Free QR Code Generator – No Login Required',
    description: 'Professional-grade QR codes generated in your browser. Supports URL, WiFi, and vCard formats with PNG, SVG, and PDF export.',
  },
};

const pStyle: React.CSSProperties = { color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '16px' };
const cardStyle: React.CSSProperties = { background: 'var(--card-bg)', borderRadius: '16px', padding: '32px' };

export default function QRGeneratorPage() {
  return (
    <PageShell variant="marketing">
      <main style={{ maxWidth: '900px', margin: '0 auto', padding: '64px 24px' }}>
        <article>
          <h1 style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '24px', lineHeight: 1.15, color: 'var(--text-main)' }}>
            Free QR Code Generator <span style={{ color: '#5b4dff' }}>Without Limits</span>
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: '48px', lineHeight: 1.6, maxWidth: '700px' }}>
            OneQR lets you generate professional QR codes completely free, with no sign-up, no tracking, and no expiration. Every code is static—meaning it works forever, without relying on our servers.
          </p>

          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '64px' }}>
            <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#5b4dff', color: 'white', padding: '14px 28px', borderRadius: '10px', fontWeight: 600, textDecoration: 'none', fontSize: '1rem' }}>
              Start Generating <ArrowRight size={18} />
            </Link>
            <Link href="/static-vs-dynamic-qr" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'var(--control-bg)', color: 'var(--text-main)', padding: '14px 28px', borderRadius: '10px', fontWeight: 600, textDecoration: 'none', fontSize: '1rem' }}>
              Why Static QR?
            </Link>
          </div>

          <section style={sectionStyle}>
            <h2 style={headingStyle}>What Can You Generate?</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px', marginTop: '32px' }}>
              <div style={cardStyle}>
                <Globe size={24} color="#5b4dff" style={{ marginBottom: '16px' }} />
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '8px', color: 'var(--text-main)' }}>URL QR Codes</h3>
                <p style={pStyle}>Encode any website link into a scannable QR code. Perfect for marketing materials, business cards, and product packaging.</p>
              </div>
              <div style={cardStyle}>
                <Wifi size={24} color="#5b4dff" style={{ marginBottom: '16px' }} />
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '8px', color: 'var(--text-main)' }}>WiFi QR Codes</h3>
                <p style={pStyle}>Let guests connect to your Wi-Fi instantly by scanning. No more spelling out passwords. <Link href="/qr-code-for-wifi" style={{ color: '#5b4dff', textDecoration: 'none' }}>Learn more →</Link></p>
              </div>
              <div style={cardStyle}>
                <Contact size={24} color="#5b4dff" style={{ marginBottom: '16px' }} />
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '8px', color: 'var(--text-main)' }}>vCard / Contact QR</h3>
                <p style={pStyle}>Share your professional contact details. Scanning adds your name, phone, and email directly. <Link href="/qr-code-for-business" style={{ color: '#5b4dff', textDecoration: 'none' }}>Learn more →</Link></p>
              </div>
            </div>
          </section>

          <section style={sectionStyle}>
            <h2 style={headingStyle}>Why Choose OneQR?</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px', marginTop: '32px' }}>
              {[
                { icon: <Shield size={24} color="#5b4dff" />, title: 'Privacy First', desc: 'All QR codes are generated locally in your browser. We never see, store, or track your data.' },
                { icon: <PenTool size={24} color="#5b4dff" />, title: 'Vector Output', desc: 'Download as SVG for infinite scaling. Perfect for large-format printing and signage.' },
                { icon: <RefreshCcw size={24} color="#5b4dff" />, title: 'Never Expires', desc: 'Static QR codes embed data directly. No server dependency means they work forever.' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <div style={{ background: 'rgba(91,77,255,0.1)', borderRadius: '12px', padding: '12px', flexShrink: 0 }}>
                    {item.icon}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '4px', color: 'var(--text-main)' }}>{item.title}</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9375rem' }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section style={sectionStyle}>
            <h2 style={headingStyle}>Export Formats</h2>
            <p style={bodyTextStyle}>OneQR supports three professional-grade export formats:</p>
            <ul style={{ paddingLeft: '24px', color: 'var(--text-main)', lineHeight: 1.8 }}>
              <li><strong>PNG</strong> – High-resolution raster images, ideal for sharing on social media, emails, and digital displays.</li>
              <li><strong>SVG</strong> – Infinitely scalable vector graphics for print, signage, and architectural applications.</li>
              <li><strong>PDF</strong> – Ready-to-print documents that maintain quality across all devices and printers.</li>
            </ul>
          </section>

          <section style={ctaSectionStyle}>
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
    </PageShell>
  );
}
