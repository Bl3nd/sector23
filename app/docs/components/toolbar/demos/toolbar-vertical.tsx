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
import { Toggle } from "@/registry/sector23/ui/toggle";
import { ToggleGroup } from "@/registry/sector23/ui/toggle-group";
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarSeparator,
} from "@/registry/sector23/ui/toolbar";

export function ToolbarVertical() {
  return (
    <Toolbar aria-label="Document formatting" orientation="vertical">
      <ToolbarGroup aria-label="History">
        <ToolbarButton aria-label="Undo" render={<Button variant="ghost" size="icon-medium" />}>
          <Undo2 />
        </ToolbarButton>
        <ToolbarButton aria-label="Redo" render={<Button variant="ghost" size="icon-medium" />}>
          <Redo2 />
        </ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup aria-label="Text formatting" render={<ToggleGroup />}>
        <Toggle aria-label="Bold" value="bold" size="icon-medium">
          <Bold />
        </Toggle>
        <Toggle aria-label="Italic" value="italic" size="icon-medium">
          <Italic />
        </Toggle>
        <Toggle aria-label="Underline" value="underline" size="icon-medium">
          <Underline />
        </Toggle>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup aria-label="Text alignment">
        <ToolbarButton
          aria-label="Align left"
          render={<Button variant="ghost" size="icon-medium" />}
        >
          <AlignLeft />
        </ToolbarButton>
        <ToolbarButton
          aria-label="Align center"
          render={<Button variant="ghost" size="icon-medium" />}
        >
          <AlignCenter />
        </ToolbarButton>
        <ToolbarButton
          aria-label="Align right"
          render={<Button variant="ghost" size="icon-medium" />}
        >
          <AlignRight />
        </ToolbarButton>
      </ToolbarGroup>
    </Toolbar>
  );
}
