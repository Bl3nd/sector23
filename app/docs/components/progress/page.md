---
title: Progress
nextjs:
  metadata:
    title: Progress
---

# Progress

A bar that shows the status of a task that takes a long time.

{% demo name="ProgressDefault" /%}

## Installation

{% callout %}
Complete [Get started](/docs/getting-started) and set up your project before installing this component.
{% /callout %}

{% install name="progress" /%}

## Usage

```tsx
import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "@/components/ui/progress";
```

```tsx
<Progress value={value} className="w-full sm:w-52">
  <ProgressLabel>Export image</ProgressLabel>
  <ProgressValue />
  <ProgressTrack>
    <ProgressIndicator />
  </ProgressTrack>
</Progress>
```

## Credits

### Base UI

To view the full API reference and more information about the `Progress` component, please visit [Base UI Progress](https://base-ui.com/react/components/progress).
