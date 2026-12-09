import { Lightbulb, Microscope, Utensils } from 'lucide-react';
import { useState } from 'react';
import { SCIENCE_TOPICS, ScienceTopic } from '../data/scienceTopics';

function ScienceDiagramSvg({ type }: { type: ScienceTopic['diagramType'] }) {
  switch (type) {
    case 'maillard':
      return (
        <svg viewBox="0 0 280 120" className="h-full w-full" aria-hidden="true">
          <rect width="280" height="120" rx="10" fill="#F8FAFC" />
          <circle cx="52" cy="60" r="22" fill="#059669" fillOpacity="0.14" stroke="#059669" strokeWidth="1.5" />
          <text x="52" y="57" textAnchor="middle" fontSize="9" fontWeight="700" fill="#064E3B">Asam</text>
          <text x="52" y="69" textAnchor="middle" fontSize="9" fontWeight="700" fill="#064E3B">Amino</text>
          <text x="88" y="64" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0F172A">+</text>
          <circle cx="122" cy="60" r="22" fill="#A3E635" fillOpacity="0.3" stroke="#65A30D" strokeWidth="1.5" />
          <text x="122" y="57" textAnchor="middle" fontSize="9" fontWeight="700" fill="#064E3B">Gula</text>
          <text x="122" y="69" textAnchor="middle" fontSize="8" fontWeight="600" fill="#064E3B">Pereduksi</text>
          <path d="M152 60 H188" stroke="#0F172A" strokeWidth="1.5" markerEnd="url(#arrow)" />
          <text x="170" y="48" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="#D97706" fontWeight="700">140°C+</text>
          <rect x="196" y="34" width="68" height="52" rx="10" fill="#92400E" fillOpacity="0.14" stroke="#92400E" strokeWidth="1.5" />
          <text x="230" y="56" textAnchor="middle" fontSize="9" fontWeight="700" fill="#78350F">Melanoidin</text>
          <text x="230" y="70" textAnchor="middle" fontSize="8" fill="#92400E">Aroma & Warna</text>
          <defs>
            <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#0F172A" />
            </marker>
          </defs>
        </svg>
      );
    case 'caramelization':
      return (
        <svg viewBox="0 0 280 120" className="h-full w-full" aria-hidden="true">
          <rect width="280" height="120" rx="10" fill="#F8FAFC" />
          <rect x="20" y="38" width="60" height="44" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <text x="50" y="58" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0F172A">Sukrosa</text>
          <text x="50" y="70" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="#64748B">25°C</text>
          <path d="M86 60 H112" stroke="#D97706" strokeWidth="1.5" />
          <rect x="114" y="38" width="60" height="44" rx="8" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.5" />
          <text x="144" y="58" textAnchor="middle" fontSize="9" fontWeight="700" fill="#92400E">Leleh</text>
          <text x="144" y="70" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="#B45309">160°C</text>
          <path d="M180 60 H202" stroke="#92400E" strokeWidth="1.5" />
          <rect x="204" y="38" width="58" height="44" rx="8" fill="#B45309" stroke="#78350F" strokeWidth="1.5" />
          <text x="233" y="58" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FFFFFF">Karamel</text>
          <text x="233" y="70" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="#FDE68A">175°C</text>
        </svg>
      );
    case 'protein':
      return (
        <svg viewBox="0 0 280 120" className="h-full w-full" aria-hidden="true">
          <rect width="280" height="120" rx="10" fill="#F8FAFC" />
          <path d="M35 62 C45 30, 68 88, 78 52 C88 28, 102 74, 110 56" fill="none" stroke="#059669" strokeWidth="3" strokeLinecap="round" />
          <text x="72" y="98" textAnchor="middle" fontSize="8" fontWeight="600" fill="#064E3B">Lipatan Alami</text>
          <path d="M124 58 H158" stroke="#0F172A" strokeWidth="1.5" />
          <text x="141" y="48" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="#059669">Panas/Asam</text>
          <path d="M170 42 L245 42 M176 58 L242 58 M172 74 L246 74 M192 34 L192 82 M224 34 L224 82" stroke="#064E3B" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.8" />
          <text x="208" y="98" textAnchor="middle" fontSize="8" fontWeight="600" fill="#064E3B">Jaringan Gel Baru</text>
        </svg>
      );
    case 'fermentation':
      return (
        <svg viewBox="0 0 280 120" className="h-full w-full" aria-hidden="true">
          <rect width="280" height="120" rx="10" fill="#F8FAFC" />
          <rect x="18" y="38" width="66" height="44" rx="8" fill="#FFFFFF" stroke="#059669" strokeWidth="1.5" />
          <text x="51" y="57" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0F172A">Karbohidrat</text>
          <text x="51" y="70" textAnchor="middle" fontSize="8" fill="#64748B">Gula / Pati</text>
          <circle cx="140" cy="60" r="24" fill="#A3E635" fillOpacity="0.35" stroke="#059669" strokeWidth="1.5" />
          <text x="140" y="57" textAnchor="middle" fontSize="8" fontWeight="700" fill="#064E3B">Mikroba</text>
          <text x="140" y="69" textAnchor="middle" fontSize="8" fill="#064E3B">Baik</text>
          <path d="M88 60 H112 M168 60 H190" stroke="#0F172A" strokeWidth="1.5" />
          <rect x="194" y="30" width="70" height="60" rx="8" fill="#064E3B" />
          <text x="229" y="52" textAnchor="middle" fontSize="8" fontWeight="700" fill="#A3E635">Asam Organik</text>
          <text x="229" y="65" textAnchor="middle" fontSize="8" fill="#FFFFFF">+ CO₂ Alami</text>
          <text x="229" y="78" textAnchor="middle" fontSize="7" fontFamily="monospace" fill="#A7F3D0">pH 3.5–4.5</text>
        </svg>
      );
    case 'preservation':
      return (
        <svg viewBox="0 0 280 120" className="h-full w-full" aria-hidden="true">
          <rect width="280" height="120" rx="10" fill="#F8FAFC" />
          <rect x="24" y="24" width="72" height="32" rx="6" fill="#FFFFFF" stroke="#059669" strokeWidth="1.5" />
          <text x="60" y="44" textAnchor="middle" fontSize="8" fontWeight="700" fill="#064E3B">Aw Rendah</text>
          <rect x="104" y="24" width="72" height="32" rx="6" fill="#FFFFFF" stroke="#059669" strokeWidth="1.5" />
          <text x="140" y="44" textAnchor="middle" fontSize="8" fontWeight="700" fill="#064E3B">Suhu &lt; 4°C</text>
          <rect x="184" y="24" width="72" height="32" rx="6" fill="#FFFFFF" stroke="#059669" strokeWidth="1.5" />
          <text x="220" y="44" textAnchor="middle" fontSize="8" fontWeight="700" fill="#064E3B">pH Asam</text>
          <rect x="52" y="70" width="176" height="30" rx="8" fill="#064E3B" />
          <text x="140" y="89" textAnchor="middle" fontSize="9" fontWeight="700" fill="#A3E635">Laju Mikroba Perusak Terhambat</text>
        </svg>
      );
    case 'spoilage':
      return (
        <svg viewBox="0 0 280 120" className="h-full w-full" aria-hidden="true">
          <rect width="280" height="120" rx="10" fill="#F8FAFC" />
          <rect x="30" y="25" width="220" height="70" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
          <rect x="90" y="25" width="96" height="70" fill="#FEF3C7" fillOpacity="0.8" />
          <text x="138" y="43" textAnchor="middle" fontSize="8" fontWeight="700" fill="#B45309">Danger Zone</text>
          <text x="138" y="54" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="#92400E">5°C – 60°C</text>
          <path d="M40 82 Q 115 80, 145 55 T 238 35" fill="none" stroke="#DC2626" strokeWidth="2.5" />
          <text x="60" y="88" fontSize="7" fontFamily="monospace" fill="#059669">0°C</text>
          <text x="225" y="88" fontSize="7" fontFamily="monospace" fill="#64748B">75°C</text>
        </svg>
      );
    case 'temperature':
      return (
        <svg viewBox="0 0 280 120" className="h-full w-full" aria-hidden="true">
          <rect width="280" height="120" rx="10" fill="#F8FAFC" />
          <line x1="28" y1="60" x2="252" y2="60" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
          <circle cx="48" cy="60" r="14" fill="#0EA5E9" fillOpacity="0.2" stroke="#0284C7" strokeWidth="1.5" />
          <text x="48" y="63" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill="#0369A1">-18°C</text>
          <text x="48" y="90" textAnchor="middle" fontSize="8" fill="#0F172A">Kristal Es</text>
          <circle cx="140" cy="60" r="14" fill="#059669" fillOpacity="0.2" stroke="#059669" strokeWidth="1.5" />
          <text x="140" y="63" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill="#064E3B">70°C</text>
          <text x="140" y="90" textAnchor="middle" fontSize="8" fill="#0F172A">Gelatinisasi</text>
          <circle cx="232" cy="60" r="14" fill="#F59E0B" fillOpacity="0.25" stroke="#D97706" strokeWidth="1.5" />
          <text x="232" y="63" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill="#92400E">160°C</text>
          <text x="232" y="90" textAnchor="middle" fontSize="8" fill="#0F172A">Renyah Kering</text>
        </svg>
      );
  }
}

