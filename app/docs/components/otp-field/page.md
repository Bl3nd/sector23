---
title: OTP Field
nextjs:
  metadata:
    title: OTP Field
---

# OTP Field

A field for entering a one-time code, one character at a time.

{% demo name="OTPFieldDefault" /%}

## Installation

{% callout %}
Complete [Get started](/docs/getting-started) and set up your project before installing this component.
{% /callout %}

{% install name="otp-field" /%}

## Usage

```tsx
import { OTPField, OTPFieldInput } from "@/components/ui/otp-field";
```

```tsx
const OTP_LENGTH = 6;
```

```tsx
<OTPField length={OTP_LENGTH}>
  {Array.from({ length: OTP_LENGTH }, (_, index) => (
    <OTPFieldInput
      key={index}
      aria-label={index === 0 ? undefined : `Character ${index + 1} of ${OTP_LENGTH}`}
    />
  ))}
</OTPField>
```

## Examples

### Grouped

{% demo name="OTPFieldGrouped" /%}

### Disabled

{% demo name="OTPFieldDisabled" /%}

### Invalid

{% demo name="OTPFieldInvalid" /%}

### More examples

[Base UI](https://base-ui.com/react/components/otp-field#examples) has more examples such as masked values, alphanumeric validation and custom normalization.

## Credits

### Base UI

To view the full API reference and more information about the `OTPField` component, please visit [Base UI OTP Field](https://base-ui.com/react/components/otp-field).
