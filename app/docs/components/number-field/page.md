---
title: Number Field
nextjs:
  metadata:
    title: Number Field
---

# Number Field

A field for entering and adjusting a number.

{% demo name="NumberFieldDefault" /%}

## Installation

{% callout %}
Complete [Get started](/docs/getting-started) and set up your project before installing this component.
{% /callout %}

{% install name="number-field" /%}

## Usage

```tsx
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldScrubArea,
  NumberFieldScrubAreaCursor,
} from "@/components/ui/number-field";
```

```tsx
<NumberField>
  <NumberFieldScrubArea>
    <NumberFieldScrubAreaCursor />
  </NumberFieldScrubArea>
  <NumberFieldGroup>
    <NumberFieldDecrement />
    <NumberFieldInput />
    <NumberFieldIncrement />
  </NumberFieldGroup>
</NumberField>
```

## Examples

### Sizes

_Note:_ On any mobile device, the input text uses the same text size as `large` does so the device does not zoom in to the `NumberFieldInput`.

#### Small

{% demo name="NumberFieldSmall" /%}

#### Medium

`"medium"` is set as default so it does not need to be explicitly set.

{% demo name="NumberFieldMedium" /%}

#### Large

{% demo name="NumberFieldLarge" /%}

### Buttons

#### No decrement

{% demo name="NumberFieldNoDecrement" /%}

#### No increment

{% demo name="NumberFieldNoIncrement" /%}

### Disabled

{% demo name="NumberFieldDisabled" /%}

### Invalid

{% demo name="NumberFieldInvalid" /%}

## API reference

### NumberField

| Prop   | Type                                 | Default    |
| ------ | ------------------------------------ | ---------- |
| `size` | `"small"` \| `"medium"` \| `"large"` | `"medium"` |

## Credits

### Base UI

To view the full API reference and more information about the `NumberField` component, please visit [Base UI Number Field](https://base-ui.com/react/components/number-field).
