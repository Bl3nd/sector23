import Image from "next/image";
import Link from "next/link";

const linkGroups = [
  {
    title: "Docs",
    links: [
      { href: "/docs/getting-started", title: "Get started" },
      { href: "/#components", title: "Components" },
    ],
  },
  {
    title: "Built with",
    links: [
      { href: "https://base-ui.com", title: "Base UI" },
      { href: "https://tailwindcss.com", title: "Tailwind CSS" },
      { href: "https://www.tailwind-variants.org", title: "tailwind-variants" },
      { href: "https://ui.shadcn.com/docs/registry", title: "shadcn registry" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-7xl flex-col justify-between gap-10 px-4 py-12 sm:flex-row sm:px-6 lg:px-8">
        <div data-reveal="">
          <Image
            src="/Sector23-logo.svg"
            alt="Sector23"
            width={120}
            height={33}
            className="dark:invert"
          />
          <p className="mt-4 max-w-[36ch] text-sm text-muted-foreground">
            React components built on Base UI, delivered as source.
          </p>
        </div>
        <nav
          aria-label="Footer"
          data-reveal=""
          style={{ animationDelay: "120ms" }}
          className="flex gap-16"
        >
          {linkGroups.map((group) => (
            <div key={group.title}>
              <h2 className="text-sm font-medium">{group.title}</h2>
              <ul className="mt-2">
                {group.links.map(({ href, title }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="inline-block rounded-sm py-1 text-sm text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-3 focus-visible:ring-ring/40"
                    >
                      {title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </footer>
  );
}