export function FoodScienceSection() {
  const [activeTopicId, setActiveTopicId] = useState<string>(SCIENCE_TOPICS[0].id);

  const activeTopic =
    SCIENCE_TOPICS.find((topic) => topic.id === activeTopicId) || SCIENCE_TOPICS[0];

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#059669]">
          Food Science Corner · Edukasi Sains Pangan
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#0F172A]">
          Food Science
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          Klik salah satu dari 7 topik kartu interaktif di bawah ini untuk
          mempelajari fenomena kimia, fisika, dan mikrobiologi yang membentuk
          rasa serta tekstur makanan sehari-hari.
        </p>
      </div>

      {/* Featured Interactive Topic Reader */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:p-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="aspect-[7/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC] p-2">
              <ScienceDiagramSvg type={activeTopic.diagramType} />
            </div>
          </div>

          <div className="space-y-4 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-[#059669]">
                {activeTopic.category}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono font-semibold text-[#064E3B]">
                Parameter Kunci: {activeTopic.keyMetric}
              </span>
            </div>

            <h2 className="font-display text-2xl font-bold text-[#0F172A]">
              {activeTopic.title}
            </h2>

            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              {activeTopic.simpleExplanation}
            </p>

            <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
                  <Utensils className="h-4 w-4 text-[#059669]" aria-hidden="true" />
                  <span>Contoh Nyata di Dapur & Stand</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {activeTopic.kitchenExample}
                </p>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-[#064E3B]">
                  <Lightbulb className="h-4 w-4 text-[#059669]" aria-hidden="true" />
                  <span>Fun Fact</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#064E3B]">
                  {activeTopic.funFact}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Topic Cards Grid (All 7 Topics) */}
      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SCIENCE_TOPICS.map((topic, index) => {
          const isActive = topic.id === activeTopic.id;
          const isWideLast = index === SCIENCE_TOPICS.length - 1;
          return (
            <button
              key={topic.id}
              type="button"
              onClick={() => setActiveTopicId(topic.id)}
              aria-pressed={isActive}
              data-testid={`science-card-${topic.id}`}
              className={`btn-interactive flex flex-col justify-between rounded-2xl border p-5 text-left ${
                isWideLast ? 'md:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:gap-8' : ''
              } ${
                isActive
                  ? 'border-[#059669] bg-white ring-2 ring-[#059669]/20 shadow-sm'
                  : 'border-slate-200 bg-white hover:border-[#059669]/60 shadow-sm'
              }`}
            >
              <div className={isWideLast ? 'lg:flex lg:items-center lg:gap-6 lg:flex-1' : ''}>
                <div
                  className={`aspect-[7/3] overflow-hidden rounded-xl border border-slate-100 bg-[#F8FAFC] p-1.5 ${
                    isWideLast ? 'w-full lg:w-72 lg:shrink-0' : 'w-full'
                  }`}
                >
                  <ScienceDiagramSvg type={topic.diagramType} />
                </div>

                <div className={isWideLast ? 'mt-4 lg:mt-0' : ''}>
                  <div className="mt-4 flex items-center justify-between gap-2 text-xs text-slate-500 lg:mt-0">
                    <span className="font-mono font-semibold text-[#059669]">
                      0{index + 1}. {topic.category}
                    </span>
                    <span className="font-mono text-[11px] text-slate-500">
                      {topic.keyMetric}
                    </span>
                  </div>

                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#0F172A]">
                    {topic.title}
                  </h3>

                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {topic.summary}
                  </p>
                </div>
              </div>

              <div
                className={`mt-4 space-y-2 border-t border-slate-100 pt-3 ${
                  isWideLast
                    ? 'lg:mt-0 lg:w-80 lg:shrink-0 lg:border-t-0 lg:border-l lg:pl-6 lg:pt-0'
                    : ''
                }`}
              >
                <p className="text-[11px] leading-relaxed text-[#064E3B]">
                  <strong>Fun Fact:</strong> {topic.funFact}
                </p>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#059669]">
                  <Microscope className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {isActive ? 'Sedang Ditampilkan di Atas' : 'Pelajari Detail'}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
