---
title: Menu
nextjs:
  metadata:
    title: Menu
---

# Menu

A popup list of actions that opens from a trigger.

{% demo name="MenuDefault" /%}

## Installation

{% callout %}
Complete [Get started](/docs/getting-started) and set up your project before installing this component.
{% /callout %}

{% install name="menu" /%}

## Usage

```tsx
import {
  Menu,
  MenuItem,
  MenuPopup,
  MenuPortal,
  MenuPositioner,
  MenuSeparator,
  MenuTrigger,
} from "@/components/ui/menu";
```

```tsx
<Menu>
  <MenuTrigger render={<Button variant="outline" size="icon-medium" />} aria-label="Open menu">
    <Ellipsis />
  </MenuTrigger>
  <MenuPortal>
    <MenuPositioner>
      <MenuPopup>
        <MenuItem>
          New Tab <kbd>Ctrl+N</kbd>
        </MenuItem>
        <MenuItem>
          <span>
            <AppWindowPlus />
            New Window
          </span>
          <kbd>Ctrl+Shift+N</kbd>
        </MenuItem>
        <MenuItem>
          <span>
            <HatGlasses />
            New Private Window
          </span>
          <kbd>Ctrl+Shift+P</kbd>
        </MenuItem>
        <MenuSeparator />
        <MenuItem>Downloads</MenuItem>
        <MenuItem>Settings</MenuItem>
        <MenuItem>Help</MenuItem>
        <MenuItem>About</MenuItem>
      </MenuPopup>
    </MenuPositioner>
  </MenuPortal>
</Menu>
```

## Examples

### Grouped

{% demo name="MenuGrouped" /%}

### Filtering

{% demo name="MenuFiltering" /%}

### Modal

{% demo name="MenuModal" /%}

### Nested

{% demo name="MenuNested" /%}

### Animated

{% demo name="MenuAnimated" /%}

### Checkbox items

{% demo name="MenuCheckboxItems" /%}

### Radio items

{% demo name="MenuRadioItems" /%}

### Disabled

{% demo name="MenuDisabled" /%}

### Item Disabled

{% demo name="MenuItemDisabled" /%}

## Credits

### Base UI

To view the full API reference and more information about the `Menu` component, please visit [Base UI Menu](https://base-ui.com/react/components/menu).
