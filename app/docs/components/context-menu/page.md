---
title: Context Menu
nextjs:
  metadata:
    title: Context Menu
---

# Context Menu

A popup list of actions that opens on right-click or long press on mobile.

{% demo name="ContextMenuDefault" /%}

## Installation

{% callout %}
Complete [Get started](/docs/getting-started) and set up your project before installing this component.
{% /callout %}

{% install name="context-menu" /%}

## Usage

```tsx
import {
  ContextMenu,
  ContextMenuItem,
  ContextMenuPopup,
  ContextMenuPortal,
  ContextMenuPositioner,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
```

```tsx
<ContextMenu>
  <ContextMenuTrigger className="flex h-36 w-64 items-center justify-center rounded-lg border border-dashed border-border text-sm text-muted-foreground select-none">
    Right-click here
  </ContextMenuTrigger>
  <ContextMenuPortal>
    <ContextMenuPositioner>
      <ContextMenuPopup>
        <ContextMenuItem>
          <span>
            <Scissors />
            Cut
          </span>
          <kbd>Ctrl+X</kbd>
        </ContextMenuItem>
        <ContextMenuItem>
          <span>
            <Copy />
            Copy
          </span>
          <kbd>Ctrl+C</kbd>
        </ContextMenuItem>
        <ContextMenuItem>
          <span>
            <ClipboardPaste />
            Paste
          </span>
          <kbd>Ctrl+V</kbd>
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem>
          Reload <kbd>Ctrl+R</kbd>
        </ContextMenuItem>
        <ContextMenuItem>Save As</ContextMenuItem>
        <ContextMenuItem>Inspect</ContextMenuItem>
      </ContextMenuPopup>
    </ContextMenuPositioner>
  </ContextMenuPortal>
</ContextMenu>
```

## Examples

### Grouped

{% demo name="ContextMenuGrouped" /%}

### Nested

{% demo name="ContextMenuNested" /%}

### Checkbox items

{% demo name="ContextMenuCheckboxItems" /%}

### Radio items

{% demo name="ContextMenuRadioItems" /%}

### Disabled

{% demo name="ContextMenuDisabled" /%}

### Item disabled

{% demo name="ContextMenuItemDisabled" /%}

## Credits

### Base UI

To view the full API reference and more information about the `ContextMenu` component, please visit [Base UI Context Menu](https://base-ui.com/react/components/context-menu).
