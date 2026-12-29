import { Container } from "@/components/ui/container";
import { Skeleton } from "@/components/ui/loading";

/** Route loading state for a case study (shown while the segment loads). */
export default function CaseStudyLoading() {
  return (
    <main aria-busy="true" aria-label="Loading case study">
      <Container className="pt-10 lg:pt-16">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="mt-8 h-20 w-3/4 max-w-2xl" />
        <Skeleton className="mt-6 h-5 w-1/2 max-w-lg" />
        <Skeleton className="mt-12 aspect-[16/8] w-full" />
        <div className="mt-14 flex flex-col gap-5">
          <Skeleton className="h-8 w-56" />
          <Skeleton className="h-5 w-full max-w-2xl" />
          <Skeleton className="h-5 w-4/5 max-w-2xl" />
          <Skeleton className="h-5 w-3/5 max-w-2xl" />
        </div>
        <span className="sr-only" role="status">
          Loading case study…
        </span>
      </Container>
    </main>
  );
}
