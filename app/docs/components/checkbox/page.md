---
title: Checkbox
nextjs:
  metadata:
    title: Checkbox
---

# Checkbox

A control for selecting an option that can be checked or unchecked.

{% demo name="CheckboxDefault" /%}

## Installation

{% callout %}
Complete [Get started](/docs/getting-started) and set up your project before installing this component.
{% /callout %}

{% install name="checkbox" /%}

## Usage

```tsx
import { Checkbox, CheckboxIndicator } from "@/components/ui/checkbox";
```

```tsx
<Checkbox>
  <CheckboxIndicator />
</Checkbox>
```

## Examples

### Disabled

{% demo name="CheckboxDisabled" /%}

### Invalid

{% demo name="CheckboxInvalid" /%}

### Indeterminate

{% demo name="CheckboxIndeterminate" /%}

## Credits

### Base UI

To view the full API reference and more information about the `Checkbox` component, please visit [Base UI Checkbox](https://base-ui.com/react/components/checkbox).
