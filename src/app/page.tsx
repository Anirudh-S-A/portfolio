import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Introduction } from "@/components/sections/introduction";
import { Learning } from "@/components/sections/learning";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { Terminal } from "@/components/sections/terminal";
import { Writing } from "@/components/sections/writing";
import { Divider } from "@/components/ui/divider";
import { Container } from "@/components/ui/container";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Introduction />
        <Projects />
        <Skills />
        <Experience />
        <About />
        <Learning />
        <Writing />
        <Terminal />
        <Container>
          <Divider label="One more thing" />
        </Container>
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
