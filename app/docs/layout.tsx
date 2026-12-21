import "@twinkleplop/theme-github";
import Link from "next/link";

import { DocsNavigationDrawer, DocsSidebar } from "./_components/docs-navigation";
import { getDocsNavigation } from "./_lib/navigation";

export default async function DocsLayout({ children }: LayoutProps<"/docs">) {
  const groups = await getDocsNavigation();

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col">
      <div className="flex flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:gap-8 lg:px-8">
        <DocsNavigationDrawer groups={groups} />
        <DocsSidebar groups={groups} />
        <div className="flex min-w-0 flex-1 flex-col">
          {children}
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Powered by{" "}
            <Link
              href="https://markdoc.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline"
            >
              Markdoc
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
