---
title: Switch
nextjs:
  metadata:
    title: Switch
---

# Switch

A control that toggles a setting between on and off.

{% demo name="SwitchDefault" /%}

## Installation

{% callout %}
Complete [Get started](/docs/getting-started) and set up your project before installing this component.
{% /callout %}

{% install name="switch" /%}

## Usage

```tsx
import { Switch, SwitchThumb } from "@/components/ui/switch";
```

```tsx
<Switch>
  <SwitchThumb />
</Switch>
```

## Examples

### Sizes

#### Small

{% demo name="SwitchSmall" /%}

#### Medium

`"medium"` is set as default so it does not need to be explicitly set.

{% demo name="SwitchMedium" /%}

#### Large

{% demo name="SwitchLarge" /%}

### Disabled

{% demo name="SwitchDisabled" /%}

### Invalid

{% demo name="SwitchInvalid" /%}

## API reference

### Switch

| Prop   | Type                                 | Default    |
| ------ | ------------------------------------ | ---------- |
| `size` | `"small"` \| `"medium"` \| `"large"` | `"medium"` |

## Credits

### Base UI

To view the full API reference and more information about the `Switch` component, please visit [Base UI Switch](https://base-ui.com/react/components/switch).
