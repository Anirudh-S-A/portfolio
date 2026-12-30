import { Magnetic } from "@/components/interactions/magnetic";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { ArrowLink } from "@/components/ui/link";
import { profile } from "@/data/profile";
import { CopyEmailButton } from "./copy-email-button";
import { ContactForm } from "./contact-form";

/**
 * Contact call-to-action — the warmest surface on the page: an
 * accent-tinted panel with oversized type, a mailto primary action,
 * a copy-to-clipboard secondary, and the social index.
 */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-24 py-20 lg:py-28">
      <Container>
        <Reveal>
          <div className="rounded-xl border border-line bg-accent-subtle px-6 py-12 text-center sm:px-12 lg:py-16">
            <p className="font-mono text-label tracking-[0.14em] text-accent-strong uppercase">
              08 — Contact
            </p>
            <h2
              id="contact-heading"
              className="mx-auto mt-6 max-w-3xl font-display text-display font-medium text-foreground"
            >
              {profile.contact.headingLead}{" "}
              <em className="font-light text-accent-strong italic">
                {profile.contact.headingAccent}
              </em>
            </h2>
            <p className="mx-auto mt-6 max-w-prose text-body-lg text-muted">
              {profile.contact.body}
            </p>

            <p className="mt-8 font-mono text-body text-foreground">{profile.email}</p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
              <Magnetic strength={0.2}>
                <Button href={`mailto:${profile.email}`} size="lg">
                  Email me
                </Button>
              </Magnetic>
              <CopyEmailButton email={profile.email} />
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-line pt-8">
              {profile.socials.map((social) => (
                <ArrowLink
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label}${social.note ? ` (${social.note})` : ""}`}
                >
                  {social.label}
                </ArrowLink>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-6">
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
