import { FlaskConical } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface ProductVisualProps {
  src: string;
  alt: string;
  title: string;
  category: string;
  className?: string;
}

export function ProductVisual({
  src,
  alt,
  title,
  category,
  className = '',
}: ProductVisualProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setHasError(false);
    setIsLoaded(false);
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setIsLoaded(true);
    }
  }, [src]);

  const showFallback = !src || hasError;

  if (showFallback) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#F8FAFC] via-emerald-50/60 to-lime-50/70 p-6 text-center ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              'radial-gradient(#059669 0.75px, transparent 0.75px)',
            backgroundSize: '18px 18px',
          }}
        />
        <div className="relative flex flex-col items-center gap-2.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#059669]/25 bg-white text-[#059669] shadow-sm">
            <FlaskConical className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="max-w-[220px]">
            <p className="text-[11px] font-mono uppercase tracking-wider text-[#064E3B]">
              Sampel Lab · {category}
            </p>
            <p className="mt-1 text-sm font-semibold text-[#0F172A] line-clamp-2">
              {title}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Foto sampel belum diunggah
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-slate-100">
      {!isLoaded && (
        <div
          aria-hidden="true"
          className="skeleton-shimmer absolute inset-0 h-full w-full"
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover transition-opacity duration-200 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </div>
  );
}
