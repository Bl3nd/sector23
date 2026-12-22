---
title: Autocomplete
nextjs:
  metadata:
    title: Autocomplete
---

# Autocomplete

An input that suggests matching options as you type.

{% demo name="AutocompleteDefault" /%}

## Installation

{% callout %}
Complete [Get started](/docs/getting-started) and set up your project before installing this component.
{% /callout %}

{% install name="autocomplete" /%}

## Usage

```tsx
"use client";

import { useId } from "react";

import {
  Autocomplete,
  AutocompleteArrow,
  AutocompleteClear,
  AutocompleteControlGroup,
  AutocompleteEmpty,
  AutocompleteIcon,
  AutocompleteInput,
  AutocompleteInputGroup,
  AutocompleteInputGroupActions,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
  AutocompletePortal,
  AutocompletePositioner,
  AutocompleteTrigger,
} from "@/components/ui/autocomplete";
```

```tsx
interface Tag {
  id: string;
  value: string;
}

const tags: Tag[] = [
  { id: "t1", value: "feature" },
  { id: "t2", value: "fix" },
  { id: "t3", value: "bug" },
  { id: "t4", value: "docs" },
  { id: "t5", value: "refactor" },
  { id: "t6", value: "performance" },
  { id: "t7", value: "accessibility" },
  { id: "t8", value: "testing" },
];
```

```tsx
const id = useId();
```

```tsx
<Autocomplete items={tags}>
  <AutocompleteControlGroup className="w-60">
    <Label htmlFor={id}>Search tags</Label>
    <AutocompleteInputGroup>
      <AutocompleteInput id={id} placeholder="e.g. feature" />
      <AutocompleteInputGroupActions>
        <AutocompleteClear aria-label="Clear input" />
        <AutocompleteTrigger aria-label="Open popup">
          <AutocompleteIcon />
        </AutocompleteTrigger>
      </AutocompleteInputGroupActions>
    </AutocompleteInputGroup>
  </AutocompleteControlGroup>
  <AutocompletePortal>
    <AutocompletePositioner>
      <AutocompletePopup>
        <AutocompleteArrow />
        <AutocompleteEmpty>No tags found.</AutocompleteEmpty>
        <AutocompleteList>
          {(tag: Tag) => (
            <AutocompleteItem key={tag.id} value={tag}>
              {tag.value}
            </AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompletePopup>
    </AutocompletePositioner>
  </AutocompletePortal>
</Autocomplete>
```

## Examples

### Sizes

_Note:_ On any mobile device, the input text uses the same text size as `large` does so the device does not zoom in to the `AutocompleteInput`.

#### Small

{% demo name="AutocompleteSmall" /%}

#### Medium

`medium` is set as default so it does not need to be explicitly set.

{% demo name="AutocompleteMedium" /%}

#### Large

{% demo name="AutocompleteLarge" /%}

### Grouped

{% demo name="AutocompleteGrouped" /%}

### Async search

{% demo name="AutocompleteAsyncSearch" /%}

### Modal

{% demo name="AutocompleteModal" /%}

### Disabled

{% demo name="AutocompleteDisabled" /%}

### Clear button disabled

{% demo name="AutocompleteClearDisabled" /%}

### Item disabled

{% demo name="AutocompleteItemDisabled" /%}

### Invalid

_Note:_ When you do **not** want to show an empty message, remove the `AutocompleteArrow` and put the `data-empty:hidden` class on the `AutocompletePositioner`.

{% demo name="AutocompleteInvalid" /%}

## API reference

### Autocomplete

| Prop   | Type                                 | Default    |
| ------ | ------------------------------------ | ---------- |
| `size` | `"small"` \| `"medium"` \| `"large"` | `"medium"` |

### AutocompleteControlGroup

Renders a `div` element.

| Prop     | Type                 | Default |
| -------- | -------------------- | ------- |
| `render` | `React.ReactElement` | -       |

To see more information about the `render` prop, visit Base UI's [`useRender`](https://base-ui.com/react/utils/use-render) function documentation.

### AutocompleteInputGroupActions

Renders a `div` element.

| Prop     | Type                 | Default |
| -------- | -------------------- | ------- |
| `render` | `React.ReactElement` | -       |

To see more information about the `render` prop, visit Base UI's [`useRender`](https://base-ui.com/react/utils/use-render) function documentation.

## Credits

### Base UI

To view the full API reference and more information about the `Autocomplete` component, please visit [Base UI Autocomplete](https://base-ui.com/react/components/autocomplete).
