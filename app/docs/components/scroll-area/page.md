---
title: Scroll Area
nextjs:
  metadata:
    title: Scroll Area
---

# Scroll Area

{% demo name="ScrollAreaDefault" /%}

## Installation

{% callout %}
Complete [Get started](/docs/getting-started) and set up your project before installing this component.
{% /callout %}

{% install name="scroll-area" /%}

## Usage

```tsx
import {
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from "@/components/ui/scroll-area";
```

```tsx
<ScrollArea className="h-44 w-full max-w-sm">
  <ScrollAreaViewport>
    <ScrollAreaContent>
      <p>
        Vernacular architecture is building done outside any academic tradition, and without
        professional guidance. It is not a particular architectural movement or style, but rather a
        broad category, encompassing a wide range and variety of building types, with differing
        methods of construction, from around the world, both historical and extant and classical and
        modern.
      </p>
      <p>
        Vernacular architecture constitutes 95% of the world&apos;s built environment, as estimated
        in 1995 by Amos Rapoport, as measured against the small percentage of new buildings every
        year designed by architects and built by engineers.
      </p>
      <p>
        This type of architecture usually serves immediate, local needs, is constrained by the
        materials available in its particular region and reflects local traditions and cultural
        practices. The study of vernacular architecture does not examine formally schooled
        architects, but instead that of the design skills and tradition of local builders, who were
        rarely given any attribution for the work.
      </p>
    </ScrollAreaContent>
  </ScrollAreaViewport>
  <ScrollAreaScrollbar>
    <ScrollAreaThumb />
  </ScrollAreaScrollbar>
</ScrollArea>
```

## Examples

### Both scrollbars

{% demo name="ScrollAreaBothScrollbars" /%}

### Gradient fade

{% demo name="ScrollAreaGradientFade" /%}

## API reference

### ScrollArea

| Prop       | Type      | Default |
| ---------- | --------- | ------- |
| `gradient` | `boolean` | `false` |

## Credits

### Base UI

To view the full API reference and more information about the `ScrollArea` component, please visit [Base UI Scroll Area](https://base-ui.com/react/components/scroll-area).
