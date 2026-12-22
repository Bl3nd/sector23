---
title: Listbox
nextjs:
  metadata:
    title: Listbox
---

# Listbox

An always-visible list of options for selecting one or more values.

{% demo name="ListboxDefault" /%}

## Installation

{% callout %}
Complete [Get started](/docs/getting-started) and set up your project before installing this component.
{% /callout %}

{% install name="listbox" /%}

## Usage

```tsx
import {
  ListBox,
  ListboxItem,
  ListboxItemIndicator,
  ListboxLabel,
  ListboxList,
} from "@/components/ui/listbox";
```

```tsx
const items = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Blueberry", value: "blueberry" },
  { label: "Grapes", value: "grapes" },
  { label: "Pineapple", value: "pineapple" },
];
```

```tsx
<ListBox defaultValue="apple">
  <div className="flex w-60 flex-col gap-1.5 rounded-lg border border-border p-3">
    <ListboxLabel>Fruit</ListboxLabel>
    <ListboxList>
      {items.map((item) => (
        <ListboxItem key={item.value} value={item.value}>
          <span>{item.label}</span>
          <ListboxItemIndicator />
        </ListboxItem>
      ))}
    </ListboxList>
  </div>
</ListBox>
```

## Examples

### Sizes

#### Small

{% demo name="ListboxSmall" /%}

#### Medium

`"medium"` is set as default so it does not need to be explicitly set.

{% demo name="ListboxMedium" /%}

#### Large

{% demo name="ListboxLarge" /%}

### Multiple

{% demo name="ListboxMultiple" /%}

### Opt-in multiple

{% demo name="ListboxOptInMultiple" /%}

### Grouped

{% demo name="ListboxGrouped" /%}

### Disabled

{% demo name="ListboxDisabled" /%}

### Item disabled

{% demo name="ListboxItemDisabled" /%}

## API reference

### Listbox

| Prop   | Type                                 | Default    |
| ------ | ------------------------------------ | ---------- |
| `size` | `"small"` \| `"medium"` \| `"large"` | `"medium"` |

## Credits

### Base UI

To view the full API reference and more information about the `Listbox` component, please visit [Base UI Listbox](https://base-ui.com/react/components/listbox).
