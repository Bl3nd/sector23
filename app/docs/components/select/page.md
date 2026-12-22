---
title: Select
nextjs:
  metadata:
    title: Select
---

# Select

A popup list of options for choosing a value.

{% demo name="SelectDefault" /%}

## Installation

{% callout %}
Complete [Get started](/docs/getting-started) and set up your project before installing this component.
{% /callout %}

{% install name="select" /%}

## Usage

```tsx
import {
  Select,
  SelectIcon,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectLabel,
  SelectList,
  SelectPopup,
  SelectPortal,
  SelectPositioner,
  SelectScrollDownArrow,
  SelectScrollUpArrow,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
```

```tsx
const fonts = [
  { label: "Sans-serif", value: "sans" },
  { label: "Serif", value: "serif" },
  { label: "Monospace", value: "mono" },
  { label: "Cursive", value: "cursive" },
];
```

```tsx
<div className="flex flex-col gap-1.5">
  <Select items={fonts}>
    <SelectLabel>Font</SelectLabel>
    <SelectTrigger className="w-56">
      <SelectValue placeholder="Select font" />
      <SelectIcon />
    </SelectTrigger>
    <SelectPortal>
      <SelectPositioner>
        <SelectPopup>
          <SelectScrollUpArrow />
          <SelectList>
            {fonts.map(({ label, value }) => (
              <SelectItem key={value} value={value}>
                <SelectItemText>{label}</SelectItemText>
                <SelectItemIndicator />
              </SelectItem>
            ))}
          </SelectList>
          <SelectScrollDownArrow />
        </SelectPopup>
      </SelectPositioner>
    </SelectPortal>
  </Select>
</div>
```

## Examples

### Sizes

#### Small

{% demo name="SelectSmall" /%}

#### Medium

`"medium"` is set as default so it does not need to be explicitly set.

{% demo name="SelectMedium" /%}

#### Large

{% demo name="SelectLarge" /%}

### Multiple

{% demo name="SelectMultiple" /%}

### Object values

{% demo name="SelectObjectValues" /%}

### Grouped

{% demo name="SelectGrouped" /%}

### Not overlapping

{% demo name="SelectNotOverlapping" /%}

### Modal

{% demo name="SelectModal" /%}

### Filtering

{% demo name="SelectFiltering" /%}

### Disabled

{% demo name="SelectDisabled" /%}

### Item disabled

{% demo name="SelectItemDisabled" /%}

### Invalid

{% demo name="SelectInvalid" /%}

## API reference

### Select

| Prop   | Type                           | Default  |
| ------ | ------------------------------ | -------- |
| `size` | `small` \| `medium` \| `large` | `medium` |

## Credits

### Base UI

To view the full API reference and more information about the `Select` component, please visit [Base UI Select](https://base-ui.com/react/components/select).
