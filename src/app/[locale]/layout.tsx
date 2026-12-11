import type { Metadata } from 'next';
import { Fraunces, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';

import { StorefrontOverlays } from '@/components/calanande';
import { Toaster } from '@/components/ui/sonner';
import { appUrl } from '@/config/app-url';
import { FALLBACK_PRODUCTS } from '@/config/calanande';
import { routing } from '@/i18n/routing';
import type { Locale } from '@/i18n/routing';
import { PostHogProvider } from '@/providers';
import { productService } from '@/services/product.service';

import '../globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
  weight: ['400', '500', '600'],
});

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'home.meta' });

  return {
    title: {
      template: `%s | ${t('title')}`,
      default: t('title'),
    },
    description: t('description'),
    icons: {
      icon: '/assets/images/c030781a8b6a17624db8db52.png',
    },
    metadataBase: new URL(appUrl ?? 'http://localhost:3000'),
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  const typedLocale = locale as Locale;
  const [messages, products] = await Promise.all([
    getMessages(),
    productService.listPublished(typedLocale).catch(() => [...FALLBACK_PRODUCTS]),
  ]);

  return (
    <html
      lang={locale}
      className={`${fraunces.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col">
        <NextIntlClientProvider messages={messages}>
          <PostHogProvider>
            {children}
            <StorefrontOverlays products={products} />
          </PostHogProvider>
          <Toaster />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
