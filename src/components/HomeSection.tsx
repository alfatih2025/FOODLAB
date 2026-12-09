import { ArrowRight, Dna, FlaskConical, Microscope, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { PRODUCTS, PRODUCT_CATEGORIES, Product } from '../data/products';
import { formatRupiah, hasAvailableNutrition } from '../utils/foodLabLogic';
import { NavSection } from './Navbar';
import { ProductVisual } from './ProductVisual';

interface HomeSectionProps {
  onNavigate: (section: NavSection) => void;
  onSelectProductForDetail: (product: Product) => void;
  onExploreNutrition: (productId: string) => void;
}

export function HomeSection({
  onNavigate,
  onSelectProductForDetail,
  onExploreNutrition,
}: HomeSectionProps) {
  const [heroLoaded, setHeroLoaded] = useState(false);
  const heroImgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (
      heroImgRef.current &&
      heroImgRef.current.complete &&
      heroImgRef.current.naturalWidth > 0
    ) {
      setHeroLoaded(true);
    }
  }, []);
  const featuredProducts = PRODUCTS.slice(0, 3);
  const analyzedCount = PRODUCTS.filter((p) =>
    hasAvailableNutrition(p.nutrition)
  ).length;
  const totalIngredientsTracked = PRODUCTS.reduce(
    (sum, p) => sum + p.ingredients.length,
    0
  );

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="flex flex-col justify-between space-y-6 lg:col-span-6">
              <div className="space-y-5">
                <div className="flex flex-col gap-1 text-xs font-medium text-[#064E3B] sm:flex-row sm:flex-wrap sm:items-center sm:gap-2">
                  <span className="font-mono font-semibold tracking-wider uppercase">
                    TE4 FOODLAB
                  </span>
                  <span aria-hidden="true" className="hidden text-slate-300 sm:inline">
                    ·
                  </span>
                  <span className="text-slate-600">
                    Market Day XII TE 4 — Food Technology Showcase
                  </span>
                </div>

                <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl leading-[1.1] [text-wrap:balance]">
                  Beyond Taste, Discover the Science.
                </h1>

                <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                  Platform digital interaktif stand Food Technology kelas XII TE 4.
                  Kami memadukan inovasi kuliner, transparansi komposisi bahan,
                  analisis estimasi gizi <strong className="font-semibold text-[#0F172A]">Food DNA</strong>,
                  dan edukasi sains pangan dalam satu pengalaman Market Day.
                </p>
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('menu')}
                    className="btn-interactive inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#059669] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#064E3B] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]"
                  >
                    <span>Explore Our Menu</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('science')}
                    className="btn-interactive inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] hover:border-[#059669] hover:text-[#064E3B] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]"
                  >
                    <span>Discover Food Science</span>
                  </button>
                </div>

                <p className="text-xs text-slate-500">
                  Catatan katalog: Seluruh produk yang tampil saat ini adalah{' '}
                  <span className="font-medium text-[#064E3B]">data DEMO awal</span>{' '}
                  yang siap diganti dengan formulasi resmi tim XII TE 4.
                </p>
              </div>
            </div>

            {/* Right Visual Showcase */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
                {!heroLoaded && (
                  <div
                    aria-hidden="true"
                    className="skeleton-shimmer absolute inset-0 h-full w-full"
                  />
                )}
                <img
                  ref={heroImgRef}
                  src="/src/assets/images/hero_food_lab_1796819947424.jpg"
                  alt="Meja laboratorium teknologi pangan TE4 FoodLab dengan sampel produk dan ekstrak botani hijau"
                  referrerPolicy="no-referrer"
                  onLoad={() => setHeroLoaded(true)}
                  className={`h-full w-full object-cover transition-opacity duration-200 ${
                    heroLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#064E3B]/95 via-[#064E3B]/75 to-transparent p-5 pt-12 text-white">
                  <p className="text-xs font-mono uppercase tracking-wider text-[#A3E635]">
                    XII TE 4 Culinary Laboratory
                  </p>
                  <p className="mt-1 text-sm font-medium text-white/95">
                    Transparansi bahan, estimasi profil gizi, dan sains di balik setiap sajian.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Product & Lab Statistics Strip */}
          <div className="mt-10 grid grid-cols-2 gap-4 border-t border-slate-200 pt-8 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
              <p className="text-xs font-medium text-slate-500">Total Produk Stand</p>
              <p className="mt-1 font-mono text-2xl font-bold text-[#0F172A] tabular-nums">
                {PRODUCTS.length}{' '}
                <span className="text-xs font-normal text-slate-500">
                  produk DEMO
                </span>
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
              <p className="text-xs font-medium text-slate-500">Kategori Tersedia</p>
              <p className="mt-1 font-mono text-2xl font-bold text-[#0F172A] tabular-nums">
                {PRODUCT_CATEGORIES.length}{' '}
                <span className="text-xs font-normal text-slate-500">
                  varian sajian
                </span>
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
              <p className="text-xs font-medium text-slate-500">Profil Nutrisi Terisi</p>
              <p className="mt-1 font-mono text-2xl font-bold text-[#059669] tabular-nums">
                {analyzedCount}/{PRODUCTS.length}{' '}
                <span className="text-xs font-normal text-slate-500">
                  estimasi lab
                </span>
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
              <p className="text-xs font-medium text-slate-500">Transparansi Bahan</p>
              <p className="mt-1 font-mono text-2xl font-bold text-[#0F172A] tabular-nums">
                {totalIngredientsTracked}{' '}
                <span className="text-xs font-normal text-slate-500">
                  komponen terdata
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About TE4 FoodLab + Food DNA Highlight */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm lg:col-span-6">
            <div className="flex items-center gap-2.5 text-[#059669]">
              <FlaskConical className="h-5 w-5" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                Tentang TE4 FoodLab
              </span>
            </div>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0F172A]">
              Stand Market Day Berbasis Literasi Pangan
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              TE4 FoodLab lahir dari inisiatif kelas XII TE 4 agar pengunjung Market
              Day tidak hanya membeli makanan, tetapi juga memahami bahan penyusun,
              informasi alergen yang jujur, serta proses ilmiah di balik rasa dan
              tekstur produk.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold text-[#0F172A]">
                  Ingredient Transparency
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Rincian bahan beserta takaran gram/ml dan catatan fungsi bahan pada
                  setiap produk.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#0F172A]">
                  Smart Recommendation
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Pencocokan berbasis aturan terhadap preferensi rasa manis, gurih,
                  tinggi protein, atau kalori lebih ringan.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#064E3B]/15 bg-[#064E3B] p-7 text-white shadow-sm lg:col-span-6">
            <div>
              <div className="flex items-center gap-2.5 text-[#A3E635]">
                <Dna className="h-5 w-5" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                  Highlight Fitur Utama · Food DNA
                </span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-white">
                Dashboard Analisis Estimasi Nutrisi Laboratorium
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-emerald-100/90 sm:text-base">
                Pilih produk apa saja untuk melihat visualisasi komposisi makronutrien
                (kalori, protein, karbohidrat, lemak, dan gula) per satu porsi
                penyajian dalam grafik donat dan indikator terukur.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
              <div className="text-xs text-emerald-100/80">
                Data disajikan sebagai <strong className="text-white">Estimasi Kandungan Gizi</strong>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('food-dna')}
                className="btn-interactive inline-flex min-h-10 items-center gap-2 rounded-xl bg-[#A3E635] px-4 py-2 text-xs font-bold text-[#064E3B] hover:bg-lime-300 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A3E635]"
              >
                <span>Buka Food DNA Lab</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#059669]">
              Sampel Unggulan Stand XII TE 4
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              Featured Products
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#059669] hover:text-[#064E3B] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#059669]"
          >
            <span>Lihat Semua {PRODUCTS.length} Produk</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {featuredProducts.map((product) => (
            <article
              key={product.id}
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
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-medium text-[#064E3B]">{product.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">Contoh DEMO</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#0F172A]">
                    {product.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 line-clamp-2">
                    {product.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <span className="font-mono text-base font-bold text-[#0F172A] tabular-nums">
                    {formatRupiah(product.price)}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onExploreNutrition(product.id)}
                      className="btn-interactive rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#059669] hover:text-[#059669] whitespace-nowrap"
                    >
                      Food DNA
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectProductForDetail(product)}
                      className="btn-interactive rounded-lg bg-[#059669] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#064E3B] whitespace-nowrap"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Quick Entry Strip */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-3">
          <button
            type="button"
            onClick={() => onNavigate('recommendation')}
            className="flex items-start gap-4 rounded-xl border border-slate-100 bg-[#F8FAFC] p-4 text-left transition-colors hover:border-[#059669]"
          >
            <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]" aria-hidden="true" />
            <div>
              <h3 className="font-display text-sm font-bold text-[#0F172A]">
                Smart Recommendation
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Pilih preferensi rasa dan profil gizi untuk menemukan sajian yang paling pas.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('science')}
            className="flex items-start gap-4 rounded-xl border border-slate-100 bg-[#F8FAFC] p-4 text-left transition-colors hover:border-[#059669]"
          >
            <Microscope className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]" aria-hidden="true" />
            <div>
              <h3 className="font-display text-sm font-bold text-[#0F172A]">
                Food Science Corner
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Pelajari 7 konsep reaksi pangan mulai dari Maillard hingga fermentasi.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('quiz')}
            className="flex items-start gap-4 rounded-xl border border-slate-100 bg-[#F8FAFC] p-4 text-left transition-colors hover:border-[#059669]"
          >
            <FlaskConical className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]" aria-hidden="true" />
            <div>
              <h3 className="font-display text-sm font-bold text-[#0F172A]">
                Food Quiz Challenge
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Uji pemahaman teknologi pangan lewat 8 pertanyaan interaktif berpenjelasan.
              </p>
            </div>
          </button>
        </div>
      </section>
    </div>
  );
}
