import type { Metadata } from 'next';
import { QrCode, Wifi, ArrowRight, Shield, Zap, Smartphone } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'QR Code for WiFi – Share Your Network Instantly',
  description: 'Create a WiFi QR code so guests can connect instantly by scanning. No typing passwords. Free, private, and works with all devices.',
  alternates: { canonical: '/qr-code-for-wifi' },
  openGraph: {
    title: 'QR Code for WiFi – Instant Network Sharing',
    description: 'Generate free WiFi QR codes. Guests scan and connect — no password typing needed.',
  },
};

export default function WiFiQRPage() {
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
            QR Code for <span style={{ color: '#5b4dff' }}>WiFi</span>
          </h1>
          <p style={{ fontSize: '1.25rem', color: '#6b7280', marginBottom: '48px', lineHeight: 1.6 }}>
            Stop spelling out your WiFi password to every guest. Create a QR code that connects phones and devices instantly when scanned — works with iPhones, Android, and tablets.
          </p>

          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#5b4dff', color: 'white', padding: '14px 28px', borderRadius: '10px', fontWeight: 600, textDecoration: 'none', fontSize: '1rem', marginBottom: '64px' }}>
            Create WiFi QR Code <ArrowRight size={18} />
          </Link>

          <section style={{ marginBottom: '64px' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid #e5e7eb' }}>How Does a WiFi QR Code Work?</h2>
            <p style={{ color: '#374151', lineHeight: 1.7, marginBottom: '16px' }}>
              A WiFi QR code encodes your network name (SSID), password, and encryption type into a standardized format. When a smartphone camera scans this QR code, the device automatically reads the WiFi credentials and offers a one-tap connection — no manual typing required.
            </p>
            <p style={{ color: '#374151', lineHeight: 1.7, marginBottom: '16px' }}>
              The encoded format follows an industry standard:
            </p>
            <div style={{ background: '#111827', color: '#f3f4f6', padding: '24px', borderRadius: '12px', fontFamily: 'monospace', fontSize: '0.875rem', marginBottom: '16px' }}>
              WIFI:T:WPA;S:YourNetworkName;P:YourPassword;H:false;;
            </div>
            <p style={{ color: '#374151', lineHeight: 1.7 }}>
              OneQR generates this string automatically — you just fill in the fields and download. The QR code is <Link href="/static-vs-dynamic-qr" style={{ color: '#5b4dff', textDecoration: 'none' }}>static</Link>, meaning it never expires or needs an internet connection to work.
            </p>
          </section>

          <section style={{ marginBottom: '64px' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid #e5e7eb' }}>Where to Use WiFi QR Codes</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px', marginTop: '24px' }}>
              {[
                { icon: <Smartphone size={24} color="#5b4dff" />, title: 'Homes & Apartments', desc: 'Frame it near your router so guests can connect without asking.' },
                { icon: <Zap size={24} color="#5b4dff" />, title: 'Cafés & Restaurants', desc: 'Print on table tents or menus. Customers connect instantly.' },
                { icon: <Shield size={24} color="#5b4dff" />, title: 'Offices & Co-Working', desc: 'Stick on walls or desks. New team members onboard in seconds.' },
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
            <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid #e5e7eb' }}>Step-by-Step Guide</h2>
            <ol style={{ paddingLeft: '24px', color: '#374151', lineHeight: 2 }}>
              <li><strong>Open the Generator</strong> — Go to the <Link href="/" style={{ color: '#5b4dff', textDecoration: 'none' }}>OneQR homepage</Link> and click the <strong>WiFi</strong> tab.</li>
              <li><strong>Enter Your Network Name</strong> — Type your SSID exactly as it appears on your devices.</li>
              <li><strong>Enter Your Password</strong> — This is stored only in the QR code, never on our servers.</li>
              <li><strong>Choose Encryption</strong> — Select WPA/WPA2 (most common), WEP, or Open.</li>
              <li><strong>Download</strong> — Export as PNG for screens, or SVG for high-quality printing.</li>
            </ol>
          </section>

          <section style={{ marginBottom: '64px' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid #e5e7eb' }}>Frequently Asked Questions</h2>
            {[
              { q: 'Is it safe to put my WiFi password in a QR code?', a: 'Yes. OneQR generates everything locally in your browser — your password is never sent to any server. The QR code simply stores the same credentials your devices already know.' },
              { q: 'Does the WiFi QR code expire?', a: 'No. Static QR codes never expire. The code will work as long as your WiFi password stays the same.' },
              { q: 'What happens if I change my WiFi password?', a: 'You\'ll need to generate a new QR code with the updated password. The old one will no longer connect.' },
              { q: 'Does it work with iPhone and Android?', a: 'Yes. Both iOS (11+) and Android (10+) support WiFi QR code scanning natively through the camera app.' },
            ].map((faq, i) => (
              <details key={i} style={{ borderBottom: '1px solid #f3f4f6', padding: '16px 0' }}>
                <summary style={{ fontWeight: 600, cursor: 'pointer', fontSize: '1.0625rem' }}>{faq.q}</summary>
                <p style={{ color: '#6b7280', marginTop: '8px', lineHeight: 1.6 }}>{faq.a}</p>
              </details>
            ))}
          </section>

          <section style={{ background: '#5b4dff', color: 'white', borderRadius: '16px', padding: '48px', textAlign: 'center' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '16px' }}>Create Your WiFi QR Code Now</h2>
            <p style={{ opacity: 0.9, marginBottom: '24px', maxWidth: '500px', margin: '0 auto 24px' }}>
              Free, private, and takes less than 30 seconds.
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
            <Link href="/qr-code-for-business" style={{ color: 'inherit', textDecoration: 'none' }}>Business QR</Link>
          </div>
          <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>&copy; 2024 OneQR</span>
        </div>
      </footer>
    </>
  );
}
