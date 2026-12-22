import Link from "next/link";

import { PackageManagerCommand } from "@/app/components/package-manager-command";
import { button } from "@/registry/sector23/ui/button/button.styles";

import { SectorMark } from "./sector-mark";

const INSTALL_COMMAND = "npx shadcn@latest add @sector23/button";

interface HeroProps {
  componentCount: number;
}

export function Hero({ componentCount }: HeroProps) {
  return (
    <section className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 md:grid-cols-[1fr_auto] md:py-24 lg:px-8 lg:py-28">
      <div className="min-w-0">
        <h1 className="max-w-[13ch] font-serif text-5xl leading-[1.02] font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl">
          React components built on Base UI
        </h1>
        <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-pretty text-muted-foreground">
          Sector23 is a shadcn registry of {componentCount} components styled with Tailwind CSS and{" "}
          <span className="whitespace-nowrap">tailwind-variants</span>. Add the ones you need, then
          edit the source however you like.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/docs/getting-started" className={button({ size: "large" })}>
            Get started
          </Link>
          <Link href="#components" className={button({ variant: "outline", size: "large" })}>
            See the components
          </Link>
        </div>
        <PackageManagerCommand command={INSTALL_COMMAND} className="mt-8 mb-0 w-full max-w-lg" />
      </div>
      <SectorMark className="hidden overflow-visible md:block md:w-56 lg:w-80 xl:w-96" />
    </section>
  );
}
