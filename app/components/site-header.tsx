import Image from "next/image";
import Link from "next/link";

import { getDocsNavigation } from "@/app/docs/_lib/navigation";

import type { HeaderNavLink } from "./site-header-nav";

import { SiteHeaderNav, ThemeToggle } from "./site-header-nav";

export async function SiteHeader() {
  const groups = await getDocsNavigation();
  const gettingStartedHref =
    groups.find((group) => group.title === "Getting started")?.links[0]?.href ??
    "/docs/getting-started";
  const firstComponentHref = groups.find((group) => group.title === "Components")?.links[0]?.href;

  const links: HeaderNavLink[] = [
    {
      href: gettingStartedHref,
      title: "Get started",
      matchPrefix: gettingStartedHref,
    },
    ...(firstComponentHref
      ? [
          {
            href: firstComponentHref,
            title: "Components",
            matchPrefix: "/docs/components",
          },
        ]
      : []),
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/80 backdrop-blur-md supports-backdrop-filter:bg-background/60">
      <div className="mx-auto flex h-(--header-height) w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="rounded-md font-serif text-lg font-bold tracking-tight text-foreground transition-[color,box-shadow] outline-none hover:text-foreground/80 focus-visible:ring-3 focus-visible:ring-ring/40"
          >
            <Image
              src="/Sector23-logo.svg"
              alt="Sector23"
              width={100}
              height={100}
              className="dark:invert"
            />
          </Link>
          <SiteHeaderNav links={links} />
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
