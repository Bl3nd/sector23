---
title: Popover
nextjs:
  metadata:
    title: Popover
---

# Popover

A popup that shows content next to the element that opened it.

{% demo name="PopoverDefault" /%}

## Installation

{% callout %}
Complete [Get started](/docs/getting-started) and set up your project before installing this component.
{% /callout %}

{% install name="popover" /%}

## Usage

```tsx
import {
  Popover,
  PopoverArrow,
  PopoverDescription,
  PopoverPopup,
  PopoverPortal,
  PopoverPositioner,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
```

```tsx
<Popover>
  <PopoverTrigger
    render={<Button variant="outline" size="icon-medium" />}
    aria-label="Notifications"
  >
    <Bell />
  </PopoverTrigger>
  <PopoverPortal>
    <PopoverPositioner>
      <PopoverPopup>
        <PopoverArrow />
        <PopoverTitle>Notifications</PopoverTitle>
        <PopoverDescription>You are all caught up. Good job!</PopoverDescription>
      </PopoverPopup>
    </PopoverPositioner>
  </PopoverPortal>
</Popover>
```

## Examples

### Modal

Base UI has specific behavior for the `modal` prop described under its [Popover Root](https://base-ui.com/react/components/popover#root) API table. It outlines the behavior with or without the `PopoverClose` component and how it behaves on mobile.

{% demo name="PopoverModal" /%}

### Animated

{% demo name="PopoverAnimated" /%}

## Credits

### Base UI

To view the full API reference and more information about the `Popover` component, please visit [Base UI Popover](https://base-ui.com/react/components/popover).
