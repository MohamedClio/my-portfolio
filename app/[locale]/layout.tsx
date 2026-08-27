import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '../globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';

import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'Portfolio — Senior QA Automation & Flutter Engineer',
  description:
    'Personal portfolio of a Senior QA Automation & Software Engineer with a background in Communications & Electronics Engineering. Specialising in Flutter, AI integration, and test automation.',
  keywords: [
    'QA Automation Engineer',
    'Flutter Developer',
    'Senior Software Engineer',
    'Mobile App Developer',
    'Test Automation',
    'GermanPod',
    'Next.js',
  ],
  authors: [{ name: 'Mohamed Clio' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Portfolio — Senior QA Automation & Flutter Engineer',
    description:
      'Building high-quality, scalable mobile applications and robust automated test ecosystems.',
    siteName: 'Mohamed Clio — Portfolio',
  },
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} className={inter.variable} suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            {children}
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
