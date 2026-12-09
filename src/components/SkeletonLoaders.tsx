export function MenuGridSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Memuat daftar produk"
      data-testid="menu-skeleton"
      className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      {[0, 1, 2].map((idx) => (
        <div
          key={idx}
          className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="skeleton-shimmer aspect-[4/3] w-full" />
          <div className="space-y-3 p-5">
            <div className="skeleton-shimmer h-3 w-36 rounded-md" />
            <div className="skeleton-shimmer h-5 w-3/4 rounded-md" />
            <div className="space-y-1.5 pt-1">
              <div className="skeleton-shimmer h-3 w-full rounded-md" />
              <div className="skeleton-shimmer h-3 w-5/6 rounded-md" />
            </div>
            <div className="flex items-center justify-between border-t border-slate-100 pt-4">
              <div className="space-y-1">
                <div className="skeleton-shimmer h-2.5 w-14 rounded-md" />
                <div className="skeleton-shimmer h-5 w-24 rounded-md" />
              </div>
              <div className="skeleton-shimmer h-10 w-24 rounded-xl" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function FoodDnaDashboardSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Memuat analisis Food DNA"
      data-testid="food-dna-skeleton"
      className="mt-6 space-y-6"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-4">
          <div className="space-y-4">
            <div className="skeleton-shimmer aspect-[16/10] w-full rounded-xl" />
            <div className="skeleton-shimmer h-3 w-40 rounded-md" />
            <div className="skeleton-shimmer h-6 w-3/4 rounded-md" />
            <div className="space-y-1.5">
              <div className="skeleton-shimmer h-3 w-full rounded-md" />
              <div className="skeleton-shimmer h-3 w-5/6 rounded-md" />
            </div>
          </div>
          <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
            <div className="skeleton-shimmer h-3.5 w-full rounded-md" />
            <div className="skeleton-shimmer h-10 w-full rounded-xl" />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-8">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="skeleton-shimmer h-5 w-52 rounded-md" />
            <div className="skeleton-shimmer h-3.5 w-32 rounded-md" />
          </div>
          <div className="mt-6 grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            <div className="flex flex-col items-center gap-3 md:col-span-5">
              <div className="skeleton-shimmer h-44 w-44 rounded-full" />
              <div className="skeleton-shimmer h-3 w-40 rounded-md" />
            </div>
            <div className="space-y-4 md:col-span-7">
              {[0, 1, 2, 3, 4].map((row) => (
                <div key={row} className="space-y-1.5">
                  <div className="flex justify-between">
                    <div className="skeleton-shimmer h-3 w-24 rounded-md" />
                    <div className="skeleton-shimmer h-3 w-16 rounded-md" />
                  </div>
                  <div className="skeleton-shimmer h-2.5 w-full rounded-full" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {[0, 1, 2, 3, 4].map((card) => (
          <div
            key={card}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-2.5"
          >
            <div className="skeleton-shimmer h-3 w-20 rounded-md" />
            <div className="skeleton-shimmer h-7 w-24 rounded-md" />
          </div>
        ))}
      </div>
    </div>
  );
}
