---
title: Combobox
nextjs:
  metadata:
    title: Combobox
---

# Combobox

An input that filters a popup list of options.

{% demo name="ComboboxDefault" /%}

## Installation

{% callout %}
Complete [Get started](/docs/getting-started) and set up your project before installing this component.
{% /callout %}

{% install name="combobox" /%}

## Usage

```tsx
"use client";

import { useId } from "react";

import {
  Combobox,
  ComboboxArrow,
  ComboboxClear,
  ComboboxControlGroup,
  ComboboxEmpty,
  ComboboxIcon,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxInputGroupActions,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxList,
  ComboboxPopup,
  ComboboxPortal,
  ComboboxPositioner,
  ComboboxTrigger,
} from "@/components/ui/combobox";
```

```tsx
interface Framework {
  label: string;
  value: string;
}

const frameworks: Framework[] = [
  { label: "Next.js", value: "nextjs" },
  { label: "Astro", value: "astro" },
  { label: "Remix", value: "remix" },
  { label: "SvelteKit", value: "sveltekit" },
  { label: "Nuxt", value: "nuxt" },
  { label: "SolidStart", value: "solidstart" },
  { label: "Qwik", value: "qwik" },
  { label: "Gatsby", value: "gatsby" },
];
```

```tsx
const id = useId();
```

```tsx
<Combobox items={frameworks}>
  <ComboboxControlGroup className="w-60">
    <Label htmlFor={id}>Framework</Label>
    <ComboboxInputGroup>
      <ComboboxInput id={id} placeholder="Select framework" />
      <ComboboxInputGroupActions>
        <ComboboxClear aria-label="Clear selection" />
        <ComboboxTrigger aria-label="Open popup">
          <ComboboxIcon />
        </ComboboxTrigger>
      </ComboboxInputGroupActions>
    </ComboboxInputGroup>
  </ComboboxControlGroup>
  <ComboboxPortal>
    <ComboboxPositioner>
      <ComboboxPopup>
        <ComboboxArrow />
        <ComboboxEmpty>No frameworks found.</ComboboxEmpty>
        <ComboboxList>
          {(framework: Framework) => (
            <ComboboxItem key={framework.value} value={framework}>
              <span>{framework.label}</span>
              <ComboboxItemIndicator />
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxPopup>
    </ComboboxPositioner>
  </ComboboxPortal>
</Combobox>
```

## Examples

### Sizes

_Note:_ On any mobile device, the input text uses the same text size as `large` does so the device does not zoom in to the `ComboboxInput`.

#### Small

{% demo name="ComboboxSmall" /%}

#### Medium

`medium` is set as default so it does not need to be explicitly set.

{% demo name="ComboboxMedium" /%}

#### Large

{% demo name="ComboboxLarge" /%}

### Multiple

{% demo name="ComboboxMultiple" /%}

### Grouped

{% demo name="ComboboxGrouped" /%}

### Async search

{% demo name="ComboboxAsyncSearch" /%}

### Modal

{% demo name="ComboboxModal" /%}

### Disabled

{% demo name="ComboboxDisabled" /%}

### Clear button disabled

{% demo name="ComboboxClearDisabled" /%}

### Item disabled

{% demo name="ComboboxItemDisabled" /%}

### Invalid

{% demo name="ComboboxInvalid" /%}

## API reference

### Combobox

| Prop   | Type                                 | Default    |
| ------ | ------------------------------------ | ---------- |
| `size` | `"small"` \| `"medium"` \| `"large"` | `"medium"` |

### ComboboxControlGroup

Renders a `div` element.

| Prop     | Type                 | Default |
| -------- | -------------------- | ------- |
| `render` | `React.ReactElement` | -       |

To see more information about the `render` prop, visit Base UI's [`useRender`](https://base-ui.com/react/utils/use-render) function documentation.

### ComboboxInputGroupActions

Renders a `div` element.

| Prop     | Type                 | Default |
| -------- | -------------------- | ------- |
| `render` | `React.ReactElement` | -       |

To see more information about the `render` prop, visit Base UI's [`useRender`](https://base-ui.com/react/utils/use-render) function documentation.

## Credits

### Base UI

To view the full API reference and more information about the `Combobox` component, please visit [Base UI Combobox](https://base-ui.com/react/components/combobox).
