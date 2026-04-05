import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6">
      <h1 className="font-serif text-6xl font-bold text-[var(--color-primary)] mb-4">404</h1>
      <p className="text-xl text-[var(--color-text-muted)] mb-8">
        This page doesn&apos;t exist. But we can help you find what you&apos;re looking for.
      </p>
      <Link
        href="/"
        className="inline-flex items-center justify-center h-12 px-8 text-base font-semibold text-white bg-[var(--color-accent)] rounded-full hover:bg-[var(--color-accent-hover)] transition-colors duration-200"
      >
        Back to Home
      </Link>
    </section>
  );
}
