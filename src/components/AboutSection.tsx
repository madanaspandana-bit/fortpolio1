import { portfolioData } from "@/data/portfolio";
import { CheckIcon, DatabaseIcon } from "./Icons";
import { SectionHeading } from "./SectionHeading";

export function AboutSection() {
  const { profile, skills } = portfolioData;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="about-heading"
          eyebrow="About"
          title="Background & Core Skills"
          description="Combining commerce and computer studies with dedicated hands-on learning in SQL and Data Science."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <article className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
              <h3 className="text-base font-semibold text-[var(--text-primary)]">
                Career Objective
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {profile.careerObjective}
              </p>
            </article>

            <div className="grid gap-4 sm:grid-cols-2">
              <article className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  Personal Strengths
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {skills.strengths.map((strength) => (
                    <li
                      key={strength}
                      className="flex items-center gap-2 text-sm text-[var(--text-secondary)]"
                    >
                      <CheckIcon className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                      <span>{strength}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  Languages
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {skills.languages.map((language) => (
                    <li
                      key={language}
                      className="flex items-center gap-2 text-sm text-[var(--text-secondary)]"
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{language}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-6">
            <h3 className="text-sm font-semibold tracking-wide text-[var(--text-muted)] uppercase">
              Technical Skills
            </h3>
            {skills.technical.map((skill) => (
              <article
                key={skill.name}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent-text)]">
                      <DatabaseIcon className="h-4 w-4" />
                    </span>
                    <h4 className="text-base font-semibold text-[var(--text-primary)]">
                      {skill.name}
                    </h4>
                  </div>
                  <span className="rounded-full bg-[var(--bg-subtle)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]">
                    {skill.level}
                  </span>
                </div>
                {skill.note ? (
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {skill.note}
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
