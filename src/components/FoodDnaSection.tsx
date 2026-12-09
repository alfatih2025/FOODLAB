import { AlertCircle, Dna, FlaskConical, Scale } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { PRODUCTS, Product } from '../data/products';
import {
  getNutritionBreakdown,
  hasAvailableNutrition,
} from '../utils/foodLabLogic';
import { ProductVisual } from './ProductVisual';
import { FoodDnaDashboardSkeleton } from './SkeletonLoaders';

interface FoodDnaSectionProps {
  selectedProductId: string;
  onSelectProductId: (id: string) => void;
  onOpenProductDetail: (product: Product) => void;
}

const REFERENCE_MAX = {
  calories: 600,
  protein: 50,
  carbohydrates: 75,
  fat: 25,
  sugar: 25,
};

function formatNutrientValue(val: number | null, unit: string): string {
  if (val === null) {
    return 'Data nutrisi belum tersedia';
  }
  return `${val} ${unit}`;
}

export function FoodDnaSection({
  selectedProductId,
  onSelectProductId,
  onOpenProductDetail,
}: FoodDnaSectionProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const analyzeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (analyzeTimerRef.current !== null) {
        window.clearTimeout(analyzeTimerRef.current);
      }
    };
  }, []);

  const handleSelectSample = (id: string) => {
    if (id === selectedProductId) return;
    onSelectProductId(id);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    if (analyzeTimerRef.current !== null) {
      window.clearTimeout(analyzeTimerRef.current);
    }
    setIsAnalyzing(true);
    analyzeTimerRef.current = window.setTimeout(() => {
      setIsAnalyzing(false);
    }, 240);
  };

  const selectedProduct =
    PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];

  const { nutrition } = selectedProduct;
  const nutritionAvailable = hasAvailableNutrition(nutrition);
  const macroSlices = getNutritionBreakdown(nutrition);

  const comparisonProducts = PRODUCTS.filter(
    (p) => p.id !== selectedProduct.id && hasAvailableNutrition(p.nutrition)
  ).slice(0, 3);

  const nutrientRows: {
    key: keyof typeof REFERENCE_MAX;
    label: string;
    value: number | null;
    unit: string;
    barColor: string;
  }[] = [
    {
      key: 'calories',
      label: 'Total Kalori',
      value: nutrition.calories,
      unit: 'kkal',
      barColor: '#064E3B',
    },
    {
      key: 'protein',
      label: 'Protein',
      value: nutrition.protein,
      unit: 'gram',
      barColor: '#059669',
    },
    {
      key: 'carbohydrates',
      label: 'Karbohidrat',
      value: nutrition.carbohydrates,
      unit: 'gram',
      barColor: '#0F172A',
    },
    {
      key: 'fat',
      label: 'Lemak',
      value: nutrition.fat,
      unit: 'gram',
      barColor: '#84CC16',
    },
    {
      key: 'sugar',
      label: 'Gula',
      value: nutrition.sugar,
      unit: 'gram',
      barColor: '#D97706',
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#059669]">
            Nutrition Analysis Laboratory
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#0F172A]">
            Food DNA
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Dashboard profil gizi per satu porsi penyajian untuk membantu
            pengunjung memahami komposisi makronutrien setiap produk secara
            transparan.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-600">
          <p className="font-semibold text-[#0F172A]">
            Label Data: Estimasi Kandungan Gizi
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500">
            Disusun dari data bahan terpusat. Bukan klaim kesehatan atau saran
            medis.
          </p>
        </div>
      </div>

      {/* Product Selector Console */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <label
            htmlFor="food-dna-select"
            className="text-xs font-semibold uppercase tracking-wider text-slate-500"
          >
            Pilih Sampel Produk untuk Analisis
          </label>
          <select
            id="food-dna-select"
            value={selectedProduct.id}
            onChange={(e) => handleSelectSample(e.target.value)}
            className="h-10 rounded-xl border border-slate-300 bg-[#F8FAFC] px-3 text-sm font-medium text-[#0F172A] focus:border-[#059669] focus:outline-none sm:w-80"
          >
            {PRODUCTS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {PRODUCTS.map((product) => {
            const isSelected = product.id === selectedProduct.id;
            const hasData = hasAvailableNutrition(product.nutrition);
            return (
              <button
                key={product.id}
                type="button"
                onClick={() => handleSelectSample(product.id)}
                aria-pressed={isSelected}
                className={`btn-interactive min-h-9 rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                  isSelected
                    ? 'border-[#059669] bg-[#059669] text-white shadow-sm'
                    : 'border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-[#059669]/50'
                }`}
              >
                {product.name.replace('[DEMO] ', '')}
                {!hasData && ' (Belum Terisi)'}
              </button>
            );
          })}
        </div>
      </div>

      {isAnalyzing ? (
        <FoodDnaDashboardSkeleton />
      ) : (
        <>
          {/* Selected Sample Summary Strip */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Sample Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-4">
          <div>
            <div className="aspect-[16/10] overflow-hidden rounded-xl border border-slate-100 bg-slate-50">
              <ProductVisual
                src={selectedProduct.image}
                alt={selectedProduct.name}
                title={selectedProduct.name}
                category={selectedProduct.category}
              />
            </div>

            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-[#064E3B]">
                  {selectedProduct.category}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">
                  {nutrition.isEstimated ? 'Estimasi Kandungan Gizi' : 'Terukur Lab'}
                </span>
              </div>
              <h2 className="font-display text-xl font-bold text-[#0F172A]">
                {selectedProduct.name}
              </h2>
              <p className="text-xs leading-relaxed text-slate-600">
                {selectedProduct.description}
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 text-slate-500">
                <Scale className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
                Basis Penyajian
              </span>
              <span className="font-mono font-semibold text-[#0F172A]">
                {nutrition.servingSize}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onOpenProductDetail(selectedProduct)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#059669] hover:text-[#064E3B]"
            >
              Lihat Komposisi & Alergen Produk
            </button>
          </div>
        </div>

        {/* Main Lab Visualization Area */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2">
              <Dna className="h-5 w-5 text-[#059669]" aria-hidden="true" />
              <h3 className="font-display text-lg font-bold text-[#0F172A]">
                Profil Makronutrien & Energi
              </h3>
            </div>
            <span className="font-mono text-xs text-slate-500">
              Basis: {nutrition.servingSize}
            </span>
          </div>

          {!nutritionAvailable ? (
            <div
              data-testid="nutrition-unavailable-state"
              className="mt-6 flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-[#F8FAFC] px-6 py-14 text-center"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
                <AlertCircle className="h-6 w-6" aria-hidden="true" />
              </div>
              <h4 className="mt-4 font-display text-lg font-bold text-[#0F172A]">
                Data nutrisi belum tersedia
              </h4>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                Angka kalori, protein, karbohidrat, lemak, dan gula untuk produk{' '}
                <strong className="font-semibold">{selectedProduct.name}</strong>{' '}
                belum diisi pada data terpusat. Sistem tidak menampilkan angka 0
                sebagai pengganti data kosong.
              </p>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 items-center gap-8 md:grid-cols-12">
              {/* Donut Chart */}
              <div className="flex flex-col items-center md:col-span-5">
                <div className="relative h-56 w-full max-w-[240px]">
                  {macroSlices && macroSlices.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={macroSlices}
                          dataKey="grams"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          innerRadius={62}
                          outerRadius={88}
                          paddingAngle={3}
                          stroke="none"
                        >
                          {macroSlices.map((slice) => (
                            <Cell key={slice.name} fill={slice.color} />
                          ))}
                        </Pie>
                        <Tooltip
                          formatter={(value, name) => [
                            `${value ?? 0} gram`,
                            String(name ?? ''),
                          ]}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex h-full items-center justify-center text-xs text-slate-500">
                      Grafik proporsi makronutrien belum cukup data.
                    </div>
                  )}

                  {/* Center Total Calories Readout */}
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-[11px] font-medium text-slate-500">
                      Total Energi
                    </span>
                    <span className="font-mono text-2xl font-bold text-[#0F172A] tabular-nums">
                      {nutrition.calories !== null ? nutrition.calories : '—'}
                    </span>
                    <span className="font-mono text-[11px] text-[#059669]">
                      {nutrition.calories !== null ? 'kkal' : 'N/A'}
                    </span>
                  </div>
                </div>

                {/* Legend */}
                {macroSlices && macroSlices.length > 0 && (
                  <div className="mt-2 flex flex-wrap justify-center gap-4 text-xs">
                    {macroSlices.map((slice) => (
                      <div key={slice.name} className="flex items-center gap-1.5">
                        <span
                          className="h-2.5 w-2.5 rounded-xs"
                          style={{ backgroundColor: slice.color }}
                          aria-hidden="true"
                        />
                        <span className="font-medium text-slate-700">
                          {slice.name}
                        </span>
                        <span className="font-mono text-slate-500 tabular-nums">
                          {slice.grams}g
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Nutrition Progress Bars */}
              <div className="space-y-4 md:col-span-7">
                {nutrientRows.map((row) => {
                  const percentage =
                    row.value !== null
                      ? Math.min(
                          100,
                          Math.round((row.value / REFERENCE_MAX[row.key]) * 100)
                        )
                      : 0;

                  return (
                    <div key={row.key} className="space-y-1.5">
                      <div className="flex items-baseline justify-between gap-2 text-xs">
                        <span className="font-semibold text-[#0F172A]">
                          {row.label}
                        </span>
                        <span className="font-mono font-semibold text-[#064E3B] tabular-nums">
                          {formatNutrientValue(row.value, row.unit)}
                        </span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                        {row.value !== null && (
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${Math.max(percentage, row.value > 0 ? 4 : 0)}%`,
                              backgroundColor: row.barColor,
                            }}
                          />
                        )}
                      </div>
                    </div>
                  );
                })}

                <p className="pt-2 text-[11px] leading-relaxed text-slate-500">
                  Panjang batang membandingkan nilai gizi per porsi terhadap skala
                  visual laboratorium (600 kkal / 50g protein / 75g karbohidrat /
                  25g lemak / 25g gula).
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {nutrientRows.map((row) => (
              <div
                key={row.key}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <p className="text-xs font-medium text-slate-500">{row.label}</p>
                {row.value !== null ? (
                  <p className="mt-2 font-mono text-2xl font-bold text-[#0F172A] tabular-nums">
                    {row.value}{' '}
                    <span className="text-xs font-normal text-slate-500">
                      {row.unit}
                    </span>
                  </p>
                ) : (
                  <p className="mt-2 text-xs font-medium text-amber-700">
                    Data nutrisi belum tersedia
                  </p>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      {/* Nutritional Comparison Cards */}
      <div className="mt-10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#059669]">
              Komparasi Sampel Stand
            </p>
            <h3 className="mt-1 font-display text-xl font-bold text-[#0F172A]">
              Nutritional Comparison Cards
            </h3>
          </div>
          <span className="text-xs text-slate-500">
            Klik kartu untuk memindahkan fokus analisis
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {comparisonProducts.map((item) => {
            const calDiff =
              nutrition.calories !== null && item.nutrition.calories !== null
                ? item.nutrition.calories - nutrition.calories
                : null;
            const protDiff =
              nutrition.protein !== null && item.nutrition.protein !== null
                ? Number((item.nutrition.protein - nutrition.protein).toFixed(1))
                : null;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectSample(item.id)}
                className="btn-interactive flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm hover:border-[#059669]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#064E3B]">
                      {item.category}
                    </span>
                    <FlaskConical className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
                  </div>
                  <h4 className="mt-1.5 font-display text-base font-bold text-[#0F172A]">
                    {item.name}
                  </h4>
                  <p className="mt-1 font-mono text-[11px] text-slate-500">
                    {item.nutrition.servingSize}
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-slate-100 pt-3 font-mono text-xs tabular-nums">
                  <div>
                    <p className="text-[10px] text-slate-400">Kalori</p>
                    <p className="font-bold text-[#0F172A]">
                      {item.nutrition.calories ?? 'N/A'} kkal
                    </p>
                    {calDiff !== null && (
                      <p className="text-[10px] text-slate-500">
                        {calDiff >= 0 ? `+${calDiff}` : calDiff} kkal
                      </p>
                    )}
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400">Protein</p>
                    <p className="font-bold text-[#059669]">
                      {item.nutrition.protein ?? 'N/A'} g
                    </p>
                    {protDiff !== null && (
                      <p className="text-[10px] text-slate-500">
                        {protDiff >= 0 ? `+${protDiff}` : protDiff} g
                      </p>
                    )}
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400">Gula</p>
                    <p className="font-bold text-[#0F172A]">
                      {item.nutrition.sugar ?? 'N/A'} g
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
