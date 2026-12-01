"use client";

import type { ReactNode } from "react";

import { Bold, Italic, Underline } from "lucide-react";

import { Toggle } from "@/registry/sector23/ui/toggle";
import { ToggleGroup } from "@/registry/sector23/ui/toggle-group";
import {
  createTooltipHandle,
  Tooltip,
  TooltipArrow,
  TooltipPopup,
  TooltipPortal,
  TooltipPositioner,
  TooltipProvider,
  TooltipTrigger,
  TooltipViewport,
} from "@/registry/sector23/ui/tooltip";

const demoHandle = createTooltipHandle<ReactNode>();

export function TooltipAnimated() {
  return (
    <TooltipProvider>
      <ToggleGroup className="gap-0 *:data-slot:border-transparent">
        <TooltipTrigger
          render={<Toggle size="icon-medium" />}
          handle={demoHandle}
          payload="Bold"
          aria-label="Bold"
        >
          <Bold />
        </TooltipTrigger>
        <TooltipTrigger
          render={<Toggle size="icon-medium" />}
          handle={demoHandle}
          payload="Italicize selection"
          aria-label="Italicize selection"
        >
          <Italic />
        </TooltipTrigger>
        <TooltipTrigger
          render={<Toggle size="icon-medium" />}
          handle={demoHandle}
          payload="Underline"
          aria-label="Underline"
        >
          <Underline />
        </TooltipTrigger>
      </ToggleGroup>

      <Tooltip handle={demoHandle}>
        {({ payload }) => (
          <TooltipPortal>
            <TooltipPositioner>
              <TooltipPopup>
                <TooltipArrow />
                <TooltipViewport>{payload}</TooltipViewport>
              </TooltipPopup>
            </TooltipPositioner>
          </TooltipPortal>
        )}
      </Tooltip>
    </TooltipProvider>
  );
}
