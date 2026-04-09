import type { Metadata } from 'next';
import { QrCode, ArrowRight, Briefcase, Users, Printer, CreditCard } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'QR Code for Business – Digital Business Cards & Marketing',
  description: 'Create professional QR codes for your business. Share contact details, link to websites, and enhance marketing materials with free, no-expiration QR codes.',
  alternates: { canonical: '/qr-code-for-business' },
  openGraph: {
    title: 'QR Code for Business – Free Professional QR Codes',
    description: 'Generate business QR codes for vCards, URLs, and marketing. No subscription fees.',
  },
};

export default function BusinessQRPage() {
  return (
    <>
      <header>
        <div className="logo">
          <div className="logo-icon"><QrCode size={20} /></div>
          <span className="logo-text">OneQR</span>
        </div>
        <nav className="nav-links">
          <Link href="/">Generator</Link>
          <Link href="/docs">Documentation</Link>
        </nav>
      </header>

      <main style={{ maxWidth: '800px', margin: '0 auto', padding: '64px 24px' }}>
        <article>
          <h1 style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '24px', lineHeight: 1.15 }}>
            QR Code for <span style={{ color: '#5b4dff' }}>Business</span>
          </h1>
          <p style={{ fontSize: '1.25rem', color: '#6b7280', marginBottom: '48px', lineHeight: 1.6 }}>
            QR codes have become essential for modern businesses. From digital business cards to product packaging, they bridge the gap between physical and digital experiences — all without needing an app.
          </p>

          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#5b4dff', color: 'white', padding: '14px 28px', borderRadius: '10px', fontWeight: 600, textDecoration: 'none', fontSize: '1rem', marginBottom: '64px' }}>
            Create Business QR Code <ArrowRight size={18} />
          </Link>

          <section style={{ marginBottom: '64px' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid #e5e7eb' }}>How Businesses Use QR Codes</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px', marginTop: '24px' }}>
              {[
                { icon: <CreditCard size={24} color="#5b4dff" />, title: 'Digital Business Cards', desc: 'Replace paper cards with vCard QR codes. Scanning adds your full contact details to any phone instantly.' },
                { icon: <Printer size={24} color="#5b4dff" />, title: 'Print & Packaging', desc: 'Add QR codes to flyers, brochures, labels, and packaging to link customers directly to your website or product page.' },
                { icon: <Users size={24} color="#5b4dff" />, title: 'Events & Networking', desc: 'Share your contact QR at conferences and meetups. Recipients scan once and have your info saved permanently.' },
                { icon: <Briefcase size={24} color="#5b4dff" />, title: 'Storefronts & Signage', desc: 'Place QR codes on your shop window, restaurant menu, or reception desk for instant digital engagement.' },
              ].map((item, i) => (
                <div key={i} style={{ background: 'white', borderRadius: '16px', padding: '28px' }}>
                  <div style={{ marginBottom: '16px' }}>{item.icon}</div>
                  <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '8px' }}>{item.title}</h3>
                  <p style={{ color: '#6b7280', lineHeight: 1.6 }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section style={{ marginBottom: '64px' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid #e5e7eb' }}>Creating a Digital Business Card QR Code</h2>
            <p style={{ color: '#374151', lineHeight: 1.7, marginBottom: '16px' }}>
              The most popular business use case is the <strong>vCard QR code</strong>. This encodes your name, phone number, email, and organization into a standardized format that all modern smartphones understand.
            </p>
            <p style={{ color: '#374151', lineHeight: 1.7, marginBottom: '16px' }}>
              When someone scans your vCard QR code, their phone instantly prompts them to <strong>save your contact</strong> — no manual typing, no spelling errors, and no forgotten details.
            </p>
            <ol style={{ paddingLeft: '24px', color: '#374151', lineHeight: 2 }}>
              <li>Open <Link href="/" style={{ color: '#5b4dff', textDecoration: 'none' }}>OneQR Generator</Link> and select the <strong>Contact</strong> tab.</li>
              <li>Enter your first name, last name, organization, phone, and email.</li>
              <li>Customize the colors to match your brand identity.</li>
              <li>Optionally upload your company logo for center placement.</li>
              <li>Download as <strong>SVG</strong> for print materials or <strong>PNG</strong> for digital sharing.</li>
            </ol>
          </section>

          <section style={{ marginBottom: '64px' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid #e5e7eb' }}>Why Static QR Codes Are Better for Business</h2>
            <p style={{ color: '#374151', lineHeight: 1.7, marginBottom: '16px' }}>
              Many businesses fall into the trap of using dynamic QR code services that charge monthly fees. When they stop paying, every printed QR code on every business card, brochure, and sign stops working.
            </p>
            <p style={{ color: '#374151', lineHeight: 1.7, marginBottom: '16px' }}>
              With <Link href="/static-vs-dynamic-qr" style={{ color: '#5b4dff', textDecoration: 'none' }}>static QR codes</Link>, your data is permanently encoded. There is no server dependency, no subscription, and no risk of broken codes. This is especially important for printed materials that may circulate for years.
            </p>
            <div style={{ background: 'rgba(91,77,255,0.05)', borderLeft: '4px solid #5b4dff', padding: '16px 24px', borderRadius: '0 8px 8px 0', margin: '24px 0' }}>
              <p style={{ margin: 0, color: '#111827', lineHeight: 1.6 }}><strong>Pro Tip:</strong> Always download your business QR code as an SVG file. Vector graphics maintain perfect quality at any size — from a tiny sticker to a billboard.</p>
            </div>
          </section>

          <section style={{ marginBottom: '64px' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid #e5e7eb' }}>Frequently Asked Questions</h2>
            {[
              { q: 'Can I put my company logo in the QR code?', a: 'Yes. OneQR supports logo overlay in the center of your QR code. Upload any PNG, JPEG, or SVG logo and it will be placed automatically with proper padding to maintain scannability.' },
              { q: 'Will the QR code still work if I change my phone number?', a: 'Contact info is embedded at generation time. If your number changes, you\'ll need to generate a new QR code. This is the tradeoff for having a code that doesn\'t depend on external servers.' },
              { q: 'What format should I use for printing?', a: 'SVG is the best format for print. It\'s a vector graphic that scales to any size without pixelation. For very large prints, PDF is also a good option.' },
              { q: 'Is there a cost for commercial use?', a: 'No. OneQR is completely free for both personal and commercial use. No account, no subscription, no limits.' },
            ].map((faq, i) => (
              <details key={i} style={{ borderBottom: '1px solid #f3f4f6', padding: '16px 0' }}>
                <summary style={{ fontWeight: 600, cursor: 'pointer', fontSize: '1.0625rem' }}>{faq.q}</summary>
                <p style={{ color: '#6b7280', marginTop: '8px', lineHeight: 1.6 }}>{faq.a}</p>
              </details>
            ))}
          </section>

          <section style={{ background: '#5b4dff', color: 'white', borderRadius: '16px', padding: '48px', textAlign: 'center' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '16px' }}>Upgrade Your Business Cards</h2>
            <p style={{ opacity: 0.9, marginBottom: '24px', maxWidth: '500px', margin: '0 auto 24px' }}>
              Create a professional vCard QR code in under a minute. Free forever.
            </p>
            <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'white', color: '#5b4dff', padding: '14px 32px', borderRadius: '10px', fontWeight: 600, textDecoration: 'none' }}>
              Open Generator <ArrowRight size={18} />
            </Link>
          </section>
        </article>
      </main>

      <footer style={{ borderTop: '1px solid #e5e7eb', padding: '32px 48px', marginTop: '48px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '800px', margin: '0 auto', flexWrap: 'wrap', gap: '16px' }}>
          <strong style={{ fontSize: '0.875rem' }}>OneQR</strong>
          <div style={{ display: 'flex', gap: '24px', fontSize: '0.875rem', color: '#6b7280' }}>
            <Link href="/qr-generator" style={{ color: 'inherit', textDecoration: 'none' }}>Generator</Link>
            <Link href="/static-vs-dynamic-qr" style={{ color: 'inherit', textDecoration: 'none' }}>Static vs Dynamic</Link>
            <Link href="/qr-code-for-wifi" style={{ color: 'inherit', textDecoration: 'none' }}>WiFi QR</Link>
          </div>
          <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>&copy; 2024 OneQR</span>
        </div>
      </footer>
    </>
  );
}
