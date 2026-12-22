---
title: Dialog
nextjs:
  metadata:
    title: Dialog
---

# Dialog

A modal window that overlays the page until the user closes it.

{% demo name="DialogDefault" /%}

## Installation

{% callout %}
Complete [Get started](/docs/getting-started) and set up your project before installing this component.
{% /callout %}

{% install name="dialog" /%}

## Usage

```tsx
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPopup,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
```

```tsx
<Dialog>
  <DialogTrigger render={<Button variant="outline" />}>Notice</DialogTrigger>
  <DialogPortal>
    <DialogBackdrop />
    <DialogPopup>
      <DialogHeader>
        <DialogTitle>Scheduled maintenance</DialogTitle>
        <DialogDescription>
          The dashboard will be read-only for 15 minutes this Sunday at 02:00 UTC while we upgrade
          our database.
        </DialogDescription>
      </DialogHeader>
      <DialogFooter>
        <DialogClose render={<Button variant="outline" />}>Close</DialogClose>
      </DialogFooter>
    </DialogPopup>
  </DialogPortal>
</Dialog>
```

## Examples

### Nested dialogs

{% demo name="DialogNested" /%}

### Inside scroll

{% demo name="DialogInsideScroll" /%}

### Outside scroll

{% demo name="DialogOutsideScroll" /%}

### Outside element

{% demo name="DialogOutsideElement" /%}

### More examples

[Base UI](https://base-ui.com/react/components/dialog#examples) has more examples such as detaching a trigger or multiple triggers, managing custom focus, and opening a `Dialog` from a `Menu`.

## API reference

### Dialog

| Prop      | Type      | Default |
| --------- | --------- | ------- |
| `outside` | `boolean` | `false` |

### DialogHeader

Renders a `div` element.

| Prop     | Type                 | Default |
| -------- | -------------------- | ------- |
| `render` | `React.ReactElement` | -       |

To see more information about the `render` prop, visit Base UI's [`useRender`](https://base-ui.com/react/utils/use-render) function documentation.

### DialogFooter

Renders a `div` element.

| Prop     | Type                 | Default |
| -------- | -------------------- | ------- |
| `render` | `React.ReactElement` | -       |

To see more information about the `render` prop, visit Base UI's [`useRender`](https://base-ui.com/react/utils/use-render) function documentation.

## Credits

### Base UI

To view the full API reference and more information about the `Dialog` component, please visit [Base UI Dialog](https://base-ui.com/react/components/dialog).
