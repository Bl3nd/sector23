---
title: Alert Dialog
nextjs:
  metadata:
    title: Alert Dialog
---

# Alert Dialog

A modal that requires the user to confirm or cancel before continuing.

{% demo name="AlertDialogDefault" /%}

## Installation

{% callout %}
Complete [Get started](/docs/getting-started) and set up your project before installing this component.
{% /callout %}

{% install name="alert-dialog" /%}

## Usage

```tsx
import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
```

```tsx
<AlertDialog>
  <AlertDialogTrigger render={<Button variant="destructive" />}>Delete account</AlertDialogTrigger>
  <AlertDialogPortal>
    <AlertDialogBackdrop />
    <AlertDialogPopup>
      <AlertDialogHeader>
        <AlertDialogTitle>Delete account?</AlertDialogTitle>
        <AlertDialogDescription>
          This action cannot be undone. Your account and all associated data will be permanently
          removed.
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogClose render={<Button variant="outline" />}>Cancel</AlertDialogClose>
        <Button render={<Button variant="destructive" />}>Delete account</Button>
      </AlertDialogFooter>
    </AlertDialogPopup>
  </AlertDialogPortal>
</AlertDialog>
```

## Examples

### Nested dialogs

{% demo name="AlertDialogNested" /%}

### More examples

[Base UI](https://base-ui.com/react/components/alert-dialog#examples) has more examples such as detaching a trigger or multiple triggers and opening an `AlertDialog` from a `Menu`.

## API reference

### AlertDialogHeader

Renders a `div` element.

| Prop     | Type                 | Default |
| -------- | -------------------- | ------- |
| `render` | `React.ReactElement` | -       |

To see more information about the `render` prop, visit Base UI's [`useRender`](https://base-ui.com/react/utils/use-render) function documentation.

### AlertDialogFooter

Renders a `div` element.

| Prop     | Type                 | Default |
| -------- | -------------------- | ------- |
| `render` | `React.ReactElement` | -       |

To see more information about the `render` prop, visit Base UI's [`useRender`](https://base-ui.com/react/utils/use-render) function documentation.

## Credits

### Base UI

To view the full API reference and more information about the `AlertDialog` component, please visit [Base UI Alert Dialog](https://base-ui.com/react/components/alert-dialog).
