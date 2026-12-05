"use client";

import { Popover as BasePopover } from "@base-ui/react";

import { mergeClassName } from "@/lib/merge-tv";

import { popover } from "./popover.styles";

const createPopoverHandle = BasePopover.createHandle;

type PopoverProps<Payload = unknown> = BasePopover.Root.Props<Payload>;

function Popover<Payload = unknown>(props: PopoverProps<Payload>) {
  return <BasePopover.Root<Payload> {...props} />;
}

type PopoverTriggerProps<Payload = unknown> = BasePopover.Trigger.Props<Payload>;

function PopoverTrigger<Payload = unknown>({ className, ...props }: PopoverTriggerProps<Payload>) {
  return (
    <BasePopover.Trigger<Payload>
      data-slot="popover-trigger"
      className={mergeClassName(popover().trigger(), className)}
      {...props}
    />
  );
}

type PopoverBackdropProps = BasePopover.Backdrop.Props;

function PopoverBackdrop({ className, ...props }: PopoverBackdropProps) {
  return (
    <BasePopover.Backdrop
      data-slot="popover-backdrop"
      className={mergeClassName(popover().backdrop(), className)}
      {...props}
    />
  );
}

type PopoverPortalProps = BasePopover.Portal.Props;

function PopoverPortal({ className, ...props }: PopoverPortalProps) {
  return (
    <BasePopover.Portal
      data-slot="popover-portal"
      className={mergeClassName(popover().portal(), className)}
      {...props}
    />
  );
}

type PopoverPositionerProps = BasePopover.Positioner.Props;

function PopoverPositioner({ className, sideOffset = 8, ...props }: PopoverPositionerProps) {
  return (
    <BasePopover.Positioner
      data-slot="popover-positioner"
      className={mergeClassName(popover().positioner(), className)}
      sideOffset={sideOffset}
      {...props}
    />
  );
}

type PopoverPopupProps = BasePopover.Popup.Props;

function PopoverPopup({ className, ...props }: PopoverPopupProps) {
  return (
    <BasePopover.Popup
      data-slot="popover-popup"
      className={mergeClassName(popover().popup(), className)}
      {...props}
    />
  );
}

type PopoverArrowProps = BasePopover.Arrow.Props;

function PopoverArrow({ className, ...props }: PopoverArrowProps) {
  return (
    <BasePopover.Arrow
      data-slot="popover-arrow"
      className={mergeClassName(popover().arrow(), className)}
      {...props}
    />
  );
}

type PopoverTitleProps = BasePopover.Title.Props;

function PopoverTitle({ className, ...props }: PopoverTitleProps) {
  return (
    <BasePopover.Title
      data-slot="popover-title"
      className={mergeClassName(popover().title(), className)}
      {...props}
    />
  );
}

type PopoverDescriptionProps = BasePopover.Description.Props;

function PopoverDescription({ className, ...props }: PopoverDescriptionProps) {
  return (
    <BasePopover.Description
      data-slot="popover-description"
      className={mergeClassName(popover().description(), className)}
      {...props}
    />
  );
}

type PopoverCloseProps = BasePopover.Close.Props;

function PopoverClose({ className, ...props }: PopoverCloseProps) {
  return (
    <BasePopover.Close
      data-slot="popover-close"
      className={mergeClassName(popover().close(), className)}
      {...props}
    />
  );
}

type PopoverViewportProps = BasePopover.Viewport.Props;

function PopoverViewport({ className, ...props }: PopoverViewportProps) {
  return (
    <BasePopover.Viewport
      data-slot="popover-viewport"
      className={mergeClassName(popover().viewport(), className)}
      {...props}
    />
  );
}

export {
  createPopoverHandle,
  Popover,
  PopoverTrigger,
  PopoverBackdrop,
  PopoverPortal,
  PopoverPositioner,
  PopoverPopup,
  PopoverArrow,
  PopoverTitle,
  PopoverDescription,
  PopoverClose,
  PopoverViewport,
};
