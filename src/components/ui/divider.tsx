import { cn } from "@/lib/cn";

/** Hairline rule. With a label, the label sits on the line (mono, uppercase). */
export function Divider({ label, className }: { label?: string; className?: string }) {
  if (!label) {
    return <hr aria-hidden="true" className={cn("border-0 border-t border-line", className)} />;
  }

  return (
    <div className={cn("flex items-center gap-4", className)} role="separator" aria-label={label}>
      <span aria-hidden="true" className="h-px flex-1 bg-line" />
      <span className="font-mono text-label tracking-[0.14em] text-faint uppercase">{label}</span>
      <span aria-hidden="true" className="h-px flex-1 bg-line" />
    </div>
  );
}
