import { Container } from "@/components/ui/container";
import { Skeleton } from "@/components/ui/loading";

/** Route loading state for /projects (shown while the segment loads). */
export default function ProjectsLoading() {
  return (
    <main aria-busy="true" aria-label="Loading projects">
      <Container className="pt-14 lg:pt-20">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="mt-6 h-20 w-2/3 max-w-xl" />
        <Skeleton className="mt-6 h-5 w-1/2 max-w-md" />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="flex flex-col gap-4 rounded-lg border border-line bg-surface p-6"
            >
              <Skeleton className="aspect-[16/9] w-full" />
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-7 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          ))}
        </div>
        <span className="sr-only" role="status">
          Loading projects…
        </span>
      </Container>
    </main>
  );
}
