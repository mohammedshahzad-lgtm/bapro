"use client";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="bg-[var(--color-bg-primary)] min-h-[60vh] flex items-center justify-center">
      <div className="mx-auto max-w-[600px] px-6 md:px-8 lg:px-10 text-center">
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[var(--color-error)] flex items-center justify-center">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="15" y1="9" x2="9" y2="15" />
            <line x1="9" y1="9" x2="15" y2="15" />
          </svg>
        </div>
        <h1 className="font-serif text-[32px] md:text-[40px] font-bold text-[var(--color-primary)] mb-4">
          Something went wrong
        </h1>
        <p className="text-base text-[var(--color-text-muted)] mb-8 leading-relaxed">
          We apologise for the inconvenience. An unexpected error occurred.
          {error.digest && (
            <span className="block mt-2 text-sm text-[var(--color-text-muted)]">
              Error reference: {error.digest}
            </span>
          )}
        </p>
        <button
          onClick={reset}
          className="inline-flex items-center justify-center h-12 px-8 text-base font-semibold text-white bg-[var(--color-accent)] rounded-full hover:bg-[var(--color-accent-hover)] active:scale-[0.98] transition-all duration-200 focus:outline-2 focus:outline-[var(--color-accent)] focus:outline-offset-2"
        >
          Try Again
        </button>
      </div>
    </section>
  );
}
