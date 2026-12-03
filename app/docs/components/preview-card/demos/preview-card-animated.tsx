"use client";

import type { ReactElement } from "react";

import { ExternalLink } from "lucide-react";

import {
  createPreviewCardHandle,
  PreviewCard,
  PreviewCardArrow,
  PreviewCardPopup,
  PreviewCardPortal,
  PreviewCardPositioner,
  PreviewCardTrigger,
  PreviewCardViewport,
} from "@/registry/sector23/ui/preview-card";

const demoHandle = createPreviewCardHandle<ReactElement>();

export function PreviewCardAnimated() {
  return (
    <>
      <p className="text-sm text-muted-foreground">
        Built with{" "}
        <PreviewCardTrigger
          href="https://base-ui.com"
          target="_blank"
          rel="noopener noreferrer"
          handle={demoHandle}
          payload={
            <div className="flex w-64 flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-medium">Base UI</p>
                <span className="text-xs text-muted-foreground">base-ui.com</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Unstyled UI components for building accessible web apps and design systems.
              </p>
            </div>
          }
        >
          Base UI
          <ExternalLink />
        </PreviewCardTrigger>
        ,{" "}
        <PreviewCardTrigger
          href="https://tailwindcss.com"
          target="_blank"
          rel="noopener noreferrer"
          handle={demoHandle}
          payload={
            <div className="flex w-72 flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-medium">Tailwind CSS</p>
                <span className="text-xs text-muted-foreground">tailwindcss.com</span>
              </div>
              <p className="text-sm text-muted-foreground">
                A utility-first CSS framework packed with classes that can be composed to build any
                design, directly in your markup.
              </p>
            </div>
          }
        >
          Tailwind CSS
          <ExternalLink />
        </PreviewCardTrigger>
        , and{" "}
        <PreviewCardTrigger
          href="https://www.tailwind-variants.org"
          target="_blank"
          rel="noopener noreferrer"
          handle={demoHandle}
          payload={
            <div className="flex w-60 flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-medium">Tailwind Variants</p>
                <span className="text-xs text-muted-foreground">tailwind-variants.org</span>
              </div>
              <p className="text-sm text-muted-foreground">
                The power of Tailwind combined with a first-class variant API.
              </p>
            </div>
          }
        >
          Tailwind Variants
          <ExternalLink />
        </PreviewCardTrigger>
        .
      </p>

      <PreviewCard handle={demoHandle}>
        {({ payload }) => (
          <PreviewCardPortal>
            <PreviewCardPositioner>
              <PreviewCardPopup>
                <PreviewCardArrow />
                <PreviewCardViewport>{payload}</PreviewCardViewport>
              </PreviewCardPopup>
            </PreviewCardPositioner>
          </PreviewCardPortal>
        )}
      </PreviewCard>
    </>
  );
}
