import type { ReactNode } from "react";

import Link from "next/link";

import type { DocsNavigationLink } from "@/app/docs/_lib/navigation";

import { CheckboxGroupDefault } from "@/app/docs/components/checkbox-group/demos/checkbox-group-default";
import { DialogDefault } from "@/app/docs/components/dialog/demos/dialog-default";
import { MenuDefault } from "@/app/docs/components/menu/demos/menu-default";
import { MeterDefault } from "@/app/docs/components/meter/demos/meter-default";
import { OTPFieldDefault } from "@/app/docs/components/otp-field/demos/otp-field-default";
import { SliderDefault } from "@/app/docs/components/slider/demos/slider-default";
import { TabsDefault } from "@/app/docs/components/tabs/demos/tabs-default";
import { ToggleGroupDefault } from "@/app/docs/components/toggle-group/demos/toggle-group-default";
import { TooltipDefault } from "@/app/docs/components/tooltip/demos/tooltip-default";

import { InviteForm } from "./invite-form";

interface ComponentPreviewProps {
  components: DocsNavigationLink[];
}

export function ComponentPreview({ components }: ComponentPreviewProps) {
  return (
    <section
      id="components"
      aria-labelledby="components-heading"
      className="scroll-mt-(--header-height) border-t border-border bg-muted/40"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <h2
          id="components-heading"
          data-reveal=""
          className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          Try them here
        </h2>
        <p
          data-reveal=""
          style={{ animationDelay: "90ms" }}
          className="mt-3 max-w-[60ch] text-pretty text-muted-foreground"
        >
          Everything below is the real component, so you can click, type, and tab through it.
        </p>

        <div
          data-reveal=""
          className="mt-10 grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3"
        >
          <PreviewCell delay={160} className="md:row-span-2">
            <InviteForm />
          </PreviewCell>
          <PreviewCell delay={280} className="lg:col-span-2 [&_[data-slot=tabs]>div]:max-w-none">
            <TabsDefault />
          </PreviewCell>
          <PreviewCell delay={120}>
            <OTPFieldDefault />
          </PreviewCell>
          <PreviewCell delay={210}>
            <SliderDefault />
          </PreviewCell>
          <PreviewCell>
            <CheckboxGroupDefault />
          </PreviewCell>
          <PreviewCell delay={90}>
            <div className="flex flex-col items-start gap-4">
              <div className="flex items-center gap-3">
                <DialogDefault />
                <MenuDefault />
                <TooltipDefault />
              </div>
              <ToggleGroupDefault />
            </div>
          </PreviewCell>
          <PreviewCell delay={180}>
            <MeterDefault />
          </PreviewCell>
        </div>

        <h3 data-reveal="" className="mt-16 text-lg font-medium">
          All {components.length} components
        </h3>
        <ul
          data-reveal=""
          style={{ animationDelay: "90ms" }}
          className="mt-4 columns-2 gap-x-8 sm:columns-3 lg:columns-5"
        >
          {components.map(({ href, title }) => (
            <li key={href} className="break-inside-avoid">
              <Link
                href={href}
                className="inline-block rounded-sm py-1.5 text-sm text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-3 focus-visible:ring-ring/40"
              >
                {title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

interface PreviewCellProps {
  /** Milliseconds to hold back the reveal, so neighboring cells settle one after another. */
  delay?: number;
  className?: string;
  children: ReactNode;
}

function PreviewCell({ delay = 0, className = "", children }: PreviewCellProps) {
  return (
    <div className={`flex min-w-0 flex-col justify-center bg-background p-6 sm:p-8 ${className}`}>
      <div data-reveal="" style={{ animationDelay: `${delay}ms` }}>
        {children}
      </div>
    </div>
  );
}
