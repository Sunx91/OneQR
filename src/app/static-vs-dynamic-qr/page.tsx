import type { Metadata } from 'next';
import { QrCode, ArrowRight, Check, X } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Static vs Dynamic QR Codes – What\'s the Difference?',
  description: 'Understand the key differences between static and dynamic QR codes. Learn why static QR codes never expire, cost nothing, and protect your privacy.',
  alternates: { canonical: '/static-vs-dynamic-qr' },
  openGraph: {
    title: 'Static vs Dynamic QR Codes – Complete Guide',
    description: 'Learn why static QR codes are safer, free, and permanent compared to dynamic QR services.',
  },
};

export default function StaticVsDynamicPage() {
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
            Static vs Dynamic <span style={{ color: '#5b4dff' }}>QR Codes</span>
          </h1>
          <p style={{ fontSize: '1.25rem', color: '#6b7280', marginBottom: '48px', lineHeight: 1.6 }}>
            Not all QR codes are created equal. Understanding the difference between static and dynamic QR codes can save you money, protect your privacy, and ensure your codes work forever.
          </p>

          <section style={{ marginBottom: '64px' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid #e5e7eb' }}>What is a Static QR Code?</h2>
            <p style={{ color: '#374151', lineHeight: 1.7, marginBottom: '16px' }}>
              A <strong>static QR code</strong> encodes data directly into the dot pattern itself. The URL, WiFi credentials, or contact information is literally embedded into the black-and-white matrix. When someone scans the code, their phone reads the data from the pattern — no internet connection to a third-party server is needed.
            </p>
            <p style={{ color: '#374151', lineHeight: 1.7 }}>
              This means static codes <strong>never expire</strong>, require <strong>no subscription</strong>, and have <strong>no scan limits</strong>. The QR code you print today will work identically in 50 years.
            </p>
          </section>

          <section style={{ marginBottom: '64px' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid #e5e7eb' }}>What is a Dynamic QR Code?</h2>
            <p style={{ color: '#374151', lineHeight: 1.7, marginBottom: '16px' }}>
              A <strong>dynamic QR code</strong> doesn&apos;t actually store your URL or data. Instead, it stores a short redirect link (like <code style={{ background: '#f3f4f6', padding: '2px 6px', borderRadius: '4px' }}>qr-service.com/abc123</code>) that points to the provider&apos;s server. The server then redirects to your actual destination.
            </p>
            <p style={{ color: '#374151', lineHeight: 1.7 }}>
              This lets you change the destination later, and also lets the provider track every scan. However, it comes with serious downsides: if you stop paying or the company shuts down, <strong>your QR code breaks permanently</strong>.
            </p>
          </section>

          <section style={{ marginBottom: '64px' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '24px', paddingBottom: '16px', borderBottom: '1px solid #e5e7eb' }}>Comparison</h2>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9375rem' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #e5e7eb' }}>
                    <th style={{ padding: '16px', textAlign: 'left', fontWeight: 600 }}>Feature</th>
                    <th style={{ padding: '16px', textAlign: 'center', fontWeight: 600, color: '#5b4dff' }}>Static QR</th>
                    <th style={{ padding: '16px', textAlign: 'center', fontWeight: 600 }}>Dynamic QR</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Cost', 'Free forever', 'Paid subscription'],
                    ['Expires?', 'Never', 'When subscription ends'],
                    ['Privacy', 'No tracking', 'Every scan tracked'],
                    ['Works offline?', 'Yes', 'No (needs server)'],
                    ['Editable after print?', 'No', 'Yes'],
                    ['Scan analytics', 'No', 'Yes'],
                    ['Dependency', 'None', 'Server must stay online'],
                  ].map(([feature, staticVal, dynamicVal], i) => (
                    <tr key={i} style={{ borderBottom: '1px solid #f3f4f6' }}>
                      <td style={{ padding: '14px 16px', fontWeight: 500 }}>{feature}</td>
                      <td style={{ padding: '14px 16px', textAlign: 'center' }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                          {!staticVal?.includes('No') || staticVal === 'No tracking' ? <Check size={16} color="#22c55e" /> : <X size={16} color="#ef4444" />}
                          {staticVal}
                        </span>
                      </td>
                      <td style={{ padding: '14px 16px', textAlign: 'center', color: '#6b7280' }}>
                        {dynamicVal}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section style={{ marginBottom: '64px' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid #e5e7eb' }}>When Should You Use Static QR Codes?</h2>
            <p style={{ color: '#374151', lineHeight: 1.7, marginBottom: '16px' }}>Static codes are the right choice when:</p>
            <ul style={{ paddingLeft: '24px', color: '#374151', lineHeight: 1.8, marginBottom: '16px' }}>
              <li>You want a <strong>permanent</strong> code for print materials (flyers, posters, packaging)</li>
              <li>You don&apos;t need to change the destination after printing</li>
              <li>You care about <strong>privacy</strong> and don&apos;t want scan tracking</li>
              <li>You want a <strong>free solution</strong> with no ongoing cost</li>
              <li>You need codes that work <strong>reliably without internet dependency</strong></li>
            </ul>
            <p style={{ color: '#374151', lineHeight: 1.7 }}>
              For WiFi sharing, contact cards, and permanent links, static QR codes are the clear winner. <Link href="/" style={{ color: '#5b4dff', textDecoration: 'none', fontWeight: 600 }}>Generate your free static QR code now →</Link>
            </p>
          </section>

          <section style={{ background: '#5b4dff', color: 'white', borderRadius: '16px', padding: '48px', textAlign: 'center' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '16px' }}>Choose Static. Choose Freedom.</h2>
            <p style={{ opacity: 0.9, marginBottom: '24px', maxWidth: '500px', margin: '0 auto 24px' }}>
              Generate high-fidelity static QR codes for free. No sign-up, no tracking, no expiration.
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
            <Link href="/qr-code-for-wifi" style={{ color: 'inherit', textDecoration: 'none' }}>WiFi QR</Link>
            <Link href="/qr-code-for-business" style={{ color: 'inherit', textDecoration: 'none' }}>Business QR</Link>
          </div>
          <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>&copy; 2024 OneQR</span>
        </div>
      </footer>
    </>
  );
}
