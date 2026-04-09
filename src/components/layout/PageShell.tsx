import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';

type ShellVariant = 'app' | 'marketing' | 'docs' | 'vcard';

const variantConfig: Record<
  ShellVariant,
  {
    header: {
      navItems: { href: string; label: string; active?: boolean }[];
      transparent?: boolean;
    };
    footer: {
      variant?: 'legalOnly' | 'extended';
      centered?: boolean;
      tagline?: string;
    };
  }
> = {
  app: {
    header: {
      navItems: [
        { href: '/', label: 'Generator', active: true },
        { href: '/docs', label: 'Documentation' },
      ],
    },
    footer: {
      variant: 'legalOnly',
    },
  },
  marketing: {
    header: {
      navItems: [
        { href: '/', label: 'Generator' },
        { href: '/docs', label: 'Documentation' },
      ],
    },
    footer: {
      variant: 'extended',
    },
  },
  docs: {
    header: {
      navItems: [
        { href: '/', label: 'Generator' },
        { href: '/docs', label: 'Documentation', active: true },
      ],
      transparent: true,
    },
    footer: {
      variant: 'legalOnly',
      centered: true,
    },
  },
  vcard: {
    header: {
      navItems: [
        { href: '/', label: 'Generator' },
        { href: '/docs', label: 'Documentation' },
      ],
      transparent: true,
    },
    footer: {
      variant: 'legalOnly',
      centered: true,
      tagline: '\u00a9 2024 OneQR. Architectural Precision.',
    },
  },
};

export function PageShell({
  children,
  variant = 'marketing',
}: {
  children: React.ReactNode;
  variant?: ShellVariant;
}) {
  const config = variantConfig[variant];

  return (
    <>
      <SiteHeader navItems={config.header.navItems} transparent={config.header.transparent} />
      {children}
      <SiteFooter variant={config.footer.variant} centered={config.footer.centered} tagline={config.footer.tagline} />
    </>
  );
}
