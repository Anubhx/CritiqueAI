import type { Metadata } from 'next';
import { Barlow_Condensed, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  display: 'swap',
  weight: ['600', '700'],
  variable: '--font-barlow',
});

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'VEXON × CritiqueAI — Autonomous UX & Product Intelligence',
  description:
    'Where raw interface signals become your unfair advantage. Automated heuristic audits, WCAG 2.1 AA checks, and structured design intelligence powered by VEXON.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? 'https://critiqueaibyanubhav.vercel.app'),
  openGraph: {
    title: 'VEXON × CritiqueAI — Autonomous UX & Product Intelligence',
    description:
      'Automated heuristic audits, WCAG 2.1 AA checks, and structured design fixes with an instant zero-API-key Interactive Demo.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VEXON × CritiqueAI — Autonomous UX & Product Intelligence',
    description: 'Where raw data and interface signals become your unfair advantage.',
  },
  other: {
    'page-type': 'software',
    'site-kind': 'software',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-type="software"
      className={`${barlowCondensed.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#030406] text-[#F3F5F8] antialiased">{children}</body>
    </html>
  );
}
