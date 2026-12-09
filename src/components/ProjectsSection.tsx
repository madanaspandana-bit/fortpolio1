"use client";

import { useState } from "react";
import { portfolioData, type ProjectCategory } from "@/data/portfolio";
import { AlertCircleIcon, ArrowUpRightIcon, FolderOpenIcon } from "./Icons";
import { SectionHeading } from "./SectionHeading";

type FilterOption = "All" | ProjectCategory | "Completed";

const FILTER_OPTIONS: FilterOption[] = ["All", "SQL", "Data Science", "Completed"];

export function ProjectsSkeleton() {
  return (
    <div className="grid gap-6 md:grid-cols-2" aria-busy="true" aria-label="Loading projects">
      {[0, 1].map((idx) => (
        <div
          key={idx}
          className="animate-pulse rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
        >
          <div className="h-4 w-24 rounded bg-[var(--bg-subtle)]" />
          <div className="mt-4 h-6 w-3/4 rounded bg-[var(--bg-subtle)]" />
          <div className="mt-3 space-y-2">
            <div className="h-4 w-full rounded bg-[var(--bg-subtle)]" />
            <div className="h-4 w-5/6 rounded bg-[var(--bg-subtle)]" />
          </div>
          <div className="mt-6 flex gap-2">
            <div className="h-6 w-16 rounded-full bg-[var(--bg-subtle)]" />
            <div className="h-6 w-20 rounded-full bg-[var(--bg-subtle)]" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ProjectsSection() {
  const { projectsSection } = portfolioData;
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  const filteredProjects = projectsSection.items.filter((project) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Completed") return project.status === "Completed";
    return project.category === activeFilter;
  });

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="projects-heading"
            eyebrow="Projects"
            title="Practice & Upcoming Work"
            description="Practical work in SQL and Data Science is currently underway. Placeholder cards below mark where upcoming projects will live."
          />

          <div
            role="group"
            aria-label="Filter projects by category or status"
            className="mb-10 flex flex-wrap gap-2"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setActiveFilter(option)}
                  aria-pressed={isSelected}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors motion-reduce:transition-none ${
                    isSelected
                      ? "bg-[var(--accent)] text-white"
                      : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div
          role="note"
          className="mb-8 flex items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-3.5 text-sm text-[var(--text-secondary)]"
        >
          <AlertCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
          <p>{projectsSection.statusBanner}</p>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-12 text-center">
            <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[var(--accent)]">
              <FolderOpenIcon className="h-6 w-6" />
            </span>
            <h3 className="mt-4 text-base font-semibold text-[var(--text-primary)]">
              {projectsSection.emptyTitle}
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
              {projectsSection.emptyDescription}
            </p>
            {activeFilter !== "All" ? (
              <button
                type="button"
                onClick={() => setActiveFilter("All")}
                className="mt-5 inline-flex items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
              >
                View All Project Templates
              </button>
            ) : null}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project) => {
              const hasLiveUrl = Boolean(project.liveUrl && project.liveUrl.trim());
              const hasRepoUrl = Boolean(project.repoUrl && project.repoUrl.trim());

              return (
                <article
                  key={project.id}
                  className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-medium text-[var(--accent-text)]">
                        {project.category}
                      </span>

                      {project.isPlaceholder ? (
                        <span className="rounded-full border border-[var(--placeholder-border)] bg-[var(--placeholder-bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--placeholder-text)]">
                          Placeholder Template
                        </span>
                      ) : (
                        <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-text)]">
                          {project.status}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 text-lg font-semibold text-[var(--text-primary)]">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.description}
                    </p>

                    <ul
                      aria-label="Technologies used"
                      className="mt-5 flex flex-wrap gap-2"
                    >
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                    {hasLiveUrl || hasRepoUrl ? (
                      <div className="flex flex-wrap items-center gap-4">
                        {hasLiveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-text)] hover:underline"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRightIcon className="h-3.5 w-3.5" />
                          </a>
                        ) : null}
                        {hasRepoUrl ? (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline"
                          >
                            <span>Source Code</span>
                            <ArrowUpRightIcon className="h-3.5 w-3.5" />
                          </a>
                        ) : null}
                      </div>
                    ) : (
                      <p className="text-xs text-[var(--text-muted)]">
                        Project links placeholder — add{" "}
                        <code className="rounded bg-[var(--bg-subtle)] px-1 py-0.5 font-mono text-[11px]">
                          liveUrl
                        </code>{" "}
                        or{" "}
                        <code className="rounded bg-[var(--bg-subtle)] px-1 py-0.5 font-mono text-[11px]">
                          repoUrl
                        </code>{" "}
                        in{" "}
                        <code className="rounded bg-[var(--bg-subtle)] px-1 py-0.5 font-mono text-[11px]">
                          src/data/portfolio.ts
                        </code>
                        .
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
