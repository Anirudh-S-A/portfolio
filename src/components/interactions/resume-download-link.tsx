"use client";

import { useToast } from "./toast";
import { downloadResume } from "@/lib/resume";
import { cn } from "@/lib/cn";

/** Résumé download link with missing-file handling (toast instead of a 404). */
export function ResumeDownloadLink({ className }: { className?: string }) {
  const { toast } = useToast();

  const onClick = async (event: React.MouseEvent) => {
    event.preventDefault();
    const result = await downloadResume();
    if (result.ok) {
      toast("Résumé download started");
    } else {
      toast("Résumé unavailable", result.reason);
    }
  };

  return (
    <a
      href="#resume"
      onClick={onClick}
      className={cn(
        "text-muted underline-offset-4 transition-colors duration-(--motion-fast) hover:text-foreground hover:underline hover:decoration-accent",
        className,
      )}
    >
      Résumé (PDF) <span aria-hidden="true">↓</span>
    </a>
  );
}
