---
title: Toggle
nextjs:
  metadata:
    title: Toggle
---

# Toggle

A button that stays pressed or unpressed.

{% demo name="ToggleDefault" /%}

## Installation

{% callout %}
Complete [Get started](/docs/getting-started) and set up your project before installing this component.
{% /callout %}

{% install name="toggle" /%}

## Usage

```tsx
import { Toggle } from "@/components/ui/toggle";
```

```tsx
<Toggle>Toggle</Toggle>
```

## Examples

### Sizes

#### Small

{% demo name="ToggleSmall" /%}

#### Medium

`"medium"` is set as default so it does not need to be explicitly set.

{% demo name="ToggleMedium" /%}

#### Large

{% demo name="ToggleLarge" /%}

#### Icon small

{% demo name="ToggleIconSmall" /%}

#### Icon medium

{% demo name="ToggleIconMedium" /%}

#### Icon large

{% demo name="ToggleIconLarge" /%}

### Disabled

{% demo name="ToggleDisabled" /%}

## API reference

### Toggle

| Prop   | Type                                                                                        | Default    |
| ------ | ------------------------------------------------------------------------------------------- | ---------- |
| `size` | `"small"` \| `"medium"` \| `"large"` \| `"icon-small"` \| `"icon-medium"` \| `"icon-large"` | `"medium"` |

When using an icon with text, do not forget to put `data-inline="start"` or `data-inline="end"` on the icon element to get the correct padding for optically equal spacing from the edges.

## Credits

### Base UI

To view the full API reference and more information about the `Toggle` component, please visit [Base UI Toggle](https://base-ui.com/react/components/toggle).
