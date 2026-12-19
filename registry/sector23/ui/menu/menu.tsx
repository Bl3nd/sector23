"use client";

import { mergeProps, useRender } from "@base-ui/react";
import { Menu as BaseMenu } from "@base-ui/react";
import { Check, X } from "lucide-react";

import { mergeClassName } from "@/lib/merge-tv";

import { menu } from "./menu.styles";

const useMenuFilter = BaseMenu.useFilter;
const createMenuHandle = BaseMenu.createHandle;

type MenuFilterProviderProps = BaseMenu.FilterProvider.Props;

function MenuFilterProvider(props: MenuFilterProviderProps) {
  return <BaseMenu.FilterProvider {...props} />;
}

type MenuProps<Payload = unknown> = BaseMenu.Root.Props<Payload>;

function Menu<Payload = unknown>(props: MenuProps<Payload>) {
  return <BaseMenu.Root<Payload> {...props} />;
}

type MenuTriggerProps<Payload = unknown> = BaseMenu.Trigger.Props<Payload>;

function MenuTrigger<Payload = unknown>({ className, ...props }: MenuTriggerProps<Payload>) {
  return (
    <BaseMenu.Trigger<Payload>
      data-slot="menu-trigger"
      className={mergeClassName(menu().trigger(), className)}
      {...props}
    />
  );
}

type MenuPortalProps = BaseMenu.Portal.Props;

function MenuPortal({ className, ...props }: MenuPortalProps) {
  return (
    <BaseMenu.Portal
      data-slot="menu-portal"
      className={mergeClassName(menu().portal(), className)}
      {...props}
    />
  );
}

type MenuBackdropProps = BaseMenu.Backdrop.Props;

function MenuBackdrop({ className, ...props }: MenuBackdropProps) {
  return (
    <BaseMenu.Backdrop
      data-slot="menu-backdrop"
      className={mergeClassName(menu().backdrop(), className)}
      {...props}
    />
  );
}

type MenuPositionerProps = BaseMenu.Positioner.Props;

function MenuPositioner({ className, sideOffset = 8, ...props }: MenuPositionerProps) {
  return (
    <BaseMenu.Positioner
      data-slot="menu-positioner"
      className={mergeClassName(menu().positioner(), className)}
      sideOffset={sideOffset}
      {...props}
    />
  );
}

type MenuPopupProps = BaseMenu.Popup.Props;

function MenuPopup({ className, ...props }: MenuPopupProps) {
  return (
    <BaseMenu.Popup
      data-slot="menu-popup"
      className={mergeClassName(menu().popup(), className)}
      {...props}
    />
  );
}

type MenuViewportProps = BaseMenu.Viewport.Props;

function MenuViewport({ className, ...props }: MenuViewportProps) {
  return (
    <BaseMenu.Viewport
      data-slot="menu-viewport"
      className={mergeClassName(menu().viewport(), className)}
      {...props}
    />
  );
}

type MenuArrowProps = BaseMenu.Arrow.Props;

function MenuArrow({ className, ...props }: MenuArrowProps) {
  return (
    <BaseMenu.Arrow
      data-slot="menu-arrow"
      className={mergeClassName(menu().arrow(), className)}
      {...props}
    />
  );
}

type MenuInputContainerProps = useRender.ComponentProps<"div">;

function MenuInputContainer({ className, render, ...props }: MenuInputContainerProps) {
  const defaultProps = {
    className: menu().inputContainer({ className }),
    "data-slot": "menu-input-container",
  };

  const element = useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(defaultProps, props),
  });

  return element;
}

type MenuInputProps = BaseMenu.Input.Props;

function MenuInput({ className, ...props }: MenuInputProps) {
  return (
    <BaseMenu.Input
      data-slot="menu-input"
      className={mergeClassName(menu().input(), className)}
      {...props}
    />
  );
}

type MenuClearProps = BaseMenu.Clear.Props;

function MenuClear({ className, children, ...props }: MenuClearProps) {
  return (
    <BaseMenu.Clear
      data-slot="menu-clear"
      className={mergeClassName(menu().clear(), className)}
      {...props}
    >
      {children ?? <X />}
    </BaseMenu.Clear>
  );
}

type MenuEmptyProps = BaseMenu.Empty.Props;

function MenuEmpty({ className, ...props }: MenuEmptyProps) {
  return (
    <BaseMenu.Empty
      data-slot="menu-empty"
      className={mergeClassName(menu().empty(), className)}
      {...props}
    />
  );
}

type MenuListProps = BaseMenu.List.Props;

function MenuList({ className, ...props }: MenuListProps) {
  return (
    <BaseMenu.List
      data-slot="menu-list"
      className={mergeClassName(menu().list(), className)}
      {...props}
    />
  );
}

type MenuItemProps = BaseMenu.Item.Props;

