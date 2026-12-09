import { portfolioData } from "@/data/portfolio";
import { MailIcon, MapPinIcon } from "./Icons";

export function Hero() {
  const { profile, education, skills } = portfolioData;
  const primaryEducation = education[0];

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="bg-subtle-grid border-b border-[var(--border-subtle)] py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-5xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8">
        <div className="lg:col-span-7">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] shadow-2xs">
            <span
              className="h-2 w-2 rounded-full bg-[var(--accent)]"
              aria-hidden="true"
            />
            <span>{profile.availability}</span>
          </div>

          <h1
            id="hero-heading"
            className="text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl"
          >
            {profile.name}
          </h1>

          <p className="mt-3 text-lg font-medium text-[var(--accent-text)] sm:text-xl">
            {profile.role}
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {profile.careerObjective}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <MapPinIcon className="h-4 w-4 text-[var(--accent)]" />
              <span>{profile.location}</span>
            </span>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text-primary)]"
            >
              <MailIcon className="h-4 w-4 text-[var(--accent)]" />
              <span>{profile.email}</span>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)] motion-reduce:transition-none"
            >
              <MailIcon className="h-4 w-4" />
              <span>Contact Me</span>
            </a>
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] motion-reduce:transition-none"
            >
              View Projects
            </a>
            <a
              href="#about"
              className="inline-flex items-center justify-center rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] motion-reduce:transition-none"
            >
              About &amp; Skills
            </a>
          </div>
        </div>

        <aside
          aria-label="Profile snapshot"
          className="lg:col-span-5"
        >
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-sm">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
              <span className="font-mono text-xs font-medium tracking-wider text-[var(--text-muted)] uppercase">
                Profile Snapshot
              </span>
              <span className="rounded-md bg-[var(--accent-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-text)]">
                Entry-Level
              </span>
            </div>

            <dl className="mt-5 space-y-4 text-sm">
              {primaryEducation ? (
                <div>
                  <dt className="text-xs font-medium text-[var(--text-muted)] uppercase">
                    Education
                  </dt>
                  <dd className="mt-1 font-semibold text-[var(--text-primary)]">
                    {primaryEducation.degree} · {primaryEducation.institution}
                  </dd>
                  <dd className="text-xs text-[var(--text-secondary)]">
                    Class of {primaryEducation.year} · {primaryEducation.score}
                  </dd>
                </div>
              ) : null}

              <div>
                <dt className="text-xs font-medium text-[var(--text-muted)] uppercase">
                  Technical Focus
                </dt>
                <dd className="mt-1.5 flex flex-wrap gap-2">
                  {skills.technical.map((skill) => (
                    <span
                      key={skill.name}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]"
                    >
                      {skill.name}
                    </span>
                  ))}
                </dd>
              </div>

              <div>
                <dt className="text-xs font-medium text-[var(--text-muted)] uppercase">
                  Languages
                </dt>
                <dd className="mt-1 text-[var(--text-secondary)]">
                  {skills.languages.join(", ")}
                </dd>
              </div>

              <div>
                <dt className="text-xs font-medium text-[var(--text-muted)] uppercase">
                  Key Strengths
                </dt>
                <dd className="mt-1.5 flex flex-wrap gap-1.5">
                  {skills.strengths.map((strength) => (
                    <span
                      key={strength}
                      className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-0.5 text-xs text-[var(--text-secondary)]"
                    >
                      {strength}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </section>
  );
}
