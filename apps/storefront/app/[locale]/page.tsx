import { useTranslations } from 'next-intl';
import type { ReactElement } from 'react';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';

export default function HomePage(): ReactElement {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FeaturedSection />
      </main>
      <Footer />
    </div>
  );
}

function HeroSection(): ReactElement {
  const t = useTranslations('home.hero');
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/5 py-24">
      <div className="container mx-auto px-4 text-center">
        <h1 className="mb-4 text-5xl font-bold tracking-tight text-foreground md:text-6xl">
          <span className="gradient-text">{t('title')}</span>
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-xl text-muted-foreground">
          {t('subtitle')}
        </p>
        <a
          href="#products"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3 text-lg font-semibold text-primary-foreground shadow-lg transition-all duration-300 hover:scale-105 hover:bg-primary/90"
        >
          {t('cta')}
        </a>
      </div>
      {/* Decorative blobs */}
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />
    </section>
  );
}

function FeaturedSection(): ReactElement {
  const t = useTranslations('home');
  return (
    <section id="products" className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="mb-8 text-2xl font-bold text-foreground">
          {t('featuredProducts')}
        </h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {/* ProductCard components will be inserted here in Phase 2 */}
          <p className="col-span-full py-16 text-center text-muted-foreground">
            Products will load here once the API is connected.
          </p>
        </div>
      </div>
    </section>
  );
}
