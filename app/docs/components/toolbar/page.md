---
title: Toolbar
nextjs:
  metadata:
    title: Toolbar
---

# Toolbar

A group of controls for related actions.

{% demo name="ToolbarDefault" /%}

## Installation

{% callout %}
Complete [Get started](/docs/getting-started) and set up your project before installing this component.
{% /callout %}

{% install name="toolbar" /%}

## Usage

```tsx
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarInput,
  ToolbarLink,
  ToolbarSeparator,
} from "@/components/ui/toolbar";
```

```tsx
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
    >
      <Redo2 />
    </ToolbarButton>
  </ToolbarGroup>
  <ToolbarSeparator />
  <ToolbarGroup aria-label="Text formatting" render={<ToggleGroup />}>
    <Toggle aria-label="Bold" value="bold" size="icon-medium" className="aspect-square w-fit">
      <Bold />
    </Toggle>
    <Toggle aria-label="Italic" value="italic" size="icon-medium" className="aspect-square w-fit">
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
```

## Examples

### Vertical

{% demo name="ToolbarVertical" /%}

### Disabled

{% demo name="ToolbarDisabled" /%}

### Button disabled

{% demo name="ToolbarButtonDisabled" /%}

### Input disabled

{% demo name="ToolbarInputDisabled" /%}

### Group disabled

{% demo name="ToolbarGroupDisabled" /%}

## Credits

### Base UI

To view the full API reference and more information about the `Toolbar` component, please visit [Base UI Toolbar](https://base-ui.com/react/components/toolbar).
