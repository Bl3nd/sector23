---
title: Label
nextjs:
  metadata:
    title: Label
---

# Label

A text element that names a form control.

{% demo name="LabelDefault" /%}

## Installation

{% callout %}
Complete [Get started](/docs/getting-started) and set up your project before installing this component.
{% /callout %}

{% install name="label" /%}

## Usage

_Preferred usage_: Instead of the `Label` component, prefer to use `Field` and its `FieldLabel` for form controls to gain accessible labelling and validation.

```tsx
import { Label } from "@/components/ui/label";
```

```tsx
<Label className="flex flex-col gap-1.5">Label</Label>
```

## Examples

To see examples, please visit [`Field`](/docs/components/field) or `Input`'s [invalid example](/docs/components/input).

## API reference

### Label

| Prop     | Type                 | Default |
| -------- | -------------------- | ------- |
| `render` | `React.ReactElement` | -       |

To see more information about the `render` prop, visit Base UI's [`useRender`](https://base-ui.com/react/utils/use-render) function documentation.

## Credits

### Base UI

This component utilizes Base UI's `useRender` function to render the `label` element as default while having the capability to rendering a different element when wanted.
