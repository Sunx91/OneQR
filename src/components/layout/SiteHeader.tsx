'use client';

import Image from 'next/image';
import Link from 'next/link';
import ThemeToggle from '@/components/theme/ThemeToggle';

type NavItem = {
  href: string;
  label: string;
  active?: boolean;
};

type SiteHeaderProps = {
  navItems: NavItem[];
  transparent?: boolean;
};

export function SiteHeader({ navItems, transparent = false }: SiteHeaderProps) {
  return (
    <header style={transparent ? { background: 'transparent', backdropFilter: 'none' } : undefined}>
      <Link href="/" className="logo" style={{ textDecoration: 'none', color: 'var(--text-main)' }}>
        <div className="logo-icon" style={{ overflow: 'hidden', padding: 0, background: 'none' }}>
          <Image src="/logo.png" alt="OneQR Logo" width={32} height={32} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <span className="logo-text">OneQR</span>
      </Link>
      <nav className="nav-links">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href} className={item.active ? 'active' : undefined}>
            {item.label}
          </Link>
        ))}
      </nav>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <ThemeToggle />
      </div>
    </header>
  );
}
