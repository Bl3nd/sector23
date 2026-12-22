---
title: Preview Card
nextjs:
  metadata:
    title: Preview Card
---

# Preview Card

A popup that shows a preview when a link is hovered or focused.

{% demo name="PreviewCardDefault" /%}

## Installation

{% callout %}
Complete [Get started](/docs/getting-started) and set up your project before installing this component.
{% /callout %}

{% install name="preview-card" /%}

## Usage

```tsx
import {
  PreviewCard,
  PreviewCardArrow,
  PreviewCardPopup,
  PreviewCardPortal,
  PreviewCardPositioner,
  PreviewCardTrigger,
} from "@/components/ui/preview-card";
```

```tsx
<PreviewCard>
  <p className="text-sm text-muted-foreground">
    Built on top of{" "}
    <PreviewCardTrigger href="https://base-ui.com" target="_blank" rel="noopener noreferrer">
      Base UI
      <ExternalLink />
    </PreviewCardTrigger>{" "}
    primitives.
  </p>

  <PreviewCardPortal>
    <PreviewCardPositioner>
      <PreviewCardPopup>
        <PreviewCardArrow />
        <div className="flex max-w-64 flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-medium">Base UI</p>
            <span className="text-xs text-muted-foreground">base-ui.com</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Unstyled UI components for building accessible web apps and design systems.
          </p>
        </div>
      </PreviewCardPopup>
    </PreviewCardPositioner>
  </PreviewCardPortal>
</PreviewCard>
```

## Examples

### Animated

{% demo name="PreviewCardAnimated" /%}

### More examples

To view more examples, visit [Base UI examples](https://base-ui.com/react/components/preview-card#examples).

## Credits

### Base UI

To view the full API reference and more information about the `PreviewCard` component, please visit [Base UI Preview Card](https://base-ui.com/react/components/preview-card).
