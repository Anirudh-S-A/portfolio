"use client";

import { useEffect, useRef, useState } from "react";
import { useToast } from "@/components/interactions/toast";
import { Button } from "@/components/ui/button";

type CopyState = "idle" | "working" | "copied" | "failed";

/** Copies the contact email to the clipboard; loading, success, and failure feedback included. */
export function CopyEmailButton({ email }: { email: string }) {
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef<number | undefined>(undefined);
  const { toast } = useToast();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const scheduleReset = () => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2500);
  };

  const onCopy = async () => {
    setState("working");
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
      toast("Email copied", email);
    } catch {
      setState("failed");
      toast("Copy failed", `Copy it manually: ${email}`);
    }
    scheduleReset();
  };

  return (
    <>
      <Button
        type="button"
        variant="outline"
        size="lg"
        onClick={onCopy}
        loading={state === "working"}
        aria-live="polite"
      >
        {state === "copied" ? "Copied ✓" : state === "working" ? "Copying…" : "Copy email address"}
      </Button>
      <span role="status" className="sr-only">
        {state === "copied"
          ? `Email address ${email} copied to clipboard.`
          : state === "failed"
            ? `Copy failed. The email address is ${email}.`
            : ""}
      </span>
    </>
  );
}
