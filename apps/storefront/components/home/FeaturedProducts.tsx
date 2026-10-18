'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Link } from '../../i18n/routing';
import { useGetFeaturedProductsQuery } from '../../features/products/productsApi';
import type { Product, ProductCollection } from '../../features/products/productTypes';

const palette = ['from-rose-100 to-orange-50', 'from-amber-100 to-yellow-50', 'from-sky-100 to-indigo-50', 'from-emerald-100 to-lime-50'];

function formatPrice(value: number, currency = 'DZD') {
  return new Intl.NumberFormat('fr-DZ', { style: 'currency', currency, maximumFractionDigits: 0 }).format(value);
}

export function FeaturedProducts() {
  const locale = useLocale() as 'ar' | 'fr' | 'en';
  const t = useTranslations('home');
  const productQuery = useGetFeaturedProductsQuery(locale);
  const rawData = productQuery.data?.success ? productQuery.data.data as ProductCollection | Product[] : [];
  const products: Product[] = Array.isArray(rawData) ? rawData : rawData.items;

  return (
    <section id="products" className="bg-muted/30 py-16">
      <div className="container mx-auto px-4">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div><p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary">Monoprix sélection</p><h2 className="text-3xl font-bold tracking-tight">{t('featuredProducts')}</h2></div>
          <Link href="/products" className="text-sm font-semibold text-primary hover:underline">Voir tout</Link>
        </div>
        {productQuery.isError ? <p className="rounded-xl border bg-card p-8 text-center text-muted-foreground">Les produits sont momentanément indisponibles.</p> :
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {(products as Product[]).slice(0, 4).map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
            {!productQuery.isLoading && products.length === 0 && <p className="col-span-full rounded-xl border bg-card p-8 text-center text-muted-foreground">Aucun produit à afficher pour le moment.</p>}
            {productQuery.isLoading && [0, 1, 2, 3].map((item) => <div key={item} aria-hidden="true" className="h-72 animate-pulse rounded-2xl bg-muted" />)}
          </div>}
      </div>
    </section>
  );
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  return <Link href={`/products/${product.slug}`} className="group overflow-hidden rounded-2xl border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
    <div className={`flex aspect-square items-center justify-center bg-gradient-to-br ${palette[index % palette.length]}`}>
      {product.imageUrl ? <img src={product.imageUrl} alt={product.name} className="size-full object-cover" /> : <span className="text-5xl font-black text-primary/20">M</span>}
    </div>
    <div className="p-4"><p className="line-clamp-2 min-h-10 text-sm font-semibold group-hover:text-primary">{product.name}</p><p className="mt-3 text-base font-bold text-primary">{formatPrice(product.price, product.currency)}</p>{product.unit && <p className="text-xs text-muted-foreground">{product.unit}</p>}</div>
  </Link>;
}
