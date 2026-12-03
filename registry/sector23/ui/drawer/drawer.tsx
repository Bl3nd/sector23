"use client";

import { Drawer as BaseDrawer, mergeProps, useRender } from "@base-ui/react";
import { createContext, useContext } from "react";

import { mergeClassName } from "@/lib/merge-tv";

import type { DrawerVariantProps } from "./drawer.styles";

import { drawer } from "./drawer.styles";

type DrawerContext = DrawerVariantProps;

const DrawerContext = createContext<DrawerContext>({
  snap: false,
});

function useDrawer() {
  return useContext(DrawerContext);
}

const createDrawerHandle = BaseDrawer.createHandle;

type DrawerProviderProps = BaseDrawer.Provider.Props;

function DrawerProvider(props: DrawerProviderProps) {
  return <BaseDrawer.Provider {...props} />;
}

type DrawerIndentBackgroundProps = BaseDrawer.IndentBackground.Props;

function DrawerIndentBackground({ className, ...props }: DrawerIndentBackgroundProps) {
  return (
    <BaseDrawer.IndentBackground
      data-slot="drawer-indent-background"
      className={mergeClassName(drawer().indentBackground(), className)}
      {...props}
    />
  );
}

type DrawerIndentProps = BaseDrawer.Indent.Props;

function DrawerIndent({ className, ...props }: DrawerIndentProps) {
  return (
    <BaseDrawer.Indent
      data-slot="drawer-indent"
      className={mergeClassName(drawer().indent(), className)}
      {...props}
    />
  );
}

type DrawerProps<Payload = unknown> = BaseDrawer.Root.Props<Payload>;

function Drawer<Payload = unknown>({
  children,
  snapPoints,
  swipeDirection,
  ...props
}: DrawerProps<Payload>) {
  const snap = snapPoints != null && (swipeDirection ?? "down") === "down";

  return (
    <DrawerContext.Provider value={{ snap }}>
      <BaseDrawer.Root<Payload> snapPoints={snapPoints} swipeDirection={swipeDirection} {...props}>
        {children}
      </BaseDrawer.Root>
    </DrawerContext.Provider>
  );
}

type DrawerTriggerProps<Payload = unknown> = BaseDrawer.Trigger.Props<Payload>;

function DrawerTrigger<Payload = unknown>({ className, ...props }: DrawerTriggerProps<Payload>) {
  return (
    <BaseDrawer.Trigger<Payload>
      data-slot="drawer-trigger"
      className={mergeClassName(drawer().trigger(), className)}
      {...props}
    />
  );
}

type DrawerSwipeAreaProps = BaseDrawer.SwipeArea.Props;

function DrawerSwipeArea({ className, ...props }: DrawerSwipeAreaProps) {
  return (
    <BaseDrawer.SwipeArea
      data-slot="drawer-swipe-area"
      className={mergeClassName(drawer().swipeArea(), className)}
      {...props}
    />
  );
}

type DrawerVirtualKeyboardProviderProps = BaseDrawer.VirtualKeyboardProvider.Props;

function DrawerVirtualKeyboardProvider(props: DrawerVirtualKeyboardProviderProps) {
  return <BaseDrawer.VirtualKeyboardProvider {...props} />;
}

type DrawerPortalProps = BaseDrawer.Portal.Props;

function DrawerPortal({ className, ...props }: DrawerPortalProps) {
  return (
    <BaseDrawer.Portal
      data-slot="drawer-portal"
      className={mergeClassName(drawer().portal(), className)}
      {...props}
    />
  );
}

type DrawerBackdropProps = BaseDrawer.Backdrop.Props;

function DrawerBackdrop({ className, ...props }: DrawerBackdropProps) {
  return (
    <BaseDrawer.Backdrop
      data-slot="drawer-backdrop"
      className={mergeClassName(drawer().backdrop(), className)}
      {...props}
    />
  );
}

type DrawerViewportProps = BaseDrawer.Viewport.Props;

function DrawerViewport({ className, ...props }: DrawerViewportProps) {
  const { snap } = useDrawer();

  return (
    <BaseDrawer.Viewport
      data-slot="drawer-viewport"
      className={mergeClassName(drawer({ snap }).viewport(), className)}
      {...props}
    />
  );
}

type DrawerPopupProps = BaseDrawer.Popup.Props;

function DrawerPopup({ className, ...props }: DrawerPopupProps) {
  const { snap } = useDrawer();

  return (
    <BaseDrawer.Popup
      data-slot="drawer-popup"
      className={mergeClassName(drawer({ snap }).popup(), className)}
      {...props}
    />
  );
}

type DrawerContentProps = BaseDrawer.Content.Props;

function DrawerContent({ className, ...props }: DrawerContentProps) {
  return (
    <BaseDrawer.Content
      data-slot="drawer-content"
      className={mergeClassName(drawer().content(), className)}
      {...props}
    />
  );
}

type DrawerHeaderProps = useRender.ComponentProps<"div">;

function DrawerHeader({ className, render, ...props }: DrawerHeaderProps) {
  const defaultProps = {
    className: drawer().header({ className }),
    "data-slot": "drawer-header",
  };

  const element = useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(defaultProps, props),
  });

  return element;
}

type DrawerTitleProps = BaseDrawer.Title.Props;

function DrawerTitle({ className, ...props }: DrawerTitleProps) {
  return (
    <BaseDrawer.Title
      data-slot="drawer-title"
      className={mergeClassName(drawer().title(), className)}
      {...props}
    />
  );
}

type DrawerDescriptionProps = BaseDrawer.Description.Props;

function DrawerDescription({ className, ...props }: DrawerDescriptionProps) {
  return (
    <BaseDrawer.Description
      data-slot="drawer-description"
      className={mergeClassName(drawer().description(), className)}
      {...props}
    />
  );
}

type DrawerFooterProps = useRender.ComponentProps<"div">;

function DrawerFooter({ className, render, ...props }: DrawerFooterProps) {
  const defaultProps = {
    className: drawer().footer({ className }),
    "data-slot": "drawer-footer",
  };

  const element = useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(defaultProps, props),
  });

  return element;
}

type DrawerCloseProps = BaseDrawer.Close.Props;

function DrawerClose({ className, ...props }: DrawerCloseProps) {
  return (
    <BaseDrawer.Close
      data-slot="drawer-close"
      className={mergeClassName(drawer().close(), className)}
      {...props}
    />
  );
}

export {
  createDrawerHandle,
  DrawerProvider,
  DrawerIndentBackground,
  DrawerIndent,
  Drawer,
  DrawerTrigger,
  DrawerSwipeArea,
  DrawerVirtualKeyboardProvider,
  DrawerPortal,
  DrawerBackdrop,
  DrawerViewport,
  DrawerPopup,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
  DrawerClose,
};
