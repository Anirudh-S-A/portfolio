import { cn } from "@/lib/cn";

/** Page container: capped measure with a fluid gutter. Mobile-first. */
export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={cn("mx-auto w-full max-w-[80rem] px-gutter", className)}>{children}</div>;
}
