'use client';

import { useMemo, useState } from 'react';
import { useLocale } from 'next-intl';
import { Link } from '../../i18n/routing';
import { useGetProductsQuery } from '../../features/products/productsApi';
import type { Product, ProductCollection } from '../../features/products/productTypes';

function formatPrice(value: number, currency = 'DZD') {
  return new Intl.NumberFormat('fr-DZ', { style: 'currency', currency, maximumFractionDigits: 0 }).format(value);
}

export function ProductCatalog() {
  const locale = useLocale() as 'ar' | 'fr' | 'en';
  const [search, setSearch] = useState('');
  const query = useGetProductsQuery({ locale, limit: 48 });
  const data = query.data?.success ? query.data.data as ProductCollection | Product[] : [];
  const products = Array.isArray(data) ? data : data.items;
  const filtered = useMemo(() => products.filter((product) => product.name.toLowerCase().includes(search.toLowerCase())), [products, search]);

  return (
    <section className="container mx-auto px-4 py-12">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div><p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary">Monoprix sélection</p><h1 className="text-4xl font-bold tracking-tight">Tous les produits</h1><p className="mt-2 text-muted-foreground">Des essentiels du quotidien, livrés chez vous.</p></div>
        <input aria-label="Rechercher un produit" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Rechercher un produit" className="h-11 w-full rounded-xl border bg-background px-4 text-sm outline-none ring-primary transition focus:ring-2 md:max-w-xs" />
      </div>
      {query.isError ? <p className="rounded-2xl border bg-card p-8 text-center text-muted-foreground">Le catalogue est momentanément indisponible.</p> : query.isLoading ? <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{[0,1,2,3,4,5,6,7].map((item) => <div key={item} aria-hidden="true" className="h-72 animate-pulse rounded-2xl bg-muted" />)}</div> : filtered.length === 0 ? <p className="rounded-2xl border bg-card p-8 text-center text-muted-foreground">Aucun produit ne correspond à votre recherche.</p> : <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{filtered.map((product) => <Link key={product.id} href={`/products/${product.slug}`} className="group overflow-hidden rounded-2xl border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-lg"><div className="flex aspect-square items-center justify-center bg-muted">{product.imageUrl ? <img src={product.imageUrl} alt={product.name} className="size-full object-cover" /> : <span className="text-5xl font-black text-primary/20">M</span>}</div><div className="p-4"><p className="line-clamp-2 min-h-10 text-sm font-semibold group-hover:text-primary">{product.name}</p><p className="mt-3 font-bold text-primary">{formatPrice(product.price, product.currency)}</p></div></Link>)}</div>}
    </section>
  );
}
