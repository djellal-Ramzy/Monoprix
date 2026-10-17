import { Link } from '../../i18n/routing';
import { useTranslations } from 'next-intl';
import type { ReactElement } from 'react';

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
        
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium text-foreground/60 transition-colors hover:text-foreground">
            {t('login')}
          </Link>
          <button className="relative p-2 text-foreground/60 transition-colors hover:text-foreground">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
            <span className="absolute right-0 top-0 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
              0
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
