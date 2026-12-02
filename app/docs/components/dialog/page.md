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

### Outside scroll

<!-- TODO: Add after Scroll Area -->

### Inside scroll

<!-- TODO: Add after Scroll Area -->

### Outside element

{% demo name="DialogOutsideElement" /%}

## API reference

### Dialog

| Prop      | Type      | Default |
| --------- | --------- | ------- |
| `outside` | `boolean` | `false` |

## Credits

### Base UI

To view the full API reference and more information about the `Dialog` component, please visit [Base UI Dialog](https://base-ui.com/react/components/dialog).
