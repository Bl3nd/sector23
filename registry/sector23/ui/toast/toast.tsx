"use client";

import { mergeProps, useRender } from "@base-ui/react";
import { Toast as BaseToast } from "@base-ui/react";

import { mergeClassName } from "@/lib/merge-tv";

import { toast } from "./toast.styles";

const useToastManager = BaseToast.useToastManager;
const createToastManager = BaseToast.createToastManager;

type ToastProviderProps = BaseToast.Provider.Props;

function ToastProvider(props: ToastProviderProps) {
  return <BaseToast.Provider {...props} />;
}

type ToastPortalProps = BaseToast.Portal.Props;

function ToastPortal({ className, ...props }: ToastPortalProps) {
  return (
    <BaseToast.Portal
      data-slot="toast-portal"
      className={mergeClassName(toast().portal(), className)}
      {...props}
    />
  );
}

type ToastViewportProps = BaseToast.Viewport.Props;

function ToastViewport({ className, ...props }: ToastViewportProps) {
  return (
    <BaseToast.Viewport
      data-slot="toast-viewport"
      className={mergeClassName(toast().viewport(), className)}
      {...props}
    />
  );
}

type ToastProps = BaseToast.Root.Props;

function Toast({ className, swipeDirection = ["down", "right"], ...props }: ToastProps) {
  return (
    <BaseToast.Root
      data-slot="toast"
      data-position={swipeDirection}
      className={mergeClassName(toast().root(), className)}
      swipeDirection={swipeDirection}
      {...props}
    />
  );
}

type ToastContentProps = BaseToast.Content.Props;

function ToastContent({ className, ...props }: ToastContentProps) {
  return (
    <BaseToast.Content
      data-slot="toast-content"
      className={mergeClassName(toast().content(), className)}
      {...props}
    />
  );
}

type ToastHeaderProps = useRender.ComponentProps<"div">;

function ToastHeader({ className, render, ...props }: ToastHeaderProps) {
  const defaultProps = {
    className: toast().header({ className }),
    "data-slot": "toast-header",
  };

  const element = useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(defaultProps, props),
  });

  return element;
}

type ToastTitleProps = BaseToast.Title.Props;

function ToastTitle({ className, ...props }: ToastTitleProps) {
  return (
    <BaseToast.Title
      data-slot="toast-title"
      className={mergeClassName(toast().title(), className)}
      {...props}
    />
  );
}

type ToastDescriptionProps = BaseToast.Description.Props;

function ToastDescription({ className, ...props }: ToastDescriptionProps) {
  return (
    <BaseToast.Description
      data-slot="toast-description"
      className={mergeClassName(toast().description(), className)}
      {...props}
    />
  );
}

type ToastActionProps = BaseToast.Action.Props;

function ToastAction({ className, ...props }: ToastActionProps) {
  return (
    <BaseToast.Action
      data-slot="toast-action"
      className={mergeClassName(toast().action(), className)}
      {...props}
    />
  );
}

type ToastCloseProps = BaseToast.Close.Props;

function ToastClose({ className, ...props }: ToastCloseProps) {
  return (
    <BaseToast.Close
      data-slot="toast-close"
      className={mergeClassName(toast().close(), className)}
      {...props}
    />
  );
}

type ToastPositionerProps = BaseToast.Positioner.Props;

function ToastPositioner({ className, sideOffset, ...props }: ToastPositionerProps) {
  return (
    <BaseToast.Positioner
      data-slot="toast-positioner"
      className={mergeClassName(toast().positioner(), className)}
      sideOffset={sideOffset ?? props.toast.positionerProps?.sideOffset ?? 8}
      {...props}
    />
  );
}

type ToastArrowProps = BaseToast.Arrow.Props;

function ToastArrow({ className, ...props }: ToastArrowProps) {
  return (
    <BaseToast.Arrow
      data-slot="toast-arrow"
      className={mergeClassName(toast().arrow(), className)}
      {...props}
    />
  );
}

export {
  useToastManager,
  createToastManager,
  ToastProvider,
  ToastPortal,
  ToastViewport,
  Toast,
  ToastContent,
  ToastHeader,
  ToastTitle,
  ToastDescription,
  ToastAction,
  ToastClose,
  ToastPositioner,
  ToastArrow,
};
