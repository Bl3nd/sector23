---
title: Radio Group
nextjs:
  metadata:
    title: Radio Group
---

# Radio Group

A group of options where only one can be selected.

{% demo name="RadioGroupDefault" /%}

## Installation

{% callout %}
Complete [Get started](/docs/getting-started) and set up your project before installing this component.
{% /callout %}

{% install name="radio-group" /%}

## Usage

```tsx
import { RadioGroup, Radio, RadioIndicator } from "@/components/ui/radio-group";
```

```tsx
<RadioGroup>
  <Radio>
    <RadioIndicator />
  </Radio>
</RadioGroup>
```

## Examples

### Disabled

To disable the whole group, add the `disabled` prop to `RadioGroup`. In order to disabled a single option, add the `disabled` prop to the individual `Radio`.

_Note:_ This example disables the whole group.

{% demo name="RadioGroupDisabled" /%}

### Invalid

{% demo name="RadioGroupInvalid" /%}

## Credits

### Base UI

To view the full API reference and more information about the `RadioGroup` component, please visit [Base UI Radio Group](https://base-ui.com/react/components/radio-group).
