"use client";

import { NavigationMenu as BaseNavigationMenu } from "@base-ui/react";
import { ChevronDown } from "lucide-react";
import { createContext, useContext } from "react";

import { mergeClassName } from "@/lib/merge-tv";

import type { NavigationMenuVariantProps } from "./navigation-menu.styles";

import { navigationMenu } from "./navigation-menu.styles";

type NavigationMenuContext = NavigationMenuVariantProps;

const NavigationMenuContext = createContext<NavigationMenuContext>({
  variant: "default",
  size: "medium",
});

function useNavigationMenu() {
  return useContext(NavigationMenuContext);
}

type NavigationMenuProps<TValue = any> = BaseNavigationMenu.Root.Props<TValue>;

function NavigationMenu<TValue = any>({
  variant,
  size,
  className,
  children,
  orientation = "horizontal",
  ...props
}: NavigationMenuProps<TValue> & NavigationMenuVariantProps) {
  const parent = useNavigationMenu();

  return (
    <NavigationMenuContext.Provider
      value={{ variant: variant ?? parent.variant, size: size ?? parent.size }}
    >
      <BaseNavigationMenu.Root<TValue>
        data-slot="navigation-menu"
        data-orientation={orientation}
        className={mergeClassName(navigationMenu().root(), className)}
        orientation={orientation}
        {...props}
      >
        {children}
      </BaseNavigationMenu.Root>
    </NavigationMenuContext.Provider>
  );
}

type NavigationMenuListProps = BaseNavigationMenu.List.Props;

function NavigationMenuList({ className, ...props }: NavigationMenuListProps) {
  return (
    <BaseNavigationMenu.List
      data-slot="navigation-menu-list"
      className={mergeClassName(navigationMenu().list(), className)}
      {...props}
    />
  );
}

type NavigationMenuItemProps = BaseNavigationMenu.Item.Props;

function NavigationMenuItem({ className, ...props }: NavigationMenuItemProps) {
  return (
    <BaseNavigationMenu.Item
      data-slot="navigation-menu-item"
      className={mergeClassName(navigationMenu().item(), className)}
      {...props}
    />
  );
}

type NavigationMenuTriggerProps = BaseNavigationMenu.Trigger.Props;

function NavigationMenuTrigger({ className, ...props }: NavigationMenuTriggerProps) {
  const { variant, size } = useNavigationMenu();

  return (
    <BaseNavigationMenu.Trigger
      data-slot="navigation-menu-trigger"
      className={mergeClassName(navigationMenu({ variant, size }).trigger(), className)}
      {...props}
    />
  );
}

type NavigationMenuIconProps = BaseNavigationMenu.Icon.Props;

function NavigationMenuIcon({ className, children, ...props }: NavigationMenuIconProps) {
  const { size } = useNavigationMenu();

  return (
    <BaseNavigationMenu.Icon
      data-slot="navigation-menu-icon"
      className={mergeClassName(navigationMenu({ size }).icon(), className)}
      {...props}
    >
      {children ?? <ChevronDown />}
    </BaseNavigationMenu.Icon>
  );
}

type NavigationMenuContentProps = BaseNavigationMenu.Content.Props;

function NavigationMenuContent({ className, ...props }: NavigationMenuContentProps) {
  return (
    <BaseNavigationMenu.Content
      data-slot="navigation-menu-content"
      className={mergeClassName(navigationMenu().content(), className)}
      {...props}
    />
  );
}

type NavigationMenuLinkProps = BaseNavigationMenu.Link.Props;

function NavigationMenuLink({ className, ...props }: NavigationMenuLinkProps) {
  const { variant, size } = useNavigationMenu();

  return (
    <BaseNavigationMenu.Link
      data-slot="navigation-menu-link"
      className={mergeClassName(navigationMenu({ variant, size }).link(), className)}
      {...props}
    />
  );
}

type NavigationMenuBackdropProps = BaseNavigationMenu.Backdrop.Props;

function NavigationMenuBackdrop({ className, ...props }: NavigationMenuBackdropProps) {
  return (
    <BaseNavigationMenu.Backdrop
      data-slot="navigation-menu-backdrop"
      className={mergeClassName(navigationMenu().backdrop(), className)}
      {...props}
    />
  );
}

type NavigationMenuPortalProps = BaseNavigationMenu.Portal.Props;

function NavigationMenuPortal({ className, ...props }: NavigationMenuPortalProps) {
  return (
    <BaseNavigationMenu.Portal
      data-slot="navigation-menu-portal"
      className={mergeClassName(navigationMenu().portal(), className)}
      {...props}
    />
  );
}

type NavigationMenuPositionerProps = BaseNavigationMenu.Positioner.Props;

function NavigationMenuPositioner({
  className,
  sideOffset = 8,
  ...props
}: NavigationMenuPositionerProps) {
  return (
    <BaseNavigationMenu.Positioner
      data-slot="navigation-menu-positioner"
      className={mergeClassName(navigationMenu().positioner(), className)}
      sideOffset={sideOffset}
      {...props}
    />
  );
}

type NavigationMenuPopupProps = BaseNavigationMenu.Popup.Props;

function NavigationMenuPopup({ className, ...props }: NavigationMenuPopupProps) {
  return (
    <BaseNavigationMenu.Popup
      data-slot="navigation-menu-popup"
      className={mergeClassName(navigationMenu().popup(), className)}
      {...props}
    />
  );
}

type NavigationMenuViewportProps = BaseNavigationMenu.Viewport.Props;

function NavigationMenuViewport({ className, ...props }: NavigationMenuViewportProps) {
  return (
    <BaseNavigationMenu.Viewport
      data-slot="navigation-menu-viewport"
      className={mergeClassName(navigationMenu().viewport(), className)}
      {...props}
    />
  );
}

type NavigationMenuArrowProps = BaseNavigationMenu.Arrow.Props;

function NavigationMenuArrow({ className, ...props }: NavigationMenuArrowProps) {
  return (
    <BaseNavigationMenu.Arrow
      data-slot="navigation-menu-arrow"
      className={mergeClassName(navigationMenu().arrow(), className)}
      {...props}
    />
  );
}

export {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuIcon,
  NavigationMenuContent,
  NavigationMenuLink,
  NavigationMenuBackdrop,
  NavigationMenuPortal,
  NavigationMenuPositioner,
  NavigationMenuPopup,
  NavigationMenuViewport,
  NavigationMenuArrow,
};
export type { NavigationMenuLinkProps };
