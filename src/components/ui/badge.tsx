import { cn } from "@/lib/cn";

type BadgeVariant = "accent" | "neutral" | "outline";

const variantClasses: Record<BadgeVariant, string> = {
  accent: "bg-accent-subtle text-accent-strong",
  neutral: "bg-surface-sunken text-muted",
  outline: "border border-line-strong text-muted",
};

export function Badge({
  variant = "neutral",
  className,
  children,
  ...props
}: { variant?: BadgeVariant } & React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-label font-medium tracking-[0.14em] uppercase",
        variantClasses[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
