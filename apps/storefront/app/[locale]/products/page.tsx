import { Header } from '../../../components/layout/Header';
import { Footer } from '../../../components/layout/Footer';
import { ProductCatalog } from '../../../components/products/ProductCatalog';

export default function ProductsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <ProductCatalog />
      </main>
      <Footer />
    </div>
  );
}
