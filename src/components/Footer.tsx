import { portfolioData } from "@/data/portfolio";

export function Footer() {
  const { profile } = portfolioData;

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-4 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p>
          &copy; 2026 {profile.name}. Built with Next.js &amp; Tailwind CSS.
        </p>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
          <a href="#about" className="hover:text-[var(--text-primary)]">
            About
          </a>
          <a href="#projects" className="hover:text-[var(--text-primary)]">
            Projects
          </a>
          <a href="#experience" className="hover:text-[var(--text-primary)]">
            Experience
          </a>
          <a href="#contact" className="hover:text-[var(--text-primary)]">
            Contact
          </a>
          <a href="#top" className="font-medium text-[var(--accent-text)] hover:underline">
            Back to top
          </a>
        </nav>
      </div>
    </footer>
  );
}
