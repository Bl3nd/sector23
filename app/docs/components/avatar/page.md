---
title: Avatar
nextjs:
  metadata:
    title: Avatar
---

# Avatar

A profile picture that falls back to initials if the image is unavailable.

{% demo name="AvatarDefault" /%}

## Installation

{% callout %}
Complete [Get started](/docs/getting-started) and set up your project before installing this component.
{% /callout %}

{% install name="avatar" /%}

## Usage

```tsx
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
```

```tsx
<Avatar>
  <AvatarImage src="..." width="48" height="48" />
  <AvatarFallback delay={600}>LT</AvatarFallback>
</Avatar>
```

## Credits

### Base UI

To view the full API reference and more information about the `Avatar` component, please visit [Base UI Avatar](https://base-ui.com/react/components/avatar).
