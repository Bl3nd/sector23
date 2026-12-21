"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Button } from "@/registry/sector23/ui/button";
import { button } from "@/registry/sector23/ui/button/button.styles";
import {
  Tooltip,
  TooltipArrow,
  TooltipPopup,
  TooltipPortal,
  TooltipPositioner,
  TooltipProvider,
  TooltipTrigger,
} from "@/registry/sector23/ui/tooltip";

import type { DocsNavigationLink } from "../_lib/navigation";

interface DocsPagerProps {
  links: DocsNavigationLink[];
}

export function DocsPager({ links }: DocsPagerProps) {
  const pathname = usePathname();
  const currentIndex = links.findIndex((link) => link.href === pathname);

  if (currentIndex === -1) {
    return null;
  }

  const previous = links[currentIndex - 1];
  const next = links[currentIndex + 1];

  return (
    <TooltipProvider>
      <nav aria-label="Page navigation" className="mt-4 flex items-center justify-end gap-1.5">
        <Link
          href={pathname + ".md"}
          target="_blank"
          rel="noopener noreferrer"
          className={button({ variant: "ghost", size: "small" })}
        >
          View in Markdown
        </Link>
        <PagerButton direction="previous" link={previous} />
        <PagerButton direction="next" link={next} />
      </nav>
    </TooltipProvider>
  );
}

interface PagerButtonProps {
  direction: "previous" | "next";
  link?: DocsNavigationLink;
}

function PagerButton({ direction, link }: PagerButtonProps) {
  const Icon = direction === "previous" ? ArrowLeft : ArrowRight;

  if (!link) {
    return (
      <Button
        variant="outline"
        size="icon-small"
        disabled
        aria-label={direction === "previous" ? "No previous page" : "No next page"}
      >
        <Icon />
      </Button>
    );
  }

  const label = direction === "previous" ? `Previous: ${link.title}` : `Next: ${link.title}`;

  return (
    <Tooltip>
      <TooltipTrigger
        aria-label={label}
        render={
          <Link href={link.href} className={button({ variant: "outline", size: "icon-small" })} />
        }
      >
        <Icon />
      </TooltipTrigger>
      <TooltipPortal>
        <TooltipPositioner>
          <TooltipPopup>
            <TooltipArrow />
            {link.title}
          </TooltipPopup>
        </TooltipPositioner>
      </TooltipPortal>
    </Tooltip>
  );
}
