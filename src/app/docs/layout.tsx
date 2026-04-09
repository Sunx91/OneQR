import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Documentation – How OneQR Works',
  description: 'Technical documentation for OneQR. Learn about privacy-first architecture, vCard format, vector output, and how static QR codes are generated entirely in your browser.',
  alternates: { canonical: '/docs' },
  openGraph: {
    title: 'Documentation – OneQR',
    description: 'Understand how OneQR generates high-fidelity QR codes client-side with zero tracking.',
  },
};

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
