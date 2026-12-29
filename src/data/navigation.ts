export type NavItem = {
  label: string;
  /** In-page anchor matching a section id on the homepage. */
  href: string;
  /** Section element id, used for active-state highlighting. */
  sectionId: string;
};

export const navigation: NavItem[] = [
  { label: "Intro", href: "/#introduction", sectionId: "introduction" },
  { label: "Projects", href: "/#projects", sectionId: "projects" },
  { label: "Skills", href: "/#skills", sectionId: "skills" },
  { label: "Experience", href: "/#experience", sectionId: "experience" },
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Learning", href: "/#learning", sectionId: "learning" },
  { label: "Writing", href: "/#writing", sectionId: "writing" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
];
