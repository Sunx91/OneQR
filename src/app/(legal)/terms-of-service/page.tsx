import type { Metadata } from 'next';
import { PageShell } from '@/components/layout/PageShell';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Read the OneQR terms governing use of the service.',
  alternates: { canonical: '/terms-of-service' },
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

export default function TermsOfServicePage() {
  return (
    <PageShell variant="marketing">
      <main style={{ maxWidth: '860px', margin: '0 auto', padding: '64px 24px' }}>
        <article>
          <h1 style={{ fontSize: '2.75rem', fontWeight: 700, marginBottom: '16px', color: 'var(--text-main)' }}>
            Terms of Service
          </h1>
          <p style={{ color: 'var(--text-muted)', marginBottom: '36px' }}>Last updated: April 9, 2026</p>

          <section style={sectionStyle}>
            <h2 style={headingStyle}>Acceptance of Terms</h2>
            <p style={paragraphStyle}>
              By using OneQR, you agree to these Terms of Service and all applicable laws.
            </p>
          </section>

          <section style={sectionStyle}>
            <h2 style={headingStyle}>Service Description</h2>
            <p style={paragraphStyle}>
              OneQR provides tools to generate static QR codes for personal and business use. Features may evolve over time.
            </p>
          </section>

          <section style={sectionStyle}>
            <h2 style={headingStyle}>User Responsibilities</h2>
            <p style={paragraphStyle}>
              You are responsible for the content you encode in QR codes and for ensuring your use complies with applicable laws and regulations.
            </p>
            <p style={paragraphStyle}>
              You agree not to use OneQR for unlawful, deceptive, malicious, or abusive activities.
            </p>
          </section>

          <section style={sectionStyle}>
            <h2 style={headingStyle}>Intellectual Property</h2>
            <p style={paragraphStyle}>
              OneQR and related branding are owned by their respective rights holders. You retain rights to the data you encode.
            </p>
          </section>

          <section style={sectionStyle}>
            <h2 style={headingStyle}>Disclaimer of Warranties</h2>
            <p style={paragraphStyle}>
              The service is provided on an &quot;as is&quot; and &quot;as available&quot; basis without warranties of any kind.
            </p>
          </section>

          <section style={sectionStyle}>
            <h2 style={headingStyle}>Limitation of Liability</h2>
            <p style={paragraphStyle}>
              To the maximum extent permitted by law, OneQR is not liable for indirect, incidental, or consequential damages arising from your use of the service.
            </p>
          </section>

          <section style={sectionStyle}>
            <h2 style={headingStyle}>Changes to Terms</h2>
            <p style={paragraphStyle}>
              We may update these terms from time to time. Continued use of OneQR after updates means you accept the revised terms.
            </p>
          </section>
        </article>
      </main>
    </PageShell>
  );
}
