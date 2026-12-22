---
title: Drawer
nextjs:
  metadata:
    title: Drawer
---

# Drawer

A panel that slides in from the edge of the screen and can be dismissed by swiping.

{% demo name="DrawerDefault" /%}

## Installation

{% callout %}
Complete [Get started](/docs/getting-started) and set up your project before installing this component.
{% /callout %}

{% install name="drawer" /%}

## Usage

```tsx
import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerPopup,
  DrawerPortal,
  DrawerTitle,
  DrawerTrigger,
  DrawerViewport,
} from "@/components/ui/drawer";
```

```tsx
<Drawer>
  <DrawerTrigger render={<Button variant="outline" size="icon-medium" />}>
    <PanelBottom />
  </DrawerTrigger>
  <DrawerPortal>
    <DrawerBackdrop />
    <DrawerViewport>
      <DrawerPopup>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Drawer</DrawerTitle>
            <DrawerDescription>
              A drawer is a panel that slides in from the side of the screen. It can be dismissed by
              swiping, clicking the close button, or by tapping outside the drawer.
            </DrawerDescription>
          </DrawerHeader>
          <div className="h-20 w-full bg-muted" />
          <DrawerFooter>
            <DrawerClose render={<Button variant="outline" />}>Close</DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </DrawerPopup>
    </DrawerViewport>
  </DrawerPortal>
</Drawer>
```

## Examples

### Swipe Directions

#### Down

The swipe direction is set to `down` as default so it does not need to be explicitly set. The example at the very top showcases this direction.

#### Up

{% demo name="DrawerUp" /%}

#### Left

{% demo name="DrawerLeft" /%}

#### Right

{% demo name="DrawerRight" /%}

### Nested

{% demo name="DrawerNested" /%}

### Snap points

_Note:_ Only swipe direction `down` is supported.

{% demo name="DrawerSnapPoints" /%}

### Virtual keyboard

{% demo name="DrawerVirtualKeyboard" /%}

### Indent

{% demo name="DrawerIndent" /%}

### Open with swipe

{% demo name="DrawerOpenWithSwipe" /%}

### More examples

[Base UI](https://base-ui.com/react/components/drawer#examples) has more examples such as detached triggers and a non-modal drawer.

## Credits

### Base UI

To view the full API reference and more information about the `Drawer` component, please visit [Base UI Drawer](https://base-ui.com/react/components/drawer).
