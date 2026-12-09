import { NavSection } from './Navbar';

interface FooterProps {
  onNavigate: (section: NavSection) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-md space-y-2">
            <p className="font-display text-lg font-bold text-[#0F172A]">
              TE4 FOODLAB
            </p>
            <p className="text-sm font-medium text-[#059669]">
              Beyond Taste, Discover the Science.
            </p>
            <p className="text-xs leading-relaxed text-slate-600">
              Created by: XII TE 4 — Food Technology Team. Seluruh estimasi gizi
              disajikan untuk edukasi dan transparansi informasi produk Market Day,
              bukan sebagai klaim medis.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-xs font-medium text-slate-600 sm:grid-cols-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="text-left hover:text-[#059669]"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="text-left hover:text-[#059669]"
            >
              Digital Menu
            </button>
            <button
              type="button"
              onClick={() => onNavigate('food-dna')}
              className="text-left hover:text-[#059669]"
            >
              Food DNA
            </button>
            <button
              type="button"
              onClick={() => onNavigate('recommendation')}
              className="text-left hover:text-[#059669]"
            >
              Smart Recommendation
            </button>
            <button
              type="button"
              onClick={() => onNavigate('science')}
              className="text-left hover:text-[#059669]"
            >
              Food Science
            </button>
            <button
              type="button"
              onClick={() => onNavigate('quiz')}
              className="text-left hover:text-[#059669]"
            >
              Food Quiz
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
