import { useTranslations } from 'next-intl';
import type { ReactElement } from 'react';

export function Footer(): ReactElement {
  const t = useTranslations('nav');
  const year = new Date().getFullYear();
  
  return (
    <footer className="border-t border-border/40 bg-muted/40">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="col-span-1 md:col-span-2">
            <h3 className="mb-4 text-xl font-bold text-primary">Monoprix</h3>
            <p className="max-w-xs text-sm text-muted-foreground">
              تسوق أفضل المنتجات في الجزائر مع توصيل سريع وموثوق لجميع الولايات.
            </p>
          </div>
          <div>
            <h4 className="mb-4 font-semibold text-foreground">روابط سريعة</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary">{t('home')}</a></li>
              <li><a href="#" className="hover:text-primary">{t('products')}</a></li>
              <li><a href="#" className="hover:text-primary">{t('categories')}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-semibold text-foreground">خدمة العملاء</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary">اتصل بنا</a></li>
              <li><a href="#" className="hover:text-primary">سياسة الإرجاع</a></li>
              <li><a href="#" className="hover:text-primary">الشروط والأحكام</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between border-t border-border/40 pt-8 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            &copy; {year} Monoprix Algeria. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
}
