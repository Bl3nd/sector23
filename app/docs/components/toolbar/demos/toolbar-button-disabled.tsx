"use client";

import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Italic,
  Redo2,
  Underline,
  Undo2,
} from "lucide-react";

import { Button } from "@/registry/sector23/ui/button";
import { Input } from "@/registry/sector23/ui/input";
import { Toggle } from "@/registry/sector23/ui/toggle";
import { ToggleGroup } from "@/registry/sector23/ui/toggle-group";
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarInput,
  ToolbarLink,
  ToolbarSeparator,
} from "@/registry/sector23/ui/toolbar";

export function ToolbarButtonDisabled() {
  return (
    <Toolbar aria-label="Document formatting">
      <ToolbarGroup aria-label="History">
        <ToolbarButton
          aria-label="Undo"
          render={<Button variant="ghost" size="icon-medium" />}
          className="aspect-square w-fit"
        >
          <Undo2 />
        </ToolbarButton>
        <ToolbarButton
          aria-label="Redo"
          render={<Button variant="ghost" size="icon-medium" />}
          className="aspect-square w-fit"
          disabled
        >
          <Redo2 />
        </ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup aria-label="Text formatting" render={<ToggleGroup />}>
        <Toggle aria-label="Bold" value="bold" size="icon-medium" className="aspect-square w-fit">
          <Bold />
        </Toggle>
        <Toggle
          aria-label="Italic"
          value="italic"
          size="icon-medium"
          className="aspect-square w-fit"
        >
          <Italic />
        </Toggle>
        <Toggle
          aria-label="Underline"
          value="underline"
          size="icon-medium"
          className="aspect-square w-fit"
        >
          <Underline />
        </Toggle>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup aria-label="Text alignment">
        <ToolbarButton
          aria-label="Align left"
          render={<Button variant="ghost" size="icon-medium" />}
          className="aspect-square w-fit"
        >
          <AlignLeft />
        </ToolbarButton>
        <ToolbarButton
          aria-label="Align center"
          render={<Button variant="ghost" size="icon-medium" />}
          className="aspect-square w-fit"
        >
          <AlignCenter />
        </ToolbarButton>
        <ToolbarButton
          aria-label="Align right"
          render={<Button variant="ghost" size="icon-medium" />}
          className="aspect-square w-fit"
        >
          <AlignRight />
        </ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator className="hidden sm:block" />
      <ToolbarInput
        aria-label="Search"
        render={<Input placeholder="Search..." type="search" />}
        className="hidden sm:flex"
      />
      <ToolbarSeparator />
      <ToolbarLink href="#edited">Edited 2m ago</ToolbarLink>
    </Toolbar>
  );
}
