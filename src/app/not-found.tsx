import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ArrowLink } from "@/components/ui/link";

export const metadata: Metadata = {
  title: "404 — Page not found",
  description: "That coordinate isn't on the map. Head back to the index or browse the projects.",
};

export default function NotFound() {
  return (
    <main id="main-content" className="flex min-h-[70vh] flex-col">
      <Container className="flex flex-1 flex-col items-start justify-center gap-7 py-24">
        <p className="font-mono text-label tracking-[0.14em] text-accent-strong uppercase">
          Error 404 — Off the index
        </p>
        <h1 className="font-display text-display font-medium text-foreground">
          That coordinate{" "}
          <em className="font-light text-accent-strong italic">isn&apos;t mapped.</em>
        </h1>
        <p className="max-w-prose text-body-lg text-muted">
          The page you&apos;re looking for has moved, been renamed, or never existed. The index and
          the project explorer are one click away.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <Button href="/" size="lg">
            Back to the index
          </Button>
          <ArrowLink href="/projects">Browse projects</ArrowLink>
        </div>
      </Container>
    </main>
  );
}
