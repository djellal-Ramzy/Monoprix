'use client';

import { useLocale } from 'next-intl';
import { useDispatch } from 'react-redux';
import { Link } from '../../i18n/routing';
import { useGetProductBySlugQuery } from '../../features/products/productsApi';
import { addItem } from '../../features/cart/cartSlice';
import type { AppDispatch } from '../../store';

function formatPrice(value: number, currency = 'DZD') {
  return new Intl.NumberFormat('fr-DZ', { style: 'currency', currency, maximumFractionDigits: 0 }).format(value);
}

export function ProductDetail({ slug }: { slug: string }) {
  const dispatch = useDispatch<AppDispatch>();
  const locale = useLocale() as 'ar' | 'fr' | 'en';
  const query = useGetProductBySlugQuery({ slug, locale });
  const product = query.data?.success ? query.data.data : null;

  if (query.isLoading) return <div className="container mx-auto grid gap-8 px-4 py-16 md:grid-cols-2"><div className="aspect-square animate-pulse rounded-3xl bg-muted" /><div className="h-80 animate-pulse rounded-3xl bg-muted" /></div>;
  if (query.isError || !product) return <section className="container mx-auto px-4 py-20 text-center"><h1 className="text-3xl font-bold">Produit introuvable</h1><p className="mt-3 text-muted-foreground">Ce produit n&apos;est plus disponible.</p><Link href="/products" className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground">Retour au catalogue</Link></section>;

  return <section className="container mx-auto grid gap-10 px-4 py-12 md:grid-cols-2 md:items-center"><div className="flex aspect-square items-center justify-center overflow-hidden rounded-3xl bg-muted">{product.imageUrl ? <img src={product.imageUrl} alt={product.name} className="size-full object-cover" /> : <span className="text-8xl font-black text-primary/20">M</span>}</div><div><Link href="/products" className="text-sm font-semibold text-primary hover:underline">← Retour au catalogue</Link><p className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-primary">{product.brand?.name || 'Monoprix'}</p><h1 className="mt-3 text-4xl font-bold tracking-tight">{product.name}</h1><p className="mt-5 text-3xl font-bold text-primary">{formatPrice(product.price, product.currency)}</p>{product.unit && <p className="mt-1 text-sm text-muted-foreground">{product.unit}</p>}<p className="mt-8 leading-7 text-muted-foreground">{product.description || product.shortDescription || 'Un produit sélectionné avec soin par Monoprix.'}</p><button type="button" disabled={product.stock <= 0} onClick={() => dispatch(addItem({ quantity: 1 }))} className="mt-8 w-full rounded-full bg-primary px-6 py-4 font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50">{product.stock > 0 ? 'Ajouter au panier' : 'Rupture de stock'}</button></div></section>;
}
