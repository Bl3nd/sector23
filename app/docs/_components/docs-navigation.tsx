"use client";

import { PanelLeft, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

import { Button } from "@/registry/sector23/ui/button";
import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerPopup,
  DrawerPortal,
  DrawerTitle,
  DrawerTrigger,
  DrawerViewport,
} from "@/registry/sector23/ui/drawer";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/registry/sector23/ui/navigation-menu";
import {
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from "@/registry/sector23/ui/scroll-area";

import type { DocsNavigationGroup } from "../_lib/navigation";

interface DocsNavigationProps {
  groups: DocsNavigationGroup[];
}

/** The persistent sidebar, shown from the `lg` breakpoint. */
export function DocsSidebar({ groups }: DocsNavigationProps) {
  return (
    <div className="hidden w-48 shrink-0 lg:block">
      <div className="sticky top-[calc(var(--header-height)+1.5rem)] flex h-[calc(100dvh-var(--header-height)-3rem)] flex-col">
        <DocsNavigationMenu groups={groups} />
      </div>
    </div>
  );
}

/** The same navigation inside a drawer, for screens too small for the sidebar. */
export function DocsNavigationDrawer({ groups }: DocsNavigationProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <Drawer swipeDirection="left" open={open} onOpenChange={setOpen}>
        <DrawerTrigger render={<Button variant="outline" size="small" />}>
          <PanelLeft />
          Browse docs
        </DrawerTrigger>
        <DrawerPortal>
          <DrawerBackdrop />
          <DrawerViewport>
            <DrawerPopup>
              <DrawerContent>
                <DrawerHeader>
                  <DrawerTitle>Docs</DrawerTitle>
                  <DrawerClose
                    aria-label="Close"
                    render={<Button variant="ghost" size="icon-small" />}
                  >
                    <X />
                  </DrawerClose>
                </DrawerHeader>
                <DocsNavigationMenu groups={groups} onNavigate={() => setOpen(false)} />
              </DrawerContent>
            </DrawerPopup>
          </DrawerViewport>
        </DrawerPortal>
      </Drawer>
    </div>
  );
}

interface DocsNavigationMenuProps extends DocsNavigationProps {
  onNavigate?: () => void;
}

function DocsNavigationMenu({ groups, onNavigate }: DocsNavigationMenuProps) {
  const pathname = usePathname();
  const id = useId();
  const viewportRef = useRef<HTMLDivElement>(null);

  // Reveal the current page when it starts out below the fold of the list. This sets
  // `scrollTop` because `scrollIntoView` would also scroll the page and the drawer.
  useEffect(() => {
    const viewport = viewportRef.current;
    const link = viewport?.querySelector('[aria-current="page"]');

    if (!viewport || !link) return;

    const viewportRect = viewport.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();

    if (linkRect.top < viewportRect.top || linkRect.bottom > viewportRect.bottom) {
      viewport.scrollTop +=
        linkRect.top - viewportRect.top - (viewportRect.height - linkRect.height) / 2;
    }
  }, [pathname]);

  return (
    <ScrollArea className="min-h-0 flex-1" gradient>
      <ScrollAreaViewport ref={viewportRef}>
        <ScrollAreaContent className="p-1 pr-3">
          <NavigationMenu
            aria-label="Docs"
            orientation="vertical"
            variant="ghost"
            size="small"
            className="flex min-w-0 flex-col gap-6"
          >
            {groups.map((group, index) => {
              const labelId = `${id}-${index}`;

              return (
                <div key={group.title}>
                  <p
                    id={labelId}
                    className="mb-2 px-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase"
                  >
                    {group.title}
                  </p>
                  <NavigationMenuList aria-labelledby={labelId} className="gap-0.5">
                    {group.links.map((link) => (
                      <NavigationMenuItem key={link.href}>
                        <NavigationMenuLink
                          active={pathname === link.href}
                          render={<Link href={link.href} onNavigate={onNavigate} />}
                          className="justify-start text-sm font-normal text-muted-foreground transition-[border-color,box-shadow] data-active:font-medium"
                        >
                          {link.title}
                        </NavigationMenuLink>
                      </NavigationMenuItem>
                    ))}
                  </NavigationMenuList>
                </div>
              );
            })}
          </NavigationMenu>
        </ScrollAreaContent>
      </ScrollAreaViewport>
      <ScrollAreaScrollbar>
        <ScrollAreaThumb />
      </ScrollAreaScrollbar>
    </ScrollArea>
  );
}
