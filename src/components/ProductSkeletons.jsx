const pulse = "animate-pulse rounded bg-gray-300";

export function ProductCardSkeleton() {
  return (
    <li
      aria-hidden="true"
      className="min-h-[440px] rounded-md bg-gray-100 p-4 shadow-md"
    >
      {/* Same 192px image space as the real product card */}
      <div className={`${pulse} mb-2 h-48 w-full`} />

      {/* Two title lines */}
      <div className="mb-2 min-h-14 space-y-2">
        <div className={`${pulse} h-5 w-4/5`} />
        <div className={`${pulse} h-5 w-2/5`} />
      </div>

      {/* Three description lines */}
      <div className="min-h-[60px] space-y-3">
        <div className={`${pulse} h-3 w-full`} />
        <div className={`${pulse} h-3 w-full`} />
        <div className={`${pulse} h-3 w-3/4`} />
      </div>

      <div className={`${pulse} mt-2 h-5 w-1/3`} />

      <div className="mt-2 flex items-center justify-between">
        <div className={`${pulse} h-5 w-2/5`} />
        <div className={`${pulse} h-5 w-1/3`} />
      </div>

      <div className={`${pulse} mt-3 h-8 w-20`} />
    </li>
  );
}

export function ProductGridSkeleton({ count = 12 }) {
  return (
    <div className="p-4">
      <section className="mx-auto w-full max-w-7xl">
        <ul
          role="status"
          aria-live="polite"
          aria-label="Loading products"
          className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        >
          {Array.from({ length: count }, (_, index) => (
            <ProductCardSkeleton key={index} />
          ))}
        </ul>
      </section>
    </div>
  );
}

export function ProductDetailsSkeleton() {
  return (
    <div className="p-4" aria-hidden="true">
      <section className="mx-auto min-h-screen max-w-4xl">
        <div className="flex flex-col gap-2 p-4">
          <div className={`${pulse} mx-auto h-8 w-1/2`} />

          <div className={`${pulse} h-[420px] w-full`} />

          <div className="min-h-20 space-y-3">
            <div className={`${pulse} h-4 w-full`} />
            <div className={`${pulse} h-4 w-full`} />
            <div className={`${pulse} h-4 w-3/4`} />
          </div>

          <div className="mt-2 flex items-center justify-between">
            <div className={`${pulse} h-10 w-24`} />
            <div className={`${pulse} h-6 w-40`} />
          </div>

          <div className="mt-2 flex items-center justify-between">
            <div className={`${pulse} h-5 w-24`} />
            <div className={`${pulse} h-5 w-24`} />
          </div>

          <div className={`${pulse} mt-4 h-10 w-40`} />
        </div>
      </section>
    </div>
  );
}