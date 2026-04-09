import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'vCard QR Generator – Digital Business Cards',
  description: 'Create professional vCard QR codes for digital business cards. Compatible with iOS, Android, and Outlook. Privacy-first generation — no data stored.',
  alternates: { canonical: '/vcard' },
  openGraph: {
    title: 'vCard QR Generator – OneQR',
    description: 'Generate scannable digital business cards. Contact details saved to any phone with one scan.',
  },
};

export default function VCardLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
