---
title: Slider
nextjs:
  metadata:
    title: Slider
---

# Slider

A control for selecting a value within a range.

{% demo name="SliderDefault" /%}

## Installation

{% callout %}
Complete [Get started](/docs/getting-started) and set up your project before installing this component.
{% /callout %}

{% install name="slider" /%}

## Usage

```tsx
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderLabel,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from "@/components/ui/slider";
```

```tsx
<Slider>
  <SliderLabel>Volume</SliderLabel>
  <SliderValue />
  <SliderControl>
    <SliderTrack>
      <SliderIndicator />
      <SliderThumb />
    </SliderTrack>
  </SliderControl>
</Slider>
```

## Examples

### Sizes

#### Small

{% demo name="SliderSmall" /%}

#### Medium

`"medium"` is set as default so it does not need to be explicitly set.

{% demo name="SliderMedium" /%}

#### Large

{% demo name="SliderLarge" /%}

### No label

{% demo name="SliderNoLabel" /%}

### No value

{% demo name="SliderNoValue" /%}

### Disabled

{% demo name="SliderDisabled" /%}

### Invalid

{% demo name="SliderInvalid" /%}

### More examples

[Base UI](https://base-ui.com/react/components/slider#examples) has more examples such as a steps, marks and the vertical orientation.

## API reference

### Slider

| Prop   | Type                                 | Default    |
| ------ | ------------------------------------ | ---------- |
| `size` | `"small"` \| `"medium"` \| `"large"` | `"medium"` |

## Credits

### Base UI

To view the full API reference and more information about the `Slider` component, please visit [Base UI Slider](https://base-ui.com/react/components/slider).
