---
title: Collapsible
nextjs:
  metadata:
    title: Collapsible
---

# Collapsible

A section that expands and collapses to show its content.

{% demo name="CollapsibleDefault" /%}

## Installation

{% callout %}
Complete [Get started](/docs/getting-started) and set up your project before installing this component.
{% /callout %}

{% install name="collapsible" /%}

## Usage

```tsx
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@/components/ui/collapsible";
```

```tsx
<Collapsible className="flex w-full max-w-xs flex-col">
  <CollapsibleTrigger className="group flex w-fit items-center gap-2 rounded-md border border-transparent px-2.5 py-1.5 text-sm font-medium text-foreground transition-[background-color,border-color,box-shadow] duration-150 ease-default outline-none hover:bg-accent hover:text-accent-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40 data-panel-open:bg-accent data-panel-open:text-accent-foreground">
    <ChevronRight className="size-3.5 text-muted-foreground transition-transform duration-150 ease-emphasized group-data-panel-open:rotate-90 motion-reduce:transition-none" />
    Recovery keys
  </CollapsibleTrigger>
  <CollapsiblePanel
    contentProps={{
      className:
        "mt-1.5 flex flex-col gap-1.5 rounded-md border border-border bg-muted/50 px-3 py-2.5 font-mono text-xs text-muted-foreground",
    }}
  >
    <div>4829-1735-6621</div>
    <div>9182-6407-5532</div>
    <div>3051-7924-9018</div>
  </CollapsiblePanel>
</Collapsible>
```

## Styling

_Note:_ This component has minimal default styling due to the amount of different ways it can be used.

## API reference

### CollapsiblePanel

| Prop           | Type                          | Default |
| -------------- | ----------------------------- | ------- |
| `contentProps` | `React.ComponentProps<"div">` | -       |

Passes props to the inner content `div` element inside `CollapsiblePanel`.

## Credits

### Base UI

To view the full API reference and more information about the `Collapsible` component, please visit [Base UI Collapsible](https://base-ui.com/react/components/collapsible).
