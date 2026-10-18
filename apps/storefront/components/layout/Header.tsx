import { Link } from '../../i18n/routing';
import { useTranslations } from 'next-intl';
import type { ReactElement } from 'react';
import { ShoppingBag, Search } from 'lucide-react';

export function Header(): ReactElement {
  const t = useTranslations('nav');
  
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-6 md:gap-10">
          <Link href="/" className="flex items-center space-x-2">
            <span className="inline-block text-2xl font-bold tracking-tighter text-primary">
              Monoprix
            </span>
          </Link>
          <nav className="hidden gap-6 md:flex">
            <Link href="/products" className="text-sm font-medium text-foreground/60 transition-colors hover:text-foreground">
              {t('products')}
            </Link>
            <Link href="/categories" className="text-sm font-medium text-foreground/60 transition-colors hover:text-foreground">
              {t('categories')}
            </Link>
            <Link href="/brands" className="text-sm font-medium text-foreground/60 transition-colors hover:text-foreground">
              {t('brands')}
            </Link>
          </nav>
        </div>
        
        <div className="flex items-center gap-2 md:gap-4">
          <button aria-label={t('search')} className="hidden rounded-full p-2 text-foreground/60 transition-colors hover:bg-muted hover:text-foreground sm:inline-flex"><Search /></button>
          <Link href="/login" className="hidden text-sm font-medium text-foreground/60 transition-colors hover:text-foreground sm:inline-flex">{t('login')}</Link>
          <Link href="/cart" aria-label={t('cart')} className="relative rounded-full p-2 text-foreground/60 transition-colors hover:bg-muted hover:text-foreground">
            <ShoppingBag />
            <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">0</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
