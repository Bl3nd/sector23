"use client";

import type { ReactNode } from "react";

import { Check, Copy, X } from "lucide-react";

import { Button } from "@/registry/sector23/ui/button";
import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerPopup,
  DrawerPortal,
  DrawerTitle,
  DrawerTrigger,
  DrawerViewport,
} from "@/registry/sector23/ui/drawer";
import {
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaCorner,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from "@/registry/sector23/ui/scroll-area";
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarSeparator,
} from "@/registry/sector23/ui/toolbar";

import { CopyButton, useCopyToClipboard } from "./copy-button";

interface DemoToolbarProps {
  code: string;
  title: string;
  /** The highlighted code, rendered on the server. */
  children: ReactNode;
}

export function DemoToolbar({ code, title, children }: DemoToolbarProps) {
  const { copied, copy } = useCopyToClipboard(code);

  return (
    <Drawer swipeDirection="right">
      <Toolbar aria-label={`${title} code`}>
        <ToolbarGroup>
          <ToolbarButton render={<DrawerTrigger render={<Button variant="ghost" />} />}>
            View code
          </ToolbarButton>
          <ToolbarSeparator />
          <ToolbarButton
            aria-label={copied ? "Copied to clipboard" : "Copy code"}
            render={<Button variant="ghost" size="icon-small" />}
            className="aspect-square w-fit"
            onClick={copy}
          >
            {copied ? <Check /> : <Copy />}
          </ToolbarButton>
        </ToolbarGroup>
      </Toolbar>
      <DrawerPortal>
        <DrawerBackdrop />
        <DrawerViewport>
          <DrawerPopup className="w-[calc(42rem+var(--bleed))]!">
            <DrawerContent className="max-w-none">
              <div className="flex items-center gap-1">
                <DrawerTitle className="min-w-0 flex-1 truncate font-mono">{title}</DrawerTitle>
                <CopyButton code={code} />
                <DrawerClose
                  aria-label="Close"
                  render={<Button variant="ghost" size="icon-small" />}
                  className="size-7 text-muted-foreground shadow-none"
                >
                  <X />
                </DrawerClose>
              </div>
              <ScrollArea className="max-h-fit min-h-0 flex-1">
                <ScrollAreaViewport className="rounded-lg border-border bg-muted/50">
                  <ScrollAreaContent className="gap-0 p-0">{children}</ScrollAreaContent>
                </ScrollAreaViewport>
                <ScrollAreaScrollbar className="my-2">
                  <ScrollAreaThumb />
                </ScrollAreaScrollbar>
                <ScrollAreaScrollbar orientation="horizontal" className="mx-2">
                  <ScrollAreaThumb />
                </ScrollAreaScrollbar>
                <ScrollAreaCorner />
              </ScrollArea>
            </DrawerContent>
          </DrawerPopup>
        </DrawerViewport>
      </DrawerPortal>
    </Drawer>
  );
}
