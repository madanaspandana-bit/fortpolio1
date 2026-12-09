import { ProjectsSkeleton } from "@/components/ProjectsSection";

export default function Loading() {
  return (
    <div
      className="mx-auto w-full max-w-5xl space-y-10 px-4 py-16 sm:px-6 lg:px-8"
      aria-busy="true"
      aria-label="Loading portfolio content"
    >
      <div className="animate-pulse space-y-4">
        <div className="h-5 w-44 rounded-full bg-[var(--bg-subtle)]" />
        <div className="h-10 w-72 rounded-lg bg-[var(--bg-subtle)]" />
        <div className="h-5 w-full max-w-xl rounded bg-[var(--bg-subtle)]" />
      </div>
      <ProjectsSkeleton />
    </div>
  );
}