function MenuItem({ className, ...props }: MenuItemProps) {
  return (
    <BaseMenu.Item
      data-slot="menu-item"
      className={mergeClassName(menu().item(), className)}
      {...props}
    />
  );
}

type MenuLinkItemProps = BaseMenu.LinkItem.Props;

function MenuLinkItem({ className, ...props }: MenuLinkItemProps) {
  return (
    <BaseMenu.LinkItem
      data-slot="menu-link-item"
      className={mergeClassName(menu().linkItem(), className)}
      {...props}
    />
  );
}

type MenuSubmenuProps = BaseMenu.SubmenuRoot.Props;

function MenuSubmenu(props: MenuSubmenuProps) {
  return <BaseMenu.SubmenuRoot {...props} />;
}

type MenuSubmenuTriggerProps = BaseMenu.SubmenuTrigger.Props;

function MenuSubmenuTrigger({ className, ...props }: MenuSubmenuTriggerProps) {
  return (
    <BaseMenu.SubmenuTrigger
      data-slot="menu-submenu-trigger"
      className={mergeClassName(menu().submenuTrigger(), className)}
      {...props}
    />
  );
}

type MenuGroupProps = BaseMenu.Group.Props;

function MenuGroup({ className, ...props }: MenuGroupProps) {
  return (
    <BaseMenu.Group
      data-slot="menu-group"
      className={mergeClassName(menu().group(), className)}
      {...props}
    />
  );
}

type MenuGroupLabelProps = BaseMenu.GroupLabel.Props;

function MenuGroupLabel({ className, ...props }: MenuGroupLabelProps) {
  return (
    <BaseMenu.GroupLabel
      data-slot="menu-group-label"
      className={mergeClassName(menu().groupLabel(), className)}
      {...props}
    />
  );
}

type MenuRadioGroupProps<Value = any> = BaseMenu.RadioGroup.Props<Value>;

function MenuRadioGroup<Value = any>({ className, ...props }: MenuRadioGroupProps<Value>) {
  return (
    <BaseMenu.RadioGroup<Value>
      data-slot="menu-radio-group"
      className={mergeClassName(menu().radioGroup(), className)}
      {...props}
    />
  );
}

type MenuRadioItemProps = BaseMenu.RadioItem.Props;

function MenuRadioItem({ className, ...props }: MenuRadioItemProps) {
  return (
    <BaseMenu.RadioItem
      data-slot="menu-radio-item"
      className={mergeClassName(menu().radioItem(), className)}
      {...props}
    />
  );
}

type MenuRadioItemIndicatorProps = BaseMenu.RadioItemIndicator.Props;

function MenuRadioItemIndicator({ className, ...props }: MenuRadioItemIndicatorProps) {
  return (
    <BaseMenu.RadioItemIndicator
      data-slot="menu-radio-item-indicator"
      className={mergeClassName(menu().radioItemIndicator(), className)}
      {...props}
    />
  );
}

type MenuCheckboxItemProps = BaseMenu.CheckboxItem.Props;

function MenuCheckboxItem({ className, ...props }: MenuCheckboxItemProps) {
  return (
    <BaseMenu.CheckboxItem
      data-slot="menu-checkbox-item"
      className={mergeClassName(menu().checkboxItem(), className)}
      {...props}
    />
  );
}

type MenuCheckboxItemIndicatorProps = BaseMenu.CheckboxItemIndicator.Props;

function MenuCheckboxItemIndicator({
  className,
  children,
  ...props
}: MenuCheckboxItemIndicatorProps) {
  return (
    <BaseMenu.CheckboxItemIndicator
      data-slot="menu-checkbox-item-indicator"
      className={mergeClassName(menu().checkboxItemIndicator(), className)}
      {...props}
    >
      {children ?? <Check />}
    </BaseMenu.CheckboxItemIndicator>
  );
}

type MenuSeparatorProps = BaseMenu.Separator.Props;

function MenuSeparator({ className, ...props }: MenuSeparatorProps) {
  return (
    <BaseMenu.Separator
      data-slot="menu-separator"
      className={mergeClassName(menu().separator(), className)}
      {...props}
    />
  );
}

export {
  useMenuFilter,
  createMenuHandle,
  MenuFilterProvider,
  Menu,
  MenuTrigger,
  MenuPortal,
  MenuBackdrop,
  MenuPositioner,
  MenuPopup,
  MenuViewport,
  MenuArrow,
  MenuInputContainer,
  MenuInput,
  MenuClear,
  MenuEmpty,
  MenuList,
  MenuItem,
  MenuLinkItem,
  MenuSubmenu,
  MenuSubmenuTrigger,
  MenuGroup,
  MenuGroupLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuRadioItemIndicator,
  MenuCheckboxItem,
  MenuCheckboxItemIndicator,
  MenuSeparator,
};
