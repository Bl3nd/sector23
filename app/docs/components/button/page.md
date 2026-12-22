---
title: Button
nextjs:
  metadata:
    title: Button
---

# Button

A clickable element that can perform actions.

{% demo name="ButtonDefault" /%}

## Installation

{% callout %}
Complete [Get started](/docs/getting-started) and set up your project before installing this component.
{% /callout %}

{% install name="button" /%}

## Usage

```tsx
import { Button } from "@/components/ui/button";
```

```tsx
<Button>Button</Button>
```

## Examples

### Variants

#### Primary

The `primary` variant is set as default so it does not need to be explicitly set.

{% demo name="ButtonPrimary" /%}

#### Secondary

{% demo name="ButtonSecondary" /%}

#### Destructive

{% demo name="ButtonDestructive" /%}

#### Outline

{% demo name="ButtonOutline" /%}

#### Ghost

{% demo name="ButtonGhost" /%}

### Sizes

#### Small

{% demo name="ButtonSmall" /%}

#### Medium

`"medium"` is set as default so it does not need to be explicitly set.

{% demo name="ButtonMedium" /%}

#### Large

{% demo name="ButtonLarge" /%}

#### Icon small

{% demo name="ButtonIconSmall" /%}

#### Icon medium

{% demo name="ButtonIconMedium" /%}

#### Icon large

{% demo name="ButtonIconLarge" /%}

### Disabled

{% demo name="ButtonDisabled" /%}

### Loading state

When a `Button` has a loading state, ensure you follow this basic pattern to keep browsers and screen readers from reliably announcing the correct thing.

{% demo name="ButtonLoading" /%}

## API reference

### Button

| Prop      | Type                                                                                        | Default     |
| --------- | ------------------------------------------------------------------------------------------- | ----------- |
| `variant` | `"primary"` \| `"secondary"` \| `"destructive"` \| `"outline"` \| `"ghost"`                 | `"primary"` |
| `size`    | `"small"` \| `"medium"` \| `"large"` \| `"icon-small"` \| `"icon-medium"` \| `"icon-large"` | `"medium"`  |

When using an icon with text, do not forget to put `data-inline="start"` or `data-inline="end"` on the icon element to get the correct padding for optically equal spacing from the edges.

## Credits

### Base UI

To view the full API reference and more information about the `Button` component, please visit [Base UI Button](https://base-ui.com/react/components/button).
