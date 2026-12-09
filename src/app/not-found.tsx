import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <p className="font-mono text-sm font-semibold text-[var(--accent-text)]">
        404
      </p>
      <h1 className="mt-2 text-3xl font-bold text-[var(--text-primary)]">
        Page not found
      </h1>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">
        The page you requested does not exist or may have been moved.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
      >
        Return Home
      </Link>
    </main>
  );
}
