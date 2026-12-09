import { Check, SlidersHorizontal, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PRODUCTS, PreferenceTag, Product } from '../data/products';
import { formatRupiah, recommendProducts } from '../utils/foodLabLogic';
import { ProductVisual } from './ProductVisual';

interface SmartRecommendationSectionProps {
  onViewProduct: (product: Product) => void;
}

const PREFERENCES: {
  id: PreferenceTag;
  label: string;
  description: string;
}[] = [
  {
    id: 'Sweet',
    label: 'Sweet',
    description: 'Cita rasa manis alami dari buah, madu, atau fermentasi ringan.',
  },
  {
    id: 'Savory',
    label: 'Savory',
    description: 'Profil rasa gurih dengan bumbu rempah atau reaksi Maillard.',
  },
  {
    id: 'High Protein',
    label: 'High Protein',
    description: 'Mengutamakan produk dengan kandungan protein ≥ 10 g/porsi atau tag tinggi protein.',
  },
  {
    id: 'Lower Calorie',
    label: 'Lower Calorie',
    description: 'Pilihan sajian berenergi lebih ringan (≤ 180 kkal/porsi).',
  },
  {
    id: 'Filling Food',
    label: 'Filling Food',
    description: 'Porsi mengenyangkan dengan kombinasi energi padat dan serat/protein.',
  },
];

export function SmartRecommendationSection({
  onViewProduct,
}: SmartRecommendationSectionProps) {
  const [selectedPreferences, setSelectedPreferences] = useState<
    PreferenceTag[]
  >(['High Protein']);
  const [matchAll, setMatchAll] = useState(true);

  const togglePreference = (pref: PreferenceTag) => {
    setSelectedPreferences((prev) =>
      prev.includes(pref) ? prev.filter((item) => item !== pref) : [...prev, pref]
    );
  };

  const recommendations = useMemo(
    () => recommendProducts(PRODUCTS, selectedPreferences, matchAll),
    [selectedPreferences, matchAll]
  );

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#059669]">
          Rule-Based Preference Engine
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#0F172A]">
          Smart Recommendation
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          Pilih satu atau beberapa preferensi di bawah ini. Mesin aturan kami
          mencocokkan atribut rasa serta data estimasi nutrisi dari file produk
          secara langsung.
        </p>
      </div>

      {/* Controls Panel */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <SlidersHorizontal
              className="h-4 w-4 text-[#059669]"
              aria-hidden="true"
            />
            <h2 className="font-display text-base font-bold text-[#0F172A]">
              Pilih Preferensi Pengunjung
            </h2>
          </div>

          <div
            role="group"
            aria-label="Mode pencocokan preferensi"
            className="inline-flex rounded-xl border border-slate-200 bg-[#F8FAFC] p-1"
          >
            <button
              type="button"
              onClick={() => setMatchAll(true)}
              aria-pressed={matchAll}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                matchAll
                  ? 'bg-white text-[#064E3B] shadow-sm'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              Cocokkan Semua
            </button>
            <button
              type="button"
              onClick={() => setMatchAll(false)}
              aria-pressed={!matchAll}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                !matchAll
                  ? 'bg-white text-[#064E3B] shadow-sm'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              Cocokkan Salah Satu
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {PREFERENCES.map((pref) => {
            const isActive = selectedPreferences.includes(pref.id);
            return (
              <button
                key={pref.id}
                type="button"
                onClick={() => togglePreference(pref.id)}
                aria-pressed={isActive}
                className={`btn-interactive flex flex-col justify-between rounded-xl border p-4 text-left ${
                  isActive
                    ? 'border-[#059669] bg-emerald-50/70 shadow-xs'
                    : 'border-slate-200 bg-[#F8FAFC] hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-display text-sm font-bold ${
                      isActive ? 'text-[#064E3B]' : 'text-[#0F172A]'
                    }`}
                  >
                    {pref.label}
                  </span>
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-md border ${
                      isActive
                        ? 'border-[#059669] bg-[#059669] text-white'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {isActive && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {pref.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Area */}
      <div className="mt-8">
        {selectedPreferences.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
            <p className="font-display text-lg font-bold text-[#0F172A]">
              Pilih minimal satu preferensi di atas
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Aktifkan satu atau lebih tombol preferensi (seperti Sweet, Savory,
              atau High Protein) untuk melihat rekomendasi produk yang sesuai.
            </p>
          </div>
        ) : recommendations.length === 0 ? (
          <div
            data-testid="recommendation-empty-state"
            className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm"
          >
            <p className="font-display text-lg font-bold text-[#0F172A]">
              Belum ada rekomendasi yang sesuai
            </p>
            <p className="mt-2 max-w-lg mx-auto text-sm text-slate-600">
              Belum ada produk di katalog saat ini yang memenuhi seluruh kombinasi
              preferensi{' '}
              <strong className="font-semibold">
                {selectedPreferences.join(' + ')}
              </strong>{' '}
              secara bersamaan. Coba ubah mode menjadi &ldquo;Cocokkan Salah
              Satu&rdquo; atau kurangi filter.
            </p>
            {matchAll && selectedPreferences.length > 1 && (
              <button
                type="button"
                onClick={() => setMatchAll(false)}
                className="mt-5 inline-flex min-h-10 items-center rounded-xl bg-[#059669] px-4 py-2 text-xs font-semibold text-white hover:bg-[#064E3B]"
              >
                Gunakan Mode Cocokkan Salah Satu
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-mono font-medium text-[#064E3B] tabular-nums">
                Ditemukan {recommendations.length} produk yang memenuhi aturan
                preferensi
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {recommendations.map((rec) => (
                <article
                  key={rec.product.id}
                  data-testid={`recommendation-card-${rec.product.id}`}
                  className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm sm:flex-row"
                >
                  <div className="aspect-[4/3] w-full shrink-0 border-b border-slate-100 bg-slate-50 sm:aspect-auto sm:w-44 sm:border-b-0 sm:border-r">
                    <ProductVisual
                      src={rec.product.image}
                      alt={rec.product.name}
                      title={rec.product.name}
                      category={rec.product.category}
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <Sparkles
                          className="h-3.5 w-3.5 text-[#059669]"
                          aria-hidden="true"
                        />
                        <span className="font-semibold text-[#064E3B]">
                          Recommended Food
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{rec.product.category}</span>
                      </div>

                      <h3 className="mt-1.5 font-display text-lg font-bold text-[#0F172A]">
                        {rec.product.name}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 line-clamp-2">
                        {rec.product.description}
                      </p>

                      {/* Rule-based Reasons */}
                      <div className="mt-3 space-y-1 rounded-xl border border-emerald-100 bg-emerald-50/50 p-3">
                        <p className="text-[11px] font-semibold text-[#064E3B]">
                          Alasan Rekomendasi ({rec.matchedPreferences.join(', ')}):
                        </p>
                        <ul className="space-y-1 text-xs text-slate-700">
                          {rec.reasons.map((reason, idx) => (
                            <li key={idx} className="leading-snug">
                              • {reason}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-3">
                      <span className="font-mono text-base font-bold text-[#0F172A] tabular-nums">
                        {formatRupiah(rec.product.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onViewProduct(rec.product)}
                        className="btn-interactive inline-flex min-h-9 items-center rounded-xl bg-[#059669] px-4 py-2 text-xs font-semibold text-white hover:bg-[#064E3B] whitespace-nowrap"
                      >
                        View Product
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
