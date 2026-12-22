---
title: Input
nextjs:
  metadata:
    title: Input
---

# Input

A field for entering and editing a single line of text.

{% demo name="InputDefault" /%}

## Installation

{% callout %}
Complete [Get started](/docs/getting-started) and set up your project before installing this component.
{% /callout %}

{% install name="input" /%}

## Usage

```tsx
import { Input } from "@/components/ui/input";
```

```tsx
<Input placeholder="John Doe" />
```

## Examples

### Sizes

_Note:_ On any mobile device, the input text uses the same text size as `large` does so the device does not zoom in to the `Input`.

#### Small

{% demo name="InputSmall" /%}

#### Medium

`medium` is set as default so it does not need to be explicitly set.

{% demo name="InputMedium" /%}

#### Large

{% demo name="InputLarge" /%}

### Disabled

{% demo name="InputDisabled" /%}

### Invalid

To see the invalid state in action, this input is set as `required` so you need to type in some text, clear it and then hit `enter` on your keyboard.

{% demo name="InputInvalid" /%}

## API reference

### Input

| Prop   | Type                                 | Default    |
| ------ | ------------------------------------ | ---------- |
| `size` | `"small"` \| `"medium"` \| `"large"` | `"medium"` |

## Credits

### Base UI

To view the full API reference and more information about the `Input` component, please visit [Base UI Input](https://base-ui.com/react/components/input).
