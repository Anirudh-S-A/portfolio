import Link from "next/link";
import { ResumeDownloadLink } from "@/components/interactions/resume-download-link";
import { Container } from "@/components/ui/container";
import { Divider } from "@/components/ui/divider";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";

/** Site footer: oversized wordmark, section/social columns, legal line. */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="pb-10">
      <Container>
        <Divider />
        <div className="grid gap-10 pt-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-h1 font-medium tracking-tight">
              {profile.name}
              <span aria-hidden="true" className="text-accent">
                .
              </span>
            </p>
            <p className="mt-3 max-w-sm text-body text-muted">
              {profile.role} — based in {profile.location}.
            </p>
          </div>

          <nav aria-label="Footer sections">
            <p className="font-mono text-label tracking-[0.14em] text-faint uppercase">Index</p>
            <ul className="mt-4 flex flex-col gap-2.5 text-body">
              {navigation.map((item) => (
                <li key={item.sectionId}>
                  <a
                    href={item.href}
                    className="text-muted underline-offset-4 transition-colors duration-(--motion-fast) hover:text-foreground hover:underline hover:decoration-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-label tracking-[0.14em] text-faint uppercase">Elsewhere</p>
            <ul className="mt-4 flex flex-col gap-2.5 text-body">
              {profile.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label}${social.note ? ` (${social.note})` : ""}`}
                    className="text-muted underline-offset-4 transition-colors duration-(--motion-fast) hover:text-foreground hover:underline hover:decoration-accent"
                  >
                    {social.label} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
              <li>
                <ResumeDownloadLink />
              </li>
              <li>
                <a
                  href="/style-guide"
                  className="text-muted underline-offset-4 transition-colors duration-(--motion-fast) hover:text-foreground hover:underline hover:decoration-accent"
                >
                  Style guide
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 font-mono text-caption text-faint">
          <p>
            © {year} {profile.name}. Set in Fraunces &amp; Archivo.
          </p>
          <Link
            href="/#top"
            className="inline-flex items-center gap-2 uppercase transition-colors duration-(--motion-fast) hover:text-foreground"
          >
            Back to top <span aria-hidden="true">↑</span>
          </Link>
        </div>
      </Container>
    </footer>
  );
}
