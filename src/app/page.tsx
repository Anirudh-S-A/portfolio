import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { GitHubActivity } from "@/components/sections/github-activity";
import { Hero } from "@/components/sections/hero";
import { Introduction } from "@/components/sections/introduction";
import { Learning } from "@/components/sections/learning";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { Terminal } from "@/components/sections/terminal";
import { Writing } from "@/components/sections/writing";
import { Divider } from "@/components/ui/divider";
import { Container } from "@/components/ui/container";
import { JsonLd } from "@/components/seo/json-ld";
import { profile } from "@/data/profile";
import { absoluteUrl } from "@/lib/site";

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: profile.name,
          jobTitle: profile.role,
          email: `mailto:${profile.email}`,
          url: absoluteUrl("/"),
          address: profile.location,
          sameAs: profile.socials.map((s) => s.href),
        }}
      />
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <Introduction />
        <Projects />
        <Skills />
        <Experience />
        <About />
        <Learning />
        <Writing />
        <Terminal />
        <GitHubActivity />
        <Container>
          <Divider label="One more thing" />
        </Container>
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
