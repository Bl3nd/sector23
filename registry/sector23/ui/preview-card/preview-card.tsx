"use client";

import { PreviewCard as BasePreviewCard } from "@base-ui/react";

import { mergeClassName } from "@/lib/merge-tv";

import { previewCard } from "./preview-card.styles";

const createPreviewCardHandle = BasePreviewCard.createHandle;

type PreviewCardProps<Payload = unknown> = BasePreviewCard.Root.Props<Payload>;

function PreviewCard<Payload = unknown>(props: PreviewCardProps<Payload>) {
  return <BasePreviewCard.Root<Payload> {...props} />;
}

type PreviewCardTriggerProps<Payload = unknown> = BasePreviewCard.Trigger.Props<Payload>;

function PreviewCardTrigger<Payload = unknown>({
  className,
  ...props
}: PreviewCardTriggerProps<Payload>) {
  return (
    <BasePreviewCard.Trigger<Payload>
      data-slot="preview-card-trigger"
      className={mergeClassName(previewCard().trigger(), className)}
      {...props}
    />
  );
}

type PreviewCardPortalProps = BasePreviewCard.Portal.Props;

function PreviewCardPortal({ className, ...props }: PreviewCardPortalProps) {
  return (
    <BasePreviewCard.Portal
      data-slot="preview-card-portal"
      className={mergeClassName(previewCard().portal(), className)}
      {...props}
    />
  );
}

type PreviewCardBackdropProps = BasePreviewCard.Backdrop.Props;

function PreviewCardBackdrop({ className, ...props }: PreviewCardBackdropProps) {
  return (
    <BasePreviewCard.Backdrop
      data-slot="preview-card-backdrop"
      className={mergeClassName(previewCard().backdrop(), className)}
      {...props}
    />
  );
}

type PreviewCardPositionerProps = BasePreviewCard.Positioner.Props;

function PreviewCardPositioner({
  className,
  sideOffset = 8,
  ...props
}: PreviewCardPositionerProps) {
  return (
    <BasePreviewCard.Positioner
      data-slot="preview-card-positioner"
      className={mergeClassName(previewCard().positioner(), className)}
      sideOffset={sideOffset}
      {...props}
    />
  );
}

type PreviewCardPopupProps = BasePreviewCard.Popup.Props;

function PreviewCardPopup({ className, ...props }: PreviewCardPopupProps) {
  return (
    <BasePreviewCard.Popup
      data-slot="preview-card-popup"
      className={mergeClassName(previewCard().popup(), className)}
      {...props}
    />
  );
}

type PreviewCardViewportProps = BasePreviewCard.Viewport.Props;

function PreviewCardViewport({ className, ...props }: PreviewCardViewportProps) {
  return (
    <BasePreviewCard.Viewport
      data-slot="preview-card-viewport"
      className={mergeClassName(previewCard().viewport(), className)}
      {...props}
    />
  );
}

type PreviewCardArrowProps = BasePreviewCard.Arrow.Props;

function PreviewCardArrow({ className, ...props }: PreviewCardArrowProps) {
  return (
    <BasePreviewCard.Arrow
      data-slot="preview-card-arrow"
      className={mergeClassName(previewCard().arrow(), className)}
      {...props}
    />
  );
}

export {
  createPreviewCardHandle,
  PreviewCard,
  PreviewCardTrigger,
  PreviewCardPortal,
  PreviewCardBackdrop,
  PreviewCardPositioner,
  PreviewCardPopup,
  PreviewCardViewport,
  PreviewCardArrow,
};
