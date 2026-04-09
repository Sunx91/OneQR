import type { Metadata } from 'next';
import { ArrowRight, Check, X } from 'lucide-react';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import { bodyTextStyle, ctaSectionStyle, headingStyle, sectionStyle } from '@/components/marketing/contentStyles';

export const metadata: Metadata = {
  title: "Static vs Dynamic QR Codes – What's the Difference?",
  description: 'Understand the key differences between static and dynamic QR codes. Learn why static QR codes never expire, cost nothing, and protect your privacy.',
  alternates: { canonical: '/static-vs-dynamic-qr' },
  openGraph: {
    title: 'Static vs Dynamic QR Codes – Complete Guide',
    description: 'Learn why static QR codes are safer, free, and permanent compared to dynamic QR services.',
  },
};

export default function StaticVsDynamicPage() {
  return (
    <PageShell variant="marketing">
      <main style={{ maxWidth: '800px', margin: '0 auto', padding: '64px 24px' }}>
        <article>
          <h1 style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '24px', lineHeight: 1.15, color: 'var(--text-main)' }}>
            Static vs Dynamic <span style={{ color: '#5b4dff' }}>QR Codes</span>
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: '48px', lineHeight: 1.6 }}>
            Not all QR codes are created equal. Understanding the difference between static and dynamic QR codes can save you money, protect your privacy, and ensure your codes work forever.
          </p>

          <section style={sectionStyle}>
            <h2 style={headingStyle}>What is a Static QR Code?</h2>
            <p style={bodyTextStyle}>
              A <strong>static QR code</strong> encodes data directly into the dot pattern itself. The URL, WiFi credentials, or contact information is literally embedded into the black-and-white matrix. When someone scans the code, their phone reads the data from the pattern — no internet connection to a third-party server is needed.
            </p>
            <p style={bodyTextStyle}>
              This means static codes <strong>never expire</strong>, require <strong>no subscription</strong>, and have <strong>no scan limits</strong>. The QR code you print today will work identically in 50 years.
            </p>
          </section>

          <section style={sectionStyle}>
            <h2 style={headingStyle}>What is a Dynamic QR Code?</h2>
            <p style={bodyTextStyle}>
              A <strong>dynamic QR code</strong> doesn&apos;t actually store your URL or data. Instead, it stores a short redirect link (like <code style={{ background: 'var(--control-bg)', padding: '2px 6px', borderRadius: '4px', color: 'var(--text-main)' }}>qr-service.com/abc123</code>) that points to the provider&apos;s server. The server then redirects to your actual destination.
            </p>
            <p style={bodyTextStyle}>
              This lets you change the destination later, and also lets the provider track every scan. However, it comes with serious downsides: if you stop paying or the company shuts down, <strong>your QR code breaks permanently</strong>.
            </p>
          </section>

          <section style={sectionStyle}>
            <h2 style={headingStyle}>Comparison</h2>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9375rem' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--border-color)' }}>
                    <th style={{ padding: '16px', textAlign: 'left', fontWeight: 600, color: 'var(--text-main)' }}>Feature</th>
                    <th style={{ padding: '16px', textAlign: 'center', fontWeight: 600, color: '#5b4dff' }}>Static QR</th>
                    <th style={{ padding: '16px', textAlign: 'center', fontWeight: 600, color: 'var(--text-main)' }}>Dynamic QR</th>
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
                    <tr key={i} style={{ borderBottom: '1px solid var(--border-color)', background: i % 2 === 0 ? 'transparent' : 'var(--control-bg)' }}>
                      <td style={{ padding: '14px 16px', fontWeight: 500, color: 'var(--text-main)' }}>{feature}</td>
                      <td style={{ padding: '14px 16px', textAlign: 'center' }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--text-main)' }}>
                          {!staticVal?.includes('No') || staticVal === 'No tracking' ? <Check size={16} color="#22c55e" /> : <X size={16} color="#ef4444" />}
                          {staticVal}
                        </span>
                      </td>
                      <td style={{ padding: '14px 16px', textAlign: 'center', color: 'var(--text-muted)' }}>{dynamicVal}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section style={sectionStyle}>
            <h2 style={headingStyle}>When Should You Use Static QR Codes?</h2>
            <p style={bodyTextStyle}>Static codes are the right choice when:</p>
            <ul style={{ paddingLeft: '24px', color: 'var(--text-main)', lineHeight: 1.8, marginBottom: '16px' }}>
              <li>You want a <strong>permanent</strong> code for print materials (flyers, posters, packaging)</li>
              <li>You don&apos;t need to change the destination after printing</li>
              <li>You care about <strong>privacy</strong> and don&apos;t want scan tracking</li>
              <li>You want a <strong>free solution</strong> with no ongoing cost</li>
              <li>You need codes that work <strong>reliably without internet dependency</strong></li>
            </ul>
            <p style={bodyTextStyle}>
              For WiFi sharing, contact cards, and permanent links, static QR codes are the clear winner. <Link href="/" style={{ color: '#5b4dff', textDecoration: 'none', fontWeight: 600 }}>Generate your free static QR code now →</Link>
            </p>
          </section>

          <section style={ctaSectionStyle}>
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
    </PageShell>
  );
}
