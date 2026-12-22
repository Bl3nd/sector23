---
title: Fieldset
nextjs:
  metadata:
    title: Fieldset
---

# Fieldset

A group of related form controls under a shared legend.

{% demo name="FieldsetDefault" /%}

## Installation

{% callout %}
Complete [Get started](/docs/getting-started) and set up your project before installing this component.
{% /callout %}

{% install name="fieldset" /%}

## Usage

```tsx
import { Fieldset, FieldsetLegend } from "@/components/ui/fieldset";
```

```tsx
<Fieldset>
  <FieldsetLegend>Details</FieldsetLegend>
</Fieldset>
```

## Examples

### Outline

{% demo name="FieldsetOutline" /%}

## API reference

### Fieldset

| Prop      | Type      | Default |
| --------- | --------- | ------- |
| `outline` | `boolean` | `false` |

## Credits

### Base UI

To view the full API reference and more information about the `Fieldset` component, please visit [Base UI Fieldset](https://base-ui.com/react/components/fieldset).
