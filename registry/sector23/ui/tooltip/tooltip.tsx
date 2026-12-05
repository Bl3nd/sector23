"use client";

import { Tooltip as BaseTooltip } from "@base-ui/react";

import { mergeClassName } from "@/lib/merge-tv";

import { tooltip } from "./tooltip.styles";

const createTooltipHandle = BaseTooltip.createHandle;

type TooltipProviderProps = BaseTooltip.Provider.Props;

function TooltipProvider(props: TooltipProviderProps) {
  return <BaseTooltip.Provider {...props} />;
}

type TooltipProps<Payload = unknown> = BaseTooltip.Root.Props<Payload>;

function Tooltip<Payload = unknown>(props: TooltipProps<Payload>) {
  return <BaseTooltip.Root<Payload> {...props} />;
}

type TooltipTriggerProps<Payload = unknown> = BaseTooltip.Trigger.Props<Payload>;

function TooltipTrigger<Payload = unknown>({ className, ...props }: TooltipTriggerProps<Payload>) {
  return (
    <BaseTooltip.Trigger<Payload>
      data-slot="tooltip-trigger"
      className={mergeClassName(tooltip().trigger(), className)}
      {...props}
    />
  );
}

type TooltipPortalProps = BaseTooltip.Portal.Props;

function TooltipPortal({ className, ...props }: TooltipPortalProps) {
  return (
    <BaseTooltip.Portal
      data-slot="tooltip-portal"
      className={mergeClassName(tooltip().portal(), className)}
      {...props}
    />
  );
}

type TooltipPositionerProps = BaseTooltip.Positioner.Props;

function TooltipPositioner({ className, sideOffset = 8, ...props }: TooltipPositionerProps) {
  return (
    <BaseTooltip.Positioner
      data-slot="tooltip-positioner"
      className={mergeClassName(tooltip().positioner(), className)}
      sideOffset={sideOffset}
      {...props}
    />
  );
}

type TooltipPopupProps = BaseTooltip.Popup.Props;

function TooltipPopup({ className, ...props }: TooltipPopupProps) {
  return (
    <BaseTooltip.Popup
      data-slot="tooltip-popup"
      className={mergeClassName(tooltip().popup(), className)}
      {...props}
    />
  );
}

type TooltipArrowProps = BaseTooltip.Arrow.Props;

function TooltipArrow({ className, ...props }: TooltipArrowProps) {
  return (
    <BaseTooltip.Arrow
      data-slot="tooltip-arrow"
      className={mergeClassName(tooltip().arrow(), className)}
      {...props}
    />
  );
}

type TooltipViewportProps = BaseTooltip.Viewport.Props;

function TooltipViewport({ className, ...props }: TooltipViewportProps) {
  return (
    <BaseTooltip.Viewport
      data-slot="tooltip-viewport"
      className={mergeClassName(tooltip().viewport(), className)}
      {...props}
    />
  );
}

export {
  createTooltipHandle,
  TooltipProvider,
  Tooltip,
  TooltipTrigger,
  TooltipPortal,
  TooltipPositioner,
  TooltipPopup,
  TooltipArrow,
  TooltipViewport,
};
