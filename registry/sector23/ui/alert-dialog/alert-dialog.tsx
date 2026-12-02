"use client";

import { AlertDialog as BaseAlertDialog, mergeProps, useRender } from "@base-ui/react";

import { mergeClassName } from "@/lib/merge-tv";

import { alertDialog } from "./alert-dialog.styles";

const createAlertDialogHandle = BaseAlertDialog.createHandle;

type AlertDialogProps = BaseAlertDialog.Root.Props;

function AlertDialog(props: AlertDialogProps) {
  return <BaseAlertDialog.Root {...props} />;
}

type AlertDialogTriggerProps = BaseAlertDialog.Trigger.Props;

function AlertDialogTrigger({ className, ...props }: AlertDialogTriggerProps) {
  return (
    <BaseAlertDialog.Trigger
      data-slot="alert-dialog-trigger"
      className={mergeClassName(alertDialog().trigger(), className)}
      {...props}
    />
  );
}

type AlertDialogPortalProps = BaseAlertDialog.Portal.Props;

function AlertDialogPortal({ className, ...props }: AlertDialogPortalProps) {
  return (
    <BaseAlertDialog.Portal
      data-slot="alert-dialog-portal"
      className={mergeClassName(alertDialog().portal(), className)}
      {...props}
    />
  );
}

type AlertDialogBackdropProps = BaseAlertDialog.Backdrop.Props;

function AlertDialogBackdrop({ className, ...props }: AlertDialogBackdropProps) {
  return (
    <BaseAlertDialog.Backdrop
      data-slot="alert-dialog-backdrop"
      className={mergeClassName(alertDialog().backdrop(), className)}
      {...props}
    />
  );
}

type AlertDialogViewportProps = BaseAlertDialog.Viewport.Props;

function AlertDialogViewport({ className, ...props }: AlertDialogViewportProps) {
  return (
    <BaseAlertDialog.Viewport
      data-slot="alert-dialog-viewport"
      className={mergeClassName(alertDialog().viewport(), className)}
      {...props}
    />
  );
}

type AlertDialogPopupProps = BaseAlertDialog.Popup.Props;

function AlertDialogPopup({ className, ...props }: AlertDialogPopupProps) {
  return (
    <BaseAlertDialog.Popup
      data-slot="alert-dialog-popup"
      className={mergeClassName(alertDialog().popup(), className)}
      {...props}
    />
  );
}

type AlertDialogHeaderProps = useRender.ComponentProps<"div">;

function AlertDialogHeader({ className, render, ...props }: AlertDialogHeaderProps) {
  const defaultProps = {
    className: alertDialog().header({ className }),
    "data-slot": "alert-dialog-header",
  };

  const element = useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(defaultProps, props),
  });

  return element;
}

type AlertDialogTitleProps = BaseAlertDialog.Title.Props;

function AlertDialogTitle({ className, ...props }: AlertDialogTitleProps) {
  return (
    <BaseAlertDialog.Title
      data-slot="alert-dialog-title"
      className={mergeClassName(alertDialog().title(), className)}
      {...props}
    />
  );
}

type AlertDialogDescriptionProps = BaseAlertDialog.Description.Props;

function AlertDialogDescription({ className, ...props }: AlertDialogDescriptionProps) {
  return (
    <BaseAlertDialog.Description
      data-slot="alert-dialog-description"
      className={mergeClassName(alertDialog().description(), className)}
      {...props}
    />
  );
}

type AlertDialogFooterProps = useRender.ComponentProps<"div">;

function AlertDialogFooter({ className, render, ...props }: AlertDialogFooterProps) {
  const defaultProps = {
    className: alertDialog().footer({ className }),
    "data-slot": "alert-dialog-footer",
  };

  const element = useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(defaultProps, props),
  });

  return element;
}

type AlertDialogCloseProps = BaseAlertDialog.Close.Props;

function AlertDialogClose({ className, ...props }: AlertDialogCloseProps) {
  return (
    <BaseAlertDialog.Close
      data-slot="alert-dialog-close"
      className={mergeClassName(alertDialog().close(), className)}
      {...props}
    />
  );
}

export {
  createAlertDialogHandle,
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogPortal,
  AlertDialogBackdrop,
  AlertDialogViewport,
  AlertDialogPopup,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogClose,
};
