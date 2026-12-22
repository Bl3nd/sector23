---
title: Tooltip
nextjs:
  metadata:
    title: Tooltip
---

# Tooltip

A popup that shows a short hint when an element is hovered or focused.

{% demo name="TooltipDefault" /%}

## Installation

{% callout %}
Complete [Get started](/docs/getting-started) and set up your project before installing this component.
{% /callout %}

{% install name="tooltip" /%}

## Usage

```tsx
import {
  Tooltip,
  TooltipArrow,
  TooltipPopup,
  TooltipPortal,
  TooltipPositioner,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
```

```tsx
<TooltipProvider>
  <Tooltip>
    <TooltipTrigger render={<Button variant="ghost" size="icon-medium" />} aria-label="Information">
      <Info />
    </TooltipTrigger>
    <TooltipPortal>
      <TooltipPositioner>
        <TooltipPopup>
          <TooltipArrow />
          A simple tooltip
        </TooltipPopup>
      </TooltipPositioner>
    </TooltipPortal>
  </Tooltip>
</TooltipProvider>
```

## Examples

### Animated

{% demo name="TooltipAnimated" /%}

### Disabled

Disable the tooltip from opening by adding the `disabled` prop to the `Tooltip`. If you want the `TooltipTrigger` to be fully disabled (not clickable, lower opacity and no tooltip), put the `disabled` prop on the `Button` component as shown below.

{% demo name="TooltipDisabled" /%}

## Credits

### Base UI

To view the full API reference and more information about the `Tooltip` component, please visit [Base UI Tooltip](https://base-ui.com/react/components/tooltip).
