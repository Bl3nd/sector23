---
title: Accordion
nextjs:
  metadata:
    title: Accordion
---

# Accordion

A stack of sections that expand and collapse to show their content.

{% demo name="AccordionDefault" /%}

## Installation

{% callout %}
Complete [Get started](/docs/getting-started) and set up your project before installing this component.
{% /callout %}

{% install name="accordion" /%}

## Usage

```tsx
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/accordion";
```

```tsx
<Accordion className="w-full max-w-sm">
  <AccordionItem>
    <AccordionHeader>
      <AccordionTrigger>How do I reset my password?</AccordionTrigger>
    </AccordionHeader>
    <AccordionPanel>
      Select Forgot password on the sign-in screen and enter your email address. We will send you a
      link to choose a new password.
    </AccordionPanel>
  </AccordionItem>
  <AccordionItem>
    <AccordionHeader>
      <AccordionTrigger>Can I change my plan later?</AccordionTrigger>
    </AccordionHeader>
    <AccordionPanel>
      Yes. You can upgrade or downgrade your plan at any time from your billing settings, and
      changes take effect immediately.
    </AccordionPanel>
  </AccordionItem>
  <AccordionItem>
    <AccordionHeader>
      <AccordionTrigger>How do I export my workspace data?</AccordionTrigger>
    </AccordionHeader>
    <AccordionPanel>
      Open Workspace settings and select Export data to download a copy of your projects, members,
      and activity history.
    </AccordionPanel>
  </AccordionItem>
</Accordion>
```

## Examples

### Icon

To set another icon of your choice (or svg), use the `icon` prop provided on the `Accordion` part. If you do not want to have an icon, set `icon` to `null` or `false`.

{% demo name="AccordionIcon" /%}

### Disabled

{% demo name="AccordionDisabled" /%}

### Item disabled

{% demo name="AccordionItemDisabled" /%}

### More examples

[Base UI](https://base-ui.com/react/components/accordion#examples) has additional examples such as allowing multiple panels to be open and the `hiddenUntilFound` prop.

## API reference

### Accordion

| Prop   | Type                                      | Default           |
| ------ | ----------------------------------------- | ----------------- |
| `icon` | `React.ReactElement` \| `null` \| `false` | `<ChevronDown />` |

### AccordionPanel

| Prop           | Type                          | Default |
| -------------- | ----------------------------- | ------- |
| `contentProps` | `React.ComponentProps<"div">` | -       |

Passes props to the inner content `div` element inside `AccordionPanel`.

## Credits

### Base UI

To view the full API reference and more information about the `Accordion` component, please visit [Base UI Accordion](https://base-ui.com/react/components/accordion).
