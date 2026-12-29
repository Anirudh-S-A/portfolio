import type { ComponentType } from "react";

/**
 * Article registry: slug → MDX module loader.
 * Adding an article = add the .mdx file (with frontmatter) + one line here.
 * Metadata itself is read from frontmatter by src/lib/writing.ts.
 */
export const articleLoaders: Record<string, () => Promise<{ default: ComponentType }>> = {
  "how-this-site-is-built": () => import("./how-this-site-is-built.mdx"),
  "notes-on-design-tokens": () => import("./notes-on-design-tokens.mdx"),
};
