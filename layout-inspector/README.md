# How to measure spacing in the browser with layout-inspector

Use this guide to see padding, gaps, and the distance between components while you build a component library. The inspector draws the numbers on top of your page. It never writes styles to your elements.

## Mount the inspector

1. Call `mountLayoutInspector` once on the client, after the document exists.

   ```ts
   import { mountLayoutInspector } from "layout-inspector";

   const dispose = mountLayoutInspector();
   ```

2. Call `dispose()` when you want the inspector gone. A second mount shares the first instance, and the instance goes away when the last disposer runs. Calling a disposer twice does nothing.

The library has no options and does not check `NODE_ENV`. Decide in your own code when to mount it. Sector23 mounts it only in development, in `app/components/layout-inspector-mount.tsx`.

## Turn it on and read a component

1. Press Ctrl+Shift+` to turn the inspector on. On macOS this is still Control, not Command.
2. Move the pointer over a component. You should see an outline around the box under the pointer. An icon whose CSS sets `pointer-events: none` is still selected. Words laid out beside an element in a flex or grid parent are their own box, so the gap between an icon and its label is measurable.
3. Read the numbers on the outline.
   - Green lines show padding, drawn inward from the padding edge.
   - Orange lines show a gap between siblings that matches the `gap` declared on the parent. Purple lines show any other distance to a sibling, which is margin.
   - Gray lines run from the box edge to the edge of its containing block.

A side with no neighbor, or with a distance that rounds to zero, has no line. Every number is a whole pixel.

## Measure the distance between two components

1. Move the pointer over the first component and click. The click pins it.
2. Move the pointer over a different component. You should see both outlines and only the distance between them. Boxes that touch show `0`. Boxes that overlap show the inset on each side.
3. Click the pinned component again to unpin it, or click another component to pin that one instead.

## Step back and turn it off

- Press Esc once to unpin and return to the live view.
- Press Esc again to turn the inspector off.
- Press Ctrl+Shift+` at any time to turn it off.

The inspector consumes Esc only when it has something to undo, so Esc still reaches your page while the inspector is off. It ignores keys typed into inputs, textareas, selects, and contenteditable elements, and it ignores held keys.

## Expect clicks to stop at the inspector

While the inspector is on, a primary click pins an element and does not reach the page. Buttons do not fire, links do not open, and an open popover stays open. Turn the inspector off to use the page.

## Keep the folder portable

The folder imports nothing from the app, so you can move it to its own repo. It needs a browser with `requestAnimationFrame` and Shadow DOM. When the browser supports the Popover API, the overlay sits in the top layer and paints above open dialogs. Without it, the overlay is a fixed element and dialogs can cover it.

## Run the tests

From the Sector23 root, run `bun test layout-inspector`. The tests cover the state machine, the key bindings, and the numbers each label shows. They need no browser.
