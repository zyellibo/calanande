import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';

import { CalanandeFooter, CalanandeHeader, ChannelChips } from '@/components/calanande';
import { StructuredData } from '@/components/shared/StructuredData';
import { CALANANDE_CONFIG } from '@/config/calanande';
import { siteConfig } from '@/config/site';
import { Link } from '@/i18n/navigation';
import { routing, type Locale } from '@/i18n/routing';
import { absoluteUrl, buildMetadata } from '@/lib/seo';
import { breadcrumbSchema, webPageSchema } from '@/lib/structured-data';

type Props = {
  params: Promise<{ locale: string }>;
};

const resolveLocale = (value: string): Locale =>
  routing.locales.includes(value as Locale) ? (value as Locale) : routing.defaultLocale;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const storyPage = siteConfig.pages['story'];
  return buildMetadata({
    title: storyPage?.title ?? 'Our Story',
    description: storyPage?.description ?? siteConfig.description,
    path: '/story',
    locale: resolveLocale(locale),
  });
}

export default async function OurStoryPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const storyPage = siteConfig.pages['story'];
  const url = absoluteUrl('/story', locale);

  const values = [
    {
      title: '01 · Kejujuran Bahan',
      desc: 'Hanya mencantumkan asal biji, proses, dan profil rasa yang telah terverifikasi secara transparan.',
    },
    {
      title: '02 · Presisi Gilingan',
      desc: 'Ukuran partikel gilingan terukur agar penyeduh rumahan mendapat hasil konsisten di cangkir pertama.',
    },
    {
      title: '03 · Urban Sanctuary',
      desc: 'Momen jeda yang tenang untuk menemani pagi, pekerjaan, dan ruang keluarga di rumah.',
    },
  ];

  return (
    <>
      <StructuredData
        id="webpage"
        schema={webPageSchema({
          name: storyPage?.title ?? 'Our Story',
          description: storyPage?.description ?? siteConfig.description,
          url,
        })}
      />
      <StructuredData
        id="breadcrumb"
        schema={breadcrumbSchema([
          { name: siteConfig.name, url: absoluteUrl('/', locale) },
          { name: 'Our Story', url },
        ])}
      />
      <CalanandeHeader />
      <main>
        <section className="bg-surface border-border border-b py-7 sm:py-12">
          <div className="container-page">
            <h1 className="font-display text-foreground mb-3.5 max-w-[880px] text-[32px] leading-[1.1] font-medium lg:text-[46px]">
              Tentang Calanande: Urban Sanctuary untuk penikmat kopi di rumah.
            </h1>
            <p className="text-foreground-muted m-0 max-w-[680px] text-[15px] leading-relaxed">
              Kopi bubuk kemasan spesialti yang memadukan kejujuran bahan baku, presisi gilingan,
              dan kemudahan seduh di rumah.
            </p>
          </div>
        </section>

        <section className="bg-background py-7 pb-10 sm:py-12 sm:pb-16">
          <div className="container-page">
            <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-[540px_1fr] lg:gap-14">
              <div className="bg-surface border-border aspect-[540/380] overflow-hidden rounded-2xl border">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/images/e5329028041187ac7dec2b7b.jpg"
                  alt="Biji kopi pilihan Calanande"
                  className="size-full object-cover"
                />
              </div>

              <div>
                <h2 className="font-display mb-3.5 text-[34px] leading-[1.15]">
                  Berawal dari ritual pagi yang tenang.
                </h2>
                <p className="text-foreground-muted mb-3.5 text-[15px] leading-relaxed">
                  Calanande hadir menjembatani kualitas kedai spesialti dengan kepraktisan seduh
                  rumahan—tanpa mesin mahal atau proses rumit tiap pagi.
                </p>
                <p className="text-primary mb-5.5 text-sm leading-relaxed">
                  Berbekal sertifikasi Halal Indonesia {CALANANDE_CONFIG.halalId} dan karakter rasa
                  Smooth, Balanced, serta Rich Aroma, setiap kemasan dirancang untuk menemani
                  rutinitas Anda.
                </p>
                <Link
                  href="/shop"
                  className="bg-primary text-primary-foreground border-primary hover:bg-primary-hover inline-flex h-[42px] items-center gap-2 rounded-full border px-5 text-[13px] font-semibold transition-colors"
                >
                  <span>Jelajahi Koleksi Kopi</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-surface border-border border-t py-7 pb-10 sm:py-12 sm:pb-16">
          <div className="container-page">
            <h2 className="font-display mb-6 text-[36px]">
              Tiga Nilai yang Menjaga Setiap Kemasan
            </h2>

            <div className="mb-7 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {values.map((v) => (
                <article
                  key={v.title}
                  className="bg-card border-border rounded-xl border p-6 shadow-xs"
                >
                  <h3 className="text-primary mb-2 text-base font-bold">{v.title}</h3>
                  <p className="text-foreground-muted m-0 text-[13.5px] leading-relaxed">
                    {v.desc}
                  </p>
                </article>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <span className="text-foreground-muted text-[13px] font-medium">
                Terhubung dengan kami:
              </span>
              <ChannelChips variant="light" />
            </div>
          </div>
        </section>
      </main>
      <CalanandeFooter />
    </>
  );
}
