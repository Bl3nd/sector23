---
title: Meter
nextjs:
  metadata:
    title: Meter
---

# Meter

A bar that shows a numeric value within a range.

{% demo name="MeterDefault" /%}

## Installation

{% callout %}
Complete [Get started](/docs/getting-started) and set up your project before installing this component.
{% /callout %}

{% install name="meter" /%}

## Usage

```tsx
import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from "@/components/ui/meter";
```

```tsx
<Meter value={68} className="w-full sm:w-52">
  <MeterLabel>API quota</MeterLabel>
  <MeterValue />
  <MeterTrack>
    <MeterIndicator />
  </MeterTrack>
</Meter>
```

## Credits

### Base UI

To view the full API reference and more information about the `Meter` component, please visit [Base UI Meter](https://base-ui.com/react/components/meter).
