---
title: Field
nextjs:
  metadata:
    title: Field
---

# Field

A form control grouped with its label, description, and validation message.

{% demo name="FieldDefault" /%}

## Installation

## Usage

```tsx
import {
  Field,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
```

```tsx
<Field className="w-56">
  <FieldLabel>Name</FieldLabel>
  <FieldControl required placeholder="John Doe" />
  <FieldError match="valueMissing">Name is required</FieldError>
  <FieldDescription>Enter your name</FieldDescription>
</Field>
```

If you need a custom message based on the validity of the `Field`, use the `FieldValidity` component. For more information, visit its [API reference](https://base-ui.com/react/components/field#validity).

## Examples

### Sizes

_Note:_ On any mobile device, the input text uses the same text size as `large` does so the device does not zoom in to the `Control`.

#### Small

{% demo name="FieldSmall" /%}

#### Medium

`medium` is set as default so it does not need to be explicitly set.

{% demo name="FieldMedium" /%}

#### Large

{% demo name="FieldLarge" /%}

### Disabled

{% demo name="FieldDisabled" /%}

### Invalid

{% demo name="FieldInvalid" /%}

## API reference

### Field

| Prop   | Type                                 | Default    |
| ------ | ------------------------------------ | ---------- |
| `size` | `"small"` \| `"medium"` \| `"large"` | `"medium"` |

## Credits

### Base UI

To view the full API reference and more information about the `Field` component, please visit [Base UI Field](https://base-ui.com/react/components/field).
