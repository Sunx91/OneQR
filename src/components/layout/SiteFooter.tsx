import Link from 'next/link';

type FooterVariant = 'legalOnly' | 'extended';

type SiteFooterProps = {
  variant?: FooterVariant;
  centered?: boolean;
  tagline?: string;
};

export function SiteFooter({
  variant = 'legalOnly',
  centered = false,
  tagline = '\u00a9 2026 OneQR. Built for creators.',
}: SiteFooterProps) {
  const footerLinks =
    variant === 'extended'
      ? [
          { href: '/qr-generator', label: 'Generator' },
          { href: '/static-vs-dynamic-qr', label: 'Static vs Dynamic' },
          { href: '/qr-code-for-wifi', label: 'WiFi QR' },
          { href: '/qr-code-for-business', label: 'Business QR' },
          { href: '/privacy-policy', label: 'Privacy Policy' },
          { href: '/terms-of-service', label: 'Terms of Service' },
          { href: '/docs', label: 'Documentation' },
        ]
      : [
          { href: '/privacy-policy', label: 'Privacy Policy' },
          { href: '/terms-of-service', label: 'Terms of Service' },
        ];

  if (centered) {
    return (
      <footer style={{ borderTop: '1px solid var(--border-color)', background: 'var(--bg-color)', padding: '32px 48px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
          <strong style={{ fontSize: '0.875rem', color: 'var(--text-main)' }}>OneQR</strong>
          <div style={{ display: 'flex', gap: '32px', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            {footerLinks.map((item) => (
              <Link key={item.href} href={item.href} style={{ color: 'inherit', textDecoration: 'none' }}>
                {item.label}
              </Link>
            ))}
          </div>
          <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{tagline}</span>
        </div>
      </footer>
    );
  }

  return (
    <footer>
      <div className="footer-left">
        <strong>OneQR</strong>
        <span style={{ color: 'var(--text-muted)' }}>{tagline}</span>
      </div>
      <div className="footer-center">
        {footerLinks.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </div>
    </footer>
  );
}
