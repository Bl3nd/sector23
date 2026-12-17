"use client";

import { ScrollArea as BaseScrollArea } from "@base-ui/react";
import { createContext, useContext } from "react";

import { mergeClassName } from "@/lib/merge-tv";

import type { ScrollAreaVariantProps } from "./scroll-area.styles";

import { scrollArea } from "./scroll-area.styles";

type ScrollAreaContext = ScrollAreaVariantProps;

const ScrollAreaContext = createContext<ScrollAreaContext>({
  gradient: false,
});

function useScrollArea() {
  return useContext(ScrollAreaContext);
}

type ScrollAreaProps = BaseScrollArea.Root.Props;

function ScrollArea({
  gradient,
  className,
  children,
  ...props
}: ScrollAreaProps & ScrollAreaVariantProps) {
  return (
    <ScrollAreaContext.Provider value={{ gradient }}>
      <BaseScrollArea.Root
        data-slot="scroll-area"
        className={mergeClassName(scrollArea({ gradient }).root(), className)}
        {...props}
      >
        {children}
      </BaseScrollArea.Root>
    </ScrollAreaContext.Provider>
  );
}

type ScrollAreaViewportProps = BaseScrollArea.Viewport.Props;

function ScrollAreaViewport({ className, ...props }: ScrollAreaViewportProps) {
  const { gradient } = useScrollArea();

  return (
    <BaseScrollArea.Viewport
      data-slot="scroll-area-viewport"
      className={mergeClassName(scrollArea({ gradient }).viewport(), className)}
      {...props}
    />
  );
}

type ScrollAreaContentProps = BaseScrollArea.Content.Props;

function ScrollAreaContent({ className, ...props }: ScrollAreaContentProps) {
  return (
    <BaseScrollArea.Content
      data-slot="scroll-area-content"
      className={mergeClassName(scrollArea().content(), className)}
      {...props}
    />
  );
}

type ScrollAreaScrollbarProps = BaseScrollArea.Scrollbar.Props;

function ScrollAreaScrollbar({ className, ...props }: ScrollAreaScrollbarProps) {
  return (
    <BaseScrollArea.Scrollbar
      data-slot="scroll-area-scrollbar"
      className={mergeClassName(scrollArea().scrollbar(), className)}
      {...props}
    />
  );
}

type ScrollAreaThumbProps = BaseScrollArea.Thumb.Props;

function ScrollAreaThumb({ className, ...props }: ScrollAreaThumbProps) {
  return (
    <BaseScrollArea.Thumb
      data-slot="scroll-area-thumb"
      className={mergeClassName(scrollArea().thumb(), className)}
      {...props}
    />
  );
}

type ScrollAreaCornerProps = BaseScrollArea.Corner.Props;

function ScrollAreaCorner({ className, ...props }: ScrollAreaCornerProps) {
  return (
    <BaseScrollArea.Corner
      data-slot="scroll-area-corner"
      className={mergeClassName(scrollArea().corner(), className)}
      {...props}
    />
  );
}

export {
  ScrollArea,
  ScrollAreaViewport,
  ScrollAreaContent,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaCorner,
};
