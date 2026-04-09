import type { Metadata } from 'next';
import { PageShell } from '@/components/layout/PageShell';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Read the OneQR privacy policy and understand how your data is handled.',
  alternates: { canonical: '/privacy-policy' },
};

const sectionStyle: React.CSSProperties = { marginBottom: '36px' };
const headingStyle: React.CSSProperties = {
  fontSize: '1.5rem',
  fontWeight: 700,
  marginBottom: '12px',
  color: 'var(--text-main)',
};
const paragraphStyle: React.CSSProperties = {
  color: 'var(--text-main)',
  lineHeight: 1.7,
  marginBottom: '10px',
};

export default function PrivacyPolicyPage() {
  return (
    <PageShell variant="marketing">
      <main style={{ maxWidth: '860px', margin: '0 auto', padding: '64px 24px' }}>
        <article>
          <h1 style={{ fontSize: '2.75rem', fontWeight: 700, marginBottom: '16px', color: 'var(--text-main)' }}>
            Privacy Policy
          </h1>
          <p style={{ color: 'var(--text-muted)', marginBottom: '36px' }}>Last updated: April 9, 2026</p>

          <section style={sectionStyle}>
            <h2 style={headingStyle}>Overview</h2>
            <p style={paragraphStyle}>
              OneQR is built to be privacy-first. QR code generation happens in your browser, and we do not require an account to use core features.
            </p>
          </section>

          <section style={sectionStyle}>
            <h2 style={headingStyle}>Data We Collect</h2>
            <p style={paragraphStyle}>
              We do not collect the content you encode into QR codes, including links, WiFi credentials, or contact details.
            </p>
            <p style={paragraphStyle}>
              Basic technical logs may be collected by hosting providers for reliability and security, such as request metadata and error diagnostics.
            </p>
          </section>

          <section style={sectionStyle}>
            <h2 style={headingStyle}>How QR Data Is Processed</h2>
            <p style={paragraphStyle}>
              Your QR payload is processed locally in your browser. We do not store generated QR content on OneQR servers.
            </p>
          </section>

          <section style={sectionStyle}>
            <h2 style={headingStyle}>Cookies and Analytics</h2>
            <p style={paragraphStyle}>
              OneQR does not use invasive tracking cookies for QR generation. If analytics are used, they should be limited to aggregated usage insights.
            </p>
          </section>

          <section style={sectionStyle}>
            <h2 style={headingStyle}>Third-Party Services</h2>
            <p style={paragraphStyle}>
              The app may rely on third-party infrastructure (for example hosting, CDN, or security services). Those providers may process limited technical data under their own policies.
            </p>
          </section>

          <section style={sectionStyle}>
            <h2 style={headingStyle}>Data Retention</h2>
            <p style={paragraphStyle}>
              Since QR payloads are not stored by OneQR, there is no user content retention for generated QR data.
            </p>
          </section>

          <section style={sectionStyle}>
            <h2 style={headingStyle}>Contact</h2>
            <p style={paragraphStyle}>
              For privacy questions, contact the OneQR team through your official support channel.
            </p>
          </section>
        </article>
      </main>
    </PageShell>
  );
}
