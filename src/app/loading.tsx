/**
 * Route-level luxury light-mode loading skeleton matching Axiom Software Labs tokens.
 */
export default function Loading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading page content"
      className="min-h-screen w-full bg-white"
    >
      {/* Top announcement skeleton */}
      <div className="border-b border-[#ECEEF4] bg-white px-4 py-3">
        <div className="animate-axiom-shimmer mx-auto h-3.5 w-72 rounded-full" />
      </div>

      {/* Hero skeleton */}
      <div className="mx-auto max-w-[1260px] px-5 pt-8 sm:px-8">
        <div className="flex items-center justify-between py-3">
          <div className="animate-axiom-shimmer h-7 w-32 rounded-full" />
          <div className="hidden gap-3 lg:flex">
            <div className="animate-axiom-shimmer h-8 w-20 rounded-full" />
            <div className="animate-axiom-shimmer h-8 w-20 rounded-full" />
            <div className="animate-axiom-shimmer h-8 w-20 rounded-full" />
          </div>
          <div className="animate-axiom-shimmer h-9 w-28 rounded-full" />
        </div>

        <div className="mx-auto flex max-w-2xl flex-col items-center pt-20 text-center">
          <div className="animate-axiom-shimmer h-12 w-full max-w-lg rounded-2xl sm:h-14" />
          <div className="animate-axiom-shimmer mt-5 h-5 w-full max-w-md rounded-full" />
          <div className="mt-8 flex w-full max-w-md flex-col gap-3 sm:flex-row">
            <div className="animate-axiom-shimmer h-12 flex-1 rounded-full" />
            <div className="animate-axiom-shimmer h-12 w-36 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
