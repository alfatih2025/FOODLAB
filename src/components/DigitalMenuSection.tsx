import { Info, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  Product,
  ProductCategory,
} from '../data/products';
import { filterProducts, formatRupiah } from '../utils/foodLabLogic';
import { ProductVisual } from './ProductVisual';
import { MenuGridSkeleton } from './SkeletonLoaders';

interface DigitalMenuSectionProps {
  onSelectProduct: (product: Product) => void;
}

export function DigitalMenuSection({ onSelectProduct }: DigitalMenuSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<
    ProductCategory | 'Semua'
  >('Semua');
  const [isLoadingGrid, setIsLoadingGrid] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const triggerCategoryTransition = (category: ProductCategory | 'Semua') => {
    setSelectedCategory(category);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setIsLoadingGrid(true);
    timerRef.current = window.setTimeout(() => {
      setIsLoadingGrid(false);
    }, 220);
  };

  const filteredProducts = useMemo(
    () => filterProducts(PRODUCTS, searchQuery, selectedCategory),
    [searchQuery, selectedCategory]
  );

  const categories: (ProductCategory | 'Semua')[] = [
    'Semua',
    ...PRODUCT_CATEGORIES,
  ];

  const handleReset = () => {
    setSearchQuery('');
    triggerCategoryTransition('Semua');
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header & DEMO notice */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#059669]">
            Katalog Produk Interaktif
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#0F172A]">
            Digital Menu
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Jelajahi seluruh menu, periksa komposisi bahan serta alergen secara
            transparan, dan lanjutkan ke analisis nutrisi Food DNA.
          </p>
        </div>
        <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-xs text-[#064E3B] md:max-w-xs">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" aria-hidden="true" />
          <span>
            Daftar di bawah berisi produk <strong>DEMO</strong> awal. Seluruh item
            dikelola terpusat pada <code>src/data/products.ts</code>.
          </span>
        </div>
      </div>

      {/* Search & Category Filter Bar */}
      <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-md">
          <label htmlFor="menu-search-input" className="sr-only">
            Cari nama produk atau bahan makanan
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="menu-search-input"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama produk, bahan (mis. tempe, oat, chia)..."
            className="h-11 w-full rounded-xl border border-slate-300 bg-white pl-10 pr-10 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/20"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Hapus pencarian"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div
          role="group"
          aria-label="Filter kategori makanan"
          className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5"
        >
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => triggerCategoryTransition(category)}
                aria-pressed={active}
                className={`btn-interactive min-h-9 rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap ${
                  active
                    ? 'bg-[#059669] text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-[#0F172A]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results count */}
      <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
        <span className="font-mono tabular-nums">
          Menampilkan {filteredProducts.length} dari {PRODUCTS.length} produk
        </span>
        {(searchQuery || selectedCategory !== 'Semua') && (
          <button
            type="button"
            onClick={handleReset}
            className="font-medium text-[#059669] hover:text-[#064E3B]"
          >
            Reset filter
          </button>
        )}
      </div>

      {/* Product Grid, Skeleton Shimmer, or Empty State */}
      {isLoadingGrid ? (
        <MenuGridSkeleton />
      ) : filteredProducts.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-sm">
          <p className="font-display text-lg font-bold text-[#0F172A]">
            Produk tidak ditemukan
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Tidak ada produk yang cocok dengan kata kunci &ldquo;{searchQuery}&rdquo;
            pada kategori {selectedCategory}.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="btn-interactive mt-5 inline-flex min-h-10 items-center rounded-xl bg-[#059669] px-4 py-2 text-xs font-semibold text-white hover:bg-[#064E3B]"
          >
            Tampilkan Semua Produk
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              data-testid={`product-card-${product.id}`}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-transform duration-150 hover:-translate-y-0.5"
            >
              <div className="aspect-[4/3] w-full overflow-hidden border-b border-slate-100 bg-slate-50">
                <ProductVisual
                  src={product.image}
                  alt={product.name}
                  title={product.name}
                  category={product.category}
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#064E3B]">
                      {product.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">
                      {product.isDemo ? 'Data DEMO' : 'Produk Stand'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {product.ingredients.length} bahan
                    </span>
                  </div>

                  <h2 className="mt-2 font-display text-lg font-bold text-[#0F172A]">
                    {product.name}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 line-clamp-3">
                    {product.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <div>
                    <p className="text-[11px] text-slate-400">Harga Stand</p>
                    <p className="font-mono text-base font-bold text-[#0F172A] tabular-nums">
                      {formatRupiah(product.price)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="btn-interactive inline-flex min-h-10 items-center justify-center rounded-xl bg-[#059669] px-4 py-2 text-xs font-semibold text-white hover:bg-[#064E3B] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
