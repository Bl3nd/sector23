import "@twinkleplop/theme-github";
import { TableOfContents } from "./_components/table-of-contents";

export default function DocsLayout({ children }: LayoutProps<"/docs">) {
  return (
    <div className="mx-auto flex w-full max-w-7xl gap-8 px-4 py-6 sm:px-6 lg:px-8">
      {/* TODO: Add navigation sidebar */}
      <main id="docs-content" className="min-w-0 flex-1">
        {children}
      </main>
      <TableOfContents />
    </div>
  );
}
