import { cn } from "@/lib/cn";

/**
 * Surface card. `interactive` adds a restrained lift + shadow change;
 * keep it only for genuinely clickable cards (pair with a stretched link).
 */
export function Card({
  interactive = false,
  className,
  children,
  ...props
}: { interactive?: boolean } & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-lg border border-line bg-surface p-6 sm:p-7",
        interactive
          ? "shadow-raised transition-[transform,box-shadow,background-color,border-color] duration-(--motion-base) ease-(--ease-standard) hover:-translate-y-1 hover:bg-surface-raised hover:shadow-overlay hover:border-line-strong"
          : "shadow-none",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("flex flex-col gap-2", className)} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn("font-display text-h3 font-medium tracking-tight text-foreground", className)}
      {...props}
    >
      {children}
    </h3>
  );
}

export function CardContent({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("mt-3 text-body text-muted", className)} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("mt-6 flex flex-wrap items-center gap-3", className)} {...props}>
      {children}
    </div>
  );
}
