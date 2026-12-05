"use client";

import { Dialog as BaseDialog, mergeProps, useRender } from "@base-ui/react";
import { createContext, useContext } from "react";

import { mergeClassName } from "@/lib/merge-tv";

import type { DialogVariantProps } from "./dialog.styles";

import { dialog } from "./dialog.styles";

type DialogContext = DialogVariantProps;

const DialogContext = createContext<DialogContext>({
  outside: false,
});

function useDialog() {
  return useContext(DialogContext);
}

const createDialogHandle = BaseDialog.createHandle;

type DialogProps<Payload = unknown> = BaseDialog.Root.Props<Payload> & DialogVariantProps;

function Dialog<Payload = unknown>({ outside, children, ...props }: DialogProps<Payload>) {
  return (
    <DialogContext.Provider value={{ outside }}>
      <BaseDialog.Root<Payload> {...props}>{children}</BaseDialog.Root>
    </DialogContext.Provider>
  );
}

type DialogTriggerProps<Payload = unknown> = BaseDialog.Trigger.Props<Payload>;

function DialogTrigger<Payload = unknown>({ className, ...props }: DialogTriggerProps<Payload>) {
  return (
    <BaseDialog.Trigger<Payload>
      data-slot="dialog-trigger"
      className={mergeClassName(dialog().trigger(), className)}
      {...props}
    />
  );
}

type DialogPortalProps = BaseDialog.Portal.Props;

function DialogPortal({ className, ...props }: DialogPortalProps) {
  return (
    <BaseDialog.Portal
      data-slot="dialog-portal"
      className={mergeClassName(dialog().portal(), className)}
      {...props}
    />
  );
}

type DialogBackdropProps = BaseDialog.Backdrop.Props;

function DialogBackdrop({ className, ...props }: DialogBackdropProps) {
  return (
    <BaseDialog.Backdrop
      data-slot="dialog-backdrop"
      className={mergeClassName(dialog().backdrop(), className)}
      {...props}
    />
  );
}

type DialogViewportProps = BaseDialog.Viewport.Props;

function DialogViewport({ className, ...props }: DialogViewportProps) {
  const { outside } = useDialog();

  return (
    <BaseDialog.Viewport
      data-slot="dialog-viewport"
      className={mergeClassName(dialog({ outside }).viewport(), className)}
      {...props}
    />
  );
}

type DialogPopupProps = BaseDialog.Popup.Props;

function DialogPopup({ className, ...props }: DialogPopupProps) {
  const { outside } = useDialog();

  return (
    <BaseDialog.Popup
      data-slot="dialog-popup"
      className={mergeClassName(dialog({ outside }).popup(), className)}
      {...props}
    />
  );
}

type DialogHeaderProps = useRender.ComponentProps<"div">;

function DialogHeader({ className, render, ...props }: DialogHeaderProps) {
  const defaultProps = {
    className: dialog().header({ className }),
    "data-slot": "dialog-header",
  };

  const element = useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(defaultProps, props),
  });

  return element;
}

type DialogTitleProps = BaseDialog.Title.Props;

function DialogTitle({ className, ...props }: DialogTitleProps) {
  return (
    <BaseDialog.Title
      data-slot="dialog-title"
      className={mergeClassName(dialog().title(), className)}
      {...props}
    />
  );
}

type DialogDescriptionProps = BaseDialog.Description.Props;

function DialogDescription({ className, ...props }: DialogDescriptionProps) {
  return (
    <BaseDialog.Description
      data-slot="dialog-description"
      className={mergeClassName(dialog().description(), className)}
      {...props}
    />
  );
}

type DialogFooterProps = useRender.ComponentProps<"div">;

function DialogFooter({ className, render, ...props }: DialogFooterProps) {
  const defaultProps = {
    className: dialog().footer({ className }),
    "data-slot": "dialog-footer",
  };

  const element = useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(defaultProps, props),
  });

  return element;
}

type DialogCloseProps = BaseDialog.Close.Props;

function DialogClose({ className, ...props }: DialogCloseProps) {
  return (
    <BaseDialog.Close
      data-slot="dialog-close"
      className={mergeClassName(dialog().close(), className)}
      {...props}
    />
  );
}

export {
  createDialogHandle,
  Dialog,
  DialogTrigger,
  DialogPortal,
  DialogBackdrop,
  DialogViewport,
  DialogPopup,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
};
