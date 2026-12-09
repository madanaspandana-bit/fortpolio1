import { portfolioData } from "@/data/portfolio";
import { BriefcaseIcon, GraduationCapIcon } from "./Icons";
import { SectionHeading } from "./SectionHeading";

export function ExperienceSection() {
  const { experience, education } = portfolioData;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="experience-heading"
          eyebrow="Experience & Education"
          title="Academic Foundation & Career Readiness"
          description="Grounded in B.Com (Computer) studies and ready to step into an entry-level technology or data role."
        />

        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent-text)]">
                <BriefcaseIcon className="h-4 w-4" />
              </span>
              <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                Experience
              </h3>
            </div>

            <div className="space-y-4">
              {experience.map((item) => (
                <article
                  key={`${item.title}-${item.period}`}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-base font-semibold text-[var(--text-primary)]">
                      {item.title}
                    </h4>
                    <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-text)]">
                      {item.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
                    {item.organization} · {item.period}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent-text)]">
                <GraduationCapIcon className="h-4 w-4" />
              </span>
              <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                Education
              </h3>
            </div>

            <div className="space-y-4">
              {education.map((edu) => (
                <article
                  key={`${edu.degree}-${edu.institution}`}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-base font-semibold text-[var(--text-primary)]">
                      {edu.degree}
                    </h4>
                    <span className="font-mono text-xs font-semibold text-[var(--accent-text)]">
                      {edu.year}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                    {edu.institution}
                  </p>
                  <p className="mt-2 inline-block rounded-md bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)]">
                    {edu.score}
                  </p>

                  {edu.highlights && edu.highlights.length > 0 ? (
                    <ul className="mt-4 space-y-1.5 text-sm text-[var(--text-secondary)]">
                      {edu.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
