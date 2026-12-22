---
title: Password Field
nextjs:
  metadata:
    title: Password Field
---

# Password Field

A field for entering a password, with a control to reveal or hide its value.

{% demo name="PasswordFieldDefault" /%}

## Installation

{% callout %}
Complete [Get started](/docs/getting-started) and set up your project before installing this component.
{% /callout %}

{% install name="password-field" /%}

## Usage

```tsx
import {
  PasswordField,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldToggle,
  PasswordFieldToggleIndicator,
} from "@/components/ui/password-field";
```

```tsx
<div className="flex w-full max-w-56 flex-col gap-1.5">
  <PasswordField id={id}>
    <Label htmlFor={id}>Password</Label>
    <PasswordFieldGroup>
      <PasswordFieldInput placeholder="Enter your password" />
      <PasswordFieldToggle aria-label="Show password">
        <PasswordFieldToggleIndicator match="off">
          <EyeOff />
        </PasswordFieldToggleIndicator>
        <PasswordFieldToggleIndicator match="on">
          <Eye />
        </PasswordFieldToggleIndicator>
      </PasswordFieldToggle>
    </PasswordFieldGroup>
  </PasswordField>
</div>
```

## Examples

### Sizes

_Note:_ On any mobile device, the input text uses the same text size as `large` does so the device does not zoom in to the `PasswordInput`.

#### Small

{% demo name="PasswordFieldSmall" /%}

#### Medium

`medium` is set as default so it does not need to be explicitly set.

{% demo name="PasswordFieldMedium" /%}

#### Large

{% demo name="PasswordFieldLarge" /%}

### Disabled

{% demo name="PasswordFieldDisabled" /%}

### Toggle disabled

{% demo name="PasswordFieldToggleDisabled" /%}

### Invalid

{% demo name="PasswordFieldInvalid" /%}

## API reference

### PasswordField

| Prop   | Type                                 | Default    |
| ------ | ------------------------------------ | ---------- |
| `size` | `"small"` \| `"medium"` \| `"large"` | `"medium"` |

## Credits

### Base UI

To view the full API reference and more information about the `PasswordField` component, please visit [Base UI Password Field](https://base-ui.com/react/components/password-field).
