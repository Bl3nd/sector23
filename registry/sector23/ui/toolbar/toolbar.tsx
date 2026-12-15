"use client";

import { Toolbar as BaseToolbar } from "@base-ui/react";

import { mergeClassName } from "@/lib/merge-tv";

import { toolbar } from "./toolbar.styles";

type ToolbarProps = BaseToolbar.Root.Props;

function Toolbar({ className, ...props }: ToolbarProps) {
  return (
    <BaseToolbar.Root
      data-slot="toolbar"
      className={mergeClassName(toolbar().root(), className)}
      {...props}
    />
  );
}

type ToolbarButtonProps = BaseToolbar.Button.Props;

function ToolbarButton({ className, ...props }: ToolbarButtonProps) {
  return (
    <BaseToolbar.Button
      data-slot="toolbar-button"
      className={mergeClassName(toolbar().button(), className)}
      {...props}
    />
  );
}

type ToolbarLinkProps = BaseToolbar.Link.Props;

function ToolbarLink({ className, ...props }: ToolbarLinkProps) {
  return (
    <BaseToolbar.Link
      data-slot="toolbar-link"
      className={mergeClassName(toolbar().link(), className)}
      {...props}
    />
  );
}

type ToolbarInputProps = BaseToolbar.Input.Props;

function ToolbarInput({ className, ...props }: ToolbarInputProps) {
  return (
    <BaseToolbar.Input
      data-slot="toolbar-input"
      className={mergeClassName(toolbar().input(), className)}
      {...props}
    />
  );
}

type ToolbarGroupProps = BaseToolbar.Group.Props;

function ToolbarGroup({ className, ...props }: ToolbarGroupProps) {
  return (
    <BaseToolbar.Group
      data-slot="toolbar-group"
      className={mergeClassName(toolbar().group(), className)}
      {...props}
    />
  );
}

type ToolbarSeparatorProps = BaseToolbar.Separator.Props;

function ToolbarSeparator({ className, ...props }: ToolbarSeparatorProps) {
  return (
    <BaseToolbar.Separator
      data-slot="toolbar-separator"
      className={mergeClassName(toolbar().separator(), className)}
      {...props}
    />
  );
}

export { Toolbar, ToolbarButton, ToolbarLink, ToolbarInput, ToolbarGroup, ToolbarSeparator };
