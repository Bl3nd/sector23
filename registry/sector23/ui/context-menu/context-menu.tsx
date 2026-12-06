"use client";

import { ContextMenu as BaseContextMenu } from "@base-ui/react";

import { mergeClassName } from "@/lib/merge-tv";

import { contextMenu } from "./context-menu.styles";

type ContextMenuProps = BaseContextMenu.Root.Props;

function ContextMenu(props: ContextMenuProps) {
  return <BaseContextMenu.Root {...props} />;
}

type ContextMenuTriggerProps = BaseContextMenu.Trigger.Props;

function ContextMenuTrigger({ className, ...props }: ContextMenuTriggerProps) {
  return (
    <BaseContextMenu.Trigger
      data-slot="context-menu-trigger"
      className={mergeClassName(contextMenu().trigger(), className)}
      {...props}
    />
  );
}

type ContextMenuPortalProps = BaseContextMenu.Portal.Props;

function ContextMenuPortal({ className, ...props }: ContextMenuPortalProps) {
  return (
    <BaseContextMenu.Portal
      data-slot="context-menu-portal"
      className={mergeClassName(contextMenu().portal(), className)}
      {...props}
    />
  );
}

type ContextMenuBackdropProps = BaseContextMenu.Backdrop.Props;

function ContextMenuBackdrop({ className, ...props }: ContextMenuBackdropProps) {
  return (
    <BaseContextMenu.Backdrop
      data-slot="context-menu-backdrop"
      className={mergeClassName(contextMenu().backdrop(), className)}
      {...props}
    />
  );
}

type ContextMenuPositionerProps = BaseContextMenu.Positioner.Props;

function ContextMenuPositioner({ className, ...props }: ContextMenuPositionerProps) {
  return (
    <BaseContextMenu.Positioner
      data-slot="context-menu-positioner"
      className={mergeClassName(contextMenu().positioner(), className)}
      {...props}
    />
  );
}

type ContextMenuPopupProps = BaseContextMenu.Popup.Props;

function ContextMenuPopup({ className, ...props }: ContextMenuPopupProps) {
  return (
    <BaseContextMenu.Popup
      data-slot="context-menu-popup"
      className={mergeClassName(contextMenu().popup(), className)}
      {...props}
    />
  );
}

type ContextMenuArrowProps = BaseContextMenu.Arrow.Props;

function ContextMenuArrow({ className, ...props }: ContextMenuArrowProps) {
  return (
    <BaseContextMenu.Arrow
      data-slot="context-menu-arrow"
      className={mergeClassName(contextMenu().arrow(), className)}
      {...props}
    />
  );
}

type ContextMenuItemProps = BaseContextMenu.Item.Props;

function ContextMenuItem({ className, ...props }: ContextMenuItemProps) {
  return (
    <BaseContextMenu.Item
      data-slot="context-menu-item"
      className={mergeClassName(contextMenu().item(), className)}
      {...props}
    />
  );
}

type ContextMenuLinkItemProps = BaseContextMenu.LinkItem.Props;

function ContextMenuLinkItem({ className, ...props }: ContextMenuLinkItemProps) {
  return (
    <BaseContextMenu.LinkItem
      data-slot="context-menu-link-item"
      className={mergeClassName(contextMenu().linkItem(), className)}
      {...props}
    />
  );
}

type ContextMenuSubmenuProps = BaseContextMenu.SubmenuRoot.Props;

function ContextMenuSubmenu(props: ContextMenuSubmenuProps) {
  return <BaseContextMenu.SubmenuRoot {...props} />;
}

type ContextMenuSubmenuTriggerProps = BaseContextMenu.SubmenuTrigger.Props;

function ContextMenuSubmenuTrigger({ className, ...props }: ContextMenuSubmenuTriggerProps) {
  return (
    <BaseContextMenu.SubmenuTrigger
      data-slot="context-menu-submenu-trigger"
      className={mergeClassName(contextMenu().submenuTrigger(), className)}
      {...props}
    />
  );
}

type ContextMenuGroupProps = BaseContextMenu.Group.Props;

function ContextMenuGroup({ className, ...props }: ContextMenuGroupProps) {
  return (
    <BaseContextMenu.Group
      data-slot="context-menu-group"
      className={mergeClassName(contextMenu().group(), className)}
      {...props}
    />
  );
}

type ContextMenuGroupLabelProps = BaseContextMenu.GroupLabel.Props;

function ContextMenuGroupLabel({ className, ...props }: ContextMenuGroupLabelProps) {
  return (
    <BaseContextMenu.GroupLabel
      data-slot="context-menu-group-label"
      className={mergeClassName(contextMenu().groupLabel(), className)}
      {...props}
    />
  );
}

type ContextMenuRadioGroupProps = BaseContextMenu.RadioGroup.Props;

function ContextMenuRadioGroup({ className, ...props }: ContextMenuRadioGroupProps) {
  return (
    <BaseContextMenu.RadioGroup
      data-slot="context-menu-radio-group"
      className={mergeClassName(contextMenu().radioGroup(), className)}
      {...props}
    />
  );
}

type ContextMenuRadioItemProps = BaseContextMenu.RadioItem.Props;

function ContextMenuRadioItem({ className, ...props }: ContextMenuRadioItemProps) {
  return (
    <BaseContextMenu.RadioItem
      data-slot="context-menu-radio-item"
      className={mergeClassName(contextMenu().radioItem(), className)}
      {...props}
    />
  );
}

type ContextMenuRadioItemIndicatorProps = BaseContextMenu.RadioItemIndicator.Props;

function ContextMenuRadioItemIndicator({
  className,
  ...props
}: ContextMenuRadioItemIndicatorProps) {
  return (
    <BaseContextMenu.RadioItemIndicator
      data-slot="context-menu-radio-item-indicator"
      className={mergeClassName(contextMenu().radioItemIndicator(), className)}
      {...props}
    />
  );
}

type ContextMenuCheckboxItemProps = BaseContextMenu.CheckboxItem.Props;

function ContextMenuCheckboxItem({ className, ...props }: ContextMenuCheckboxItemProps) {
  return (
    <BaseContextMenu.CheckboxItem
      data-slot="context-menu-checkbox-item"
      className={mergeClassName(contextMenu().checkboxItem(), className)}
      {...props}
    />
  );
}

type ContextMenuCheckboxItemIndicatorProps = BaseContextMenu.CheckboxItemIndicator.Props;

function ContextMenuCheckboxItemIndicator({
  className,
  ...props
}: ContextMenuCheckboxItemIndicatorProps) {
  return (
    <BaseContextMenu.CheckboxItemIndicator
      data-slot="context-menu-checkbox-item-indicator"
      className={mergeClassName(contextMenu().checkboxItemIndicator(), className)}
      {...props}
    />
  );
}

type ContextMenuSeparatorProps = BaseContextMenu.Separator.Props;

function ContextMenuSeparator({ className, ...props }: ContextMenuSeparatorProps) {
  return (
    <BaseContextMenu.Separator
      data-slot="context-menu-separator"
      className={mergeClassName(contextMenu().separator(), className)}
      {...props}
    />
  );
}

export {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuPortal,
  ContextMenuBackdrop,
  ContextMenuPositioner,
  ContextMenuPopup,
  ContextMenuArrow,
  ContextMenuItem,
  ContextMenuLinkItem,
  ContextMenuSubmenu,
  ContextMenuSubmenuTrigger,
  ContextMenuGroup,
  ContextMenuGroupLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuRadioItemIndicator,
  ContextMenuCheckboxItem,
  ContextMenuCheckboxItemIndicator,
  ContextMenuSeparator,
};
