"use client";

import { useState } from "react";
import { useToast } from "@/components/interactions/toast";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import {
  sanitiseContactInput,
  validateContact,
  type ContactFieldErrors,
  type ContactInput,
  type ContactResponse,
} from "@/lib/contact";
import { cn } from "@/lib/cn";
import { profile } from "@/data/profile";

type FieldName = "name" | "email" | "subject" | "message";

const emptyInput: ContactInput = { name: "", email: "", subject: "", message: "", website: "" };

const fieldClasses = (hasError: boolean) =>
  cn(
    "mt-2 w-full rounded-md border bg-background px-4 py-3 text-body text-foreground placeholder:text-faint",
    "transition-[border-color] duration-(--motion-fast) ease-(--ease-standard)",
    hasError ? "border-accent" : "border-line-strong hover:border-line-strong focus:border-accent",
  );

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-2 text-small font-medium text-accent-strong">
      {message}
    </p>
  );
}

/**
 * Contact form: client validation first (shared rules with the server),
 * then POST /api/contact. Handles loading, per-field server errors,
 * delivery failures, spam honeypot, and success/accepted feedback.
 */
export function ContactForm() {
  const [values, setValues] = useState<ContactInput>(emptyInput);
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "accepted-undelivered">(
    "idle",
  );
  const { toast } = useToast();

  const set = (field: FieldName, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setFormError(null);

    const input = sanitiseContactInput(values);
    const clientErrors = validateContact(input);
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) {
      document.getElementById(`contact-${Object.keys(clientErrors)[0]}`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const data = (await response.json()) as ContactResponse;

      if (data.ok) {
        if (data.delivered) {
          setStatus("sent");
          toast("Message sent", "Thanks — expect a human reply.");
        } else {
          setStatus("accepted-undelivered");
          toast(
            "Message accepted",
            `No delivery channel is configured yet — fastest route is ${profile.email}.`,
          );
        }
        setValues(emptyInput);
        setErrors({});
        return;
      }

      setStatus("idle");
      setErrors(data.errors);
      if (data.formError) setFormError(data.formError);
      const firstField = Object.keys(data.errors)[0];
      if (firstField) document.getElementById(`contact-${firstField}`)?.focus();
    } catch {
      setStatus("idle");
      setFormError(`Something went wrong sending that. Please email ${profile.email} directly.`);
    }
  };

  const sending = status === "sending";

  return (
    <Reveal delay={120}>
      <form
        onSubmit={onSubmit}
        noValidate
        aria-describedby="contact-form-note"
        className="rounded-xl border border-line bg-surface p-6 shadow-raised sm:p-8 lg:p-10"
      >
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="font-mono text-label tracking-[0.14em] text-muted uppercase"
            >
              Name *
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={(e) => set("name", e.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              className={fieldClasses(Boolean(errors.name))}
              placeholder="Your name"
            />
            <FieldError id="contact-name-error" message={errors.name} />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="font-mono text-label tracking-[0.14em] text-muted uppercase"
            >
              Email *
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(e) => set("email", e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              className={fieldClasses(Boolean(errors.email))}
              placeholder="you@example.com"
            />
            <FieldError id="contact-email-error" message={errors.email} />
          </div>
        </div>

        <div className="mt-6">
          <label
            htmlFor="contact-subject"
            className="font-mono text-label tracking-[0.14em] text-muted uppercase"
          >
            Subject *
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            value={values.subject}
            onChange={(e) => set("subject", e.target.value)}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? "contact-subject-error" : undefined}
            className={fieldClasses(Boolean(errors.subject))}
            placeholder="A role, a project, a question…"
          />
          <FieldError id="contact-subject-error" message={errors.subject} />
        </div>

        <div className="mt-6">
          <label
            htmlFor="contact-message"
            className="font-mono text-label tracking-[0.14em] text-muted uppercase"
          >
            Message *
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            value={values.message}
            onChange={(e) => set("message", e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            className={cn(fieldClasses(Boolean(errors.message)), "resize-y")}
            placeholder="Write like a human — context helps more than polish."
          />
          <FieldError id="contact-message-error" message={errors.message} />
        </div>

        {/* Honeypot: hidden from humans, irresistible to naive bots. */}
        <div className="hidden" aria-hidden="true">
          <label>
            Website (leave blank)
            <input
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={values.website ?? ""}
              onChange={(e) => setValues((c) => ({ ...c, website: e.target.value }))}
            />
          </label>
        </div>

        {formError ? (
          <p
            role="alert"
            className="mt-6 rounded-md border border-accent bg-accent-subtle px-4 py-3 text-small font-medium text-accent-strong"
          >
            {formError}
          </p>
        ) : null}

        {status === "sent" ? (
          <p
            role="status"
            className="mt-6 rounded-md border border-line-strong bg-surface-sunken px-4 py-3 text-small text-foreground"
          >
            ✓ Message sent. Thank you — expect a human reply.
          </p>
        ) : null}
        {status === "accepted-undelivered" ? (
          <p
            role="status"
            className="mt-6 rounded-md border border-line-strong bg-surface-sunken px-4 py-3 text-small text-foreground"
          >
            ✓ Message validated and accepted by the form endpoint. No delivery webhook is configured
            yet, so for a guaranteed reply please also email{" "}
            <a
              className="font-medium text-accent-strong underline underline-offset-4"
              href={`mailto:${profile.email}`}
            >
              {profile.email}
            </a>
            .
          </p>
        ) : null}

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button type="submit" size="lg" loading={sending}>
            {sending ? "Sending…" : "Send message"}
          </Button>
          <p id="contact-form-note" className="font-mono text-caption text-faint">
            Validated client + server · honeypot + rate-limited · no account needed
          </p>
        </div>
      </form>
    </Reveal>
  );
}
