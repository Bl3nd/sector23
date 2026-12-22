---
title: Get started
description: Install and configure Sector23 components in your React and Tailwind CSS project.
nextjs:
  metadata:
    title: Get started
---

# Get started

Sector23 is a shadcn registry of React components built on [Base UI](https://base-ui.com/), [Tailwind CSS](https://tailwindcss.com/) v4, and [tailwind-variants](https://www.tailwind-variants.org/). Add only the components you need into your project and edit the source however you like.

## Prerequisites

Sector23 requires a React project configured with Tailwind CSS v4 and the [shadcn CLI](https://ui.shadcn.com/docs/cli).

If you have not initialized shadcn in your project yet, run:

{% command command="npx shadcn@latest init" /%}

Sector23 components use standard shadcn CSS variables (`--primary`, `--border`, `--muted`, and so on) with dark mode values under `.dark`, so they work with your existing shadcn theme out of the box.

## Configure the registry

Add the `@sector23` namespace to your `components.json` file so the shadcn CLI can install components and resolve shared utilities such as `@sector23/merge-tv`:

```json {% title="components.json" %}
{
  "registries": {
    "@sector23": "https://sector23.vercel.app/r/{name}.json"
  }
}
```

The CLI uses the `ui` and `lib` aliases in `components.json` to decide where component folders and helper files are written (by default `components/ui` and `lib`).

## Install a component

Install any component by name with the shadcn CLI:

{% command command="npx shadcn@latest add @sector23/button" /%}

You can also install multiple components in a single command:

{% command command="npx shadcn@latest add @sector23/button @sector23/dialog @sector23/input" /%}

When you add a component, the CLI copies its files into your project, installs any required npm dependencies (`@base-ui/react`, `tailwind-variants`, and `lucide-react` when the component uses icons), and adds any easing tokens the component needs to your CSS file.

| File                                    | Purpose                                                                                 |
| --------------------------------------- | --------------------------------------------------------------------------------------- |
| `components/ui/<name>/<name>.tsx`       | Component implementation wrapping Base UI primitives.                                   |
| `components/ui/<name>/<name>.styles.ts` | `tailwind-variants` slots, variants, and sizes for styling.                             |
| `components/ui/<name>/index.ts`         | Public exports for the component.                                                       |
| `lib/merge-tv.ts`                       | Merges `tailwind-variants` classes with caller `className` strings and state functions. |

Once installed, import and use the component like any other file in your codebase:

```tsx
import { Button } from "@/components/ui/button";

export function Example() {
  return <Button>Save changes</Button>;
}
```

## Add the Sector23 theme (optional)

Components work with any shadcn-compatible Tailwind CSS v4 theme, so installing the Sector23 theme is completely optional.

If you want Sector23's full light and dark color palette, border radius scale, shadows, font variables, and easing tokens, install `@sector23/theme`:

{% command command="npx shadcn@latest add @sector23/theme" /%}

The theme references `Asap` (`--font-sans`), `Fraunces` (`--font-serif`), and `JetBrains Mono` (`--font-mono`) with system font fallbacks. Load those fonts in your app (for example with `next/font/google`) or override the `--font-*` variables in your CSS to use your own typeface.

## Portal stacking context

Base UI renders popups such as dialogs, popovers, selects, menus, tooltips, drawers, and toasts in portals. Wrap your application content in a root stacking context with `isolate` so portaled overlays always render above page content:

```tsx {% title="app/layout.tsx" %}
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="isolate">{children}</div>
      </body>
    </html>
  );
}
```

See the [Base UI Quick Start](https://base-ui.com/react/overview/quick-start) for additional setup details.

## Customizing components

### One-off overrides

Pass a `className` prop directly to any component part. Sector23 merges classes through `mergeClassName` (`twMerge`), so conflicting Tailwind utilities resolve in your favor. Base UI's function `className` callback is also supported.

```tsx
<Button className="rounded-full px-6">Continue</Button>
```

### Global changes

Because the component source lives in your repository, you can edit any component's `.styles.ts` file to change its base styles, variants, sizes, or default variants everywhere in your app.
