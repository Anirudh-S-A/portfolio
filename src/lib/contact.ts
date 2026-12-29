/**
 * Shared contact-form contract: validation rules used identically by the
 * client form and the server route handler, plus the wire types.
 * Pure + dependency-free so it can be unit-tested with plain Node.
 */

export type ContactInput = {
  name: string;
  email: string;
  subject: string;
  message: string;
  /** Honeypot — humans never see or fill this field. */
  website?: string;
};

export type ContactFieldErrors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

export type ContactResponse =
  { ok: true; delivered: boolean } | { ok: false; errors: ContactFieldErrors; formError?: string };

export const CONTACT_LIMITS = {
  name: { min: 2, max: 80 },
  email: { max: 254 },
  subject: { min: 3, max: 120 },
  message: { min: 10, max: 5000 },
} as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function clean(value: unknown): string {
  return typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "";
}

/** Normalise unknown input (e.g. parsed JSON) into a ContactInput. */
export function sanitiseContactInput(raw: unknown): ContactInput {
  const obj = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  return {
    // Message keeps its line breaks; single-line fields collapse whitespace.
    name: clean(obj.name),
    email: clean(obj.email).toLowerCase(),
    subject: clean(obj.subject),
    message: typeof obj.message === "string" ? obj.message.replace(/\r\n/g, "\n").trim() : "",
    website: typeof obj.website === "string" ? obj.website : "",
  };
}

/** Returns field errors (empty object = valid). Shared client + server. */
export function validateContact(input: ContactInput): ContactFieldErrors {
  const errors: ContactFieldErrors = {};

  if (input.name.length < CONTACT_LIMITS.name.min) {
    errors.name = `Please enter your name (at least ${CONTACT_LIMITS.name.min} characters).`;
  } else if (input.name.length > CONTACT_LIMITS.name.max) {
    errors.name = `Name must be ${CONTACT_LIMITS.name.max} characters or fewer.`;
  }

  if (!input.email) {
    errors.email = "Please enter your email address.";
  } else if (input.email.length > CONTACT_LIMITS.email.max || !EMAIL_RE.test(input.email)) {
    errors.email = "That email address doesn't look valid.";
  }

  if (input.subject.length < CONTACT_LIMITS.subject.min) {
    errors.subject = `Please add a subject (at least ${CONTACT_LIMITS.subject.min} characters).`;
  } else if (input.subject.length > CONTACT_LIMITS.subject.max) {
    errors.subject = `Subject must be ${CONTACT_LIMITS.subject.max} characters or fewer.`;
  }

  if (input.message.length < CONTACT_LIMITS.message.min) {
    errors.message = `Please write a little more (at least ${CONTACT_LIMITS.message.min} characters).`;
  } else if (input.message.length > CONTACT_LIMITS.message.max) {
    errors.message = `Message must be ${CONTACT_LIMITS.message.max} characters or fewer.`;
  }

  return errors;
}

export function isValidContact(input: ContactInput): boolean {
  return Object.keys(validateContact(input)).length === 0;
}
