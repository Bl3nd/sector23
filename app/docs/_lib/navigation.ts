import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { cache } from "react";

export interface DocsNavigationLink {
  href: string;
  title: string;
}

export interface DocsNavigationGroup {
  title: string;
  links: DocsNavigationLink[];
}

const FRONTMATTER_TITLE_PATTERN = /^---\r?\n(?:.*\r?\n)*?title:[ \t]*(["']?)(.+?)\1[ \t]*\r?\n/;

/** Builds the docs navigation from the `page.md` files under `app/docs`. */
export const getDocsNavigation = cache(async function getDocsNavigation(): Promise<
  DocsNavigationGroup[]
> {
  const [gettingStarted, components] = await Promise.all([
    readLinks("app/docs", "/docs"),
    readLinks("app/docs/components", "/docs/components"),
  ]);

  return [
    { title: "Getting started", links: gettingStarted },
    { title: "Components", links: components },
  ].filter((group) => group.links.length > 0);
});

/** Lists the pages that are direct children of a route directory, sorted by title. */
async function readLinks(directory: string, baseHref: string): Promise<DocsNavigationLink[]> {
  const root = path.join(process.cwd(), directory);
  const entries = await readdir(root, { withFileTypes: true });

  const links = await Promise.all(
    entries
      // Folders prefixed with an underscore are private and never routable.
      .filter((entry) => entry.isDirectory() && !entry.name.startsWith("_"))
      .map(async ({ name }) => {
        const source = await readPage(path.join(root, name, "page.md"));

        if (source === null) {
          return null;
        }

        const title = source.match(FRONTMATTER_TITLE_PATTERN)?.[2] ?? name;
        return { href: `${baseHref}/${name}`, title };
      }),
  );

  return links.filter((link) => link !== null).sort((a, b) => a.title.localeCompare(b.title, "en"));
}

async function readPage(file: string): Promise<string | null> {
  try {
    return await readFile(file, "utf8");
  } catch (error) {
    // A folder without a page, such as `components`, only groups other routes.
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return null;
    }

    throw error;
  }
}
