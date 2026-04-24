import type { Metadata } from 'next';
import './globals.css';
import { Providers } from '@/components/Providers';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: {
    default: 'BlogPlatform — Modern Blog for Developers',
    template: '%s | BlogPlatform',
  },
  description:
    'A modern, full-stack blog platform built with Next.js, TypeScript, and Tailwind CSS. Write, share, and discover amazing content.',
  keywords: ['blog', 'nextjs', 'typescript', 'developer', 'writing'],
  authors: [{ name: 'Wir' }],
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'BlogPlatform',
    title: 'BlogPlatform — Modern Blog for Developers',
    description:
      'A modern, full-stack blog platform built with Next.js, TypeScript, and Tailwind CSS.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BlogPlatform',
    description:
      'A modern, full-stack blog platform built with Next.js, TypeScript, and Tailwind CSS.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col antialiased">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
