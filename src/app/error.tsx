"use client";

import { AlertCircleIcon } from "@/components/Icons";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorProps) {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300">
        <AlertCircleIcon className="h-6 w-6" />
      </span>
      <h1 className="mt-4 text-2xl font-bold text-[var(--text-primary)]">
        Something went wrong
      </h1>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">
        {error.message || "An unexpected error occurred while loading the portfolio."}
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-6 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
      >
        Try Again
      </button>
    </main>
  );
}
