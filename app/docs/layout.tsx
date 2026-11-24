import "@twinkleplop/theme-github";

export default function DocsLayout({ children }: LayoutProps<"/docs">) {
  return (
    <div className="mx-auto flex w-full max-w-7xl gap-8 px-4 py-6 sm:px-6 lg:px-8">
      {/* TODO: Add navigation sidebar */}
      {children}
    </div>
  );
}
