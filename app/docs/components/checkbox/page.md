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

### Sizes

#### Small

{% demo name="CheckboxSmall" /%}

#### Medium

`medium` is set as default so it does not need to be explicitly set.

{% demo name="CheckboxMedium" /%}

#### Large

{% demo name="CheckboxLarge" /%}

### Disabled

{% demo name="CheckboxDisabled" /%}

### Invalid

{% demo name="CheckboxInvalid" /%}

### Indeterminate

{% demo name="CheckboxIndeterminate" /%}

## API Reference

### Checkbox

| Prop   | Type                                 | Default    |
| ------ | ------------------------------------ | ---------- |
| `size` | `"small"` \| `"medium"` \| `"large"` | `"medium"` |

## Credits

### Base UI

To view the full API reference and more information about the `Checkbox` component, please visit [Base UI Checkbox](https://base-ui.com/react/components/checkbox).
