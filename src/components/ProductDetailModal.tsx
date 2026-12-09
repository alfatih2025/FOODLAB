import { AlertTriangle, ArrowRight, Dna, FlaskConical, X } from 'lucide-react';
import { useEffect } from 'react';
import { Product } from '../data/products';
import { formatRupiah } from '../utils/foodLabLogic';
import { ProductVisual } from './ProductVisual';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onExploreNutrition: (productId: string) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onExploreNutrition,
}: ProductDetailModalProps) {
  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-xs"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl"
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur-sm">
          <div className="min-w-0">
            <p className="font-mono text-xs text-[#059669]">
              {product.category} · {product.id}
            </p>
            <h2
              id="product-modal-title"
              className="truncate font-display text-xl font-bold text-[#0F172A]"
            >
              {product.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail produk"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#0F172A]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          {/* Top Overview */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="aspect-[4/3] overflow-hidden rounded-xl border border-slate-200 bg-slate-50 md:col-span-5">
              <ProductVisual
                src={product.image}
                alt={product.name}
                title={product.name}
                category={product.category}
              />
            </div>

            <div className="flex flex-col justify-between space-y-4 md:col-span-7">
              <div className="space-y-2.5">
                {product.isDemo && (
                  <p className="text-xs font-medium text-[#064E3B] bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
                    Identitas Data: {product.demoNote}
                  </p>
                )}
                <p className="text-sm leading-relaxed text-slate-600">
                  {product.description}
                </p>
                <div className="flex items-start gap-2 rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 text-xs text-slate-700">
                  <FlaskConical
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="font-semibold text-[#0F172A]">
                      Sorotan Sains Pangan:{' '}
                    </span>
                    {product.foodScienceHighlight}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4">
                <div>
                  <p className="text-xs text-slate-500">Harga Jual Stand</p>
                  <p className="font-mono text-2xl font-bold text-[#0F172A] tabular-nums">
                    {formatRupiah(product.price)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onExploreNutrition(product.id);
                  }}
                  className="btn-interactive inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#059669] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#064E3B] whitespace-nowrap"
                >
                  <Dna className="h-4 w-4" aria-hidden="true" />
                  <span>Explore Nutrition</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Ingredient Transparency Breakdown */}
          <div className="border-t border-slate-200 pt-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-lg font-bold text-[#0F172A]">
                Ingredient Transparency
              </h3>
              <span className="font-mono text-xs text-slate-500">
                Takaran per {product.nutrition.servingSize}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-600">
              Rincian komposisi bahan beserta takaran dan fungsi teknologi pangannya.
            </p>

            <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="border-b border-slate-200 bg-[#F8FAFC] text-xs font-semibold text-slate-600">
                  <tr>
                    <th className="px-4 py-3">Nama Bahan</th>
                    <th className="px-4 py-3 text-right">Takaran</th>
                    <th className="hidden px-4 py-3 sm:table-cell">
                      Peran & Deskripsi Bahan
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {product.ingredients.map((ingredient, index) => (
                    <tr key={`${ingredient.name}-${index}`}>
                      <td className="px-4 py-3 align-top font-medium text-[#0F172A]">
                        <div>{ingredient.name}</div>
                        {ingredient.description && (
                          <p className="mt-1 text-xs font-normal text-slate-500 sm:hidden">
                            {ingredient.description}
                          </p>
                        )}
                      </td>
                      <td className="px-4 py-3 text-right align-top font-mono text-xs font-semibold text-[#064E3B] whitespace-nowrap tabular-nums">
                        {ingredient.amount} {ingredient.unit}
                      </td>
                      <td className="hidden px-4 py-3 align-top text-xs leading-relaxed text-slate-600 sm:table-cell">
                        {ingredient.description || 'Bahan penyusun formulasi standar.'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Allergen Transparency */}
          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle
                className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
                aria-hidden="true"
              />
              <div className="space-y-1.5">
                <h3 className="text-sm font-bold text-[#0F172A]">
                  Transparansi Informasi Alergen
                </h3>
                {product.allergens.length > 0 ? (
                  <>
                    <p className="text-xs leading-relaxed text-slate-700">
                      Berdasarkan komposisi bahan di atas, produk ini mengandung
                      alergen teridentifikasi:{' '}
                      <strong className="font-semibold text-[#0F172A]">
                        {product.allergens.join(', ')}
                      </strong>
                      .
                    </p>
                    <p className="text-[11px] text-slate-600">
                      Informasi alergen hanya dicantumkan sesuai data bahan yang
                      tersedia dan belum mencakup pengujian kontaminasi silang di
                      laboratorium klinis.
                    </p>
                  </>
                ) : (
                  <p className="text-xs leading-relaxed text-slate-700">
                    {product.allergenStatusNote ||
                      'Belum ada catatan alergen terisi pada data produk ini. Ketiadaan daftar tidak menyatakan produk bebas alergen secara mutlak.'}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
