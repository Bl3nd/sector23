import "@twinkleplop/theme-github";
import Link from "next/link";

export default function DocsLayout({ children }: LayoutProps<"/docs">) {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col">
      <div className="flex px-4 py-6 sm:px-6 lg:px-8">
        {/* TODO: Add navigation sidebar */}
        {children}
      </div>

      <p className="mb-6 text-center text-sm text-muted-foreground">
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
  );
}
