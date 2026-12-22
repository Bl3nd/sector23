---
title: Navigation Menu
nextjs:
  metadata:
    title: Navigation Menu
---

# Navigation Menu

A list of links that can open panels of related links.

{% demo name="NavigationMenuDefault" /%}

## Installation

{% callout %}
Complete [Get started](/docs/getting-started) and set up your project before installing this component.
{% /callout %}

{% install name="navigation-menu" /%}

## Usage

```tsx
import {
  NavigationMenu,
  NavigationMenuArrow,
  NavigationMenuContent,
  NavigationMenuIcon,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuPopup,
  NavigationMenuPortal,
  NavigationMenuPositioner,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu";
```

```tsx
<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>
        Product
        <NavigationMenuIcon />
      </NavigationMenuTrigger>
      <NavigationMenuContent>
        <ul className="grid list-none grid-cols-1 sm:grid-cols-2">
          <li>
            <Link href="#analytics">
              <h3>Analytics</h3>
              <p className="font-normal text-muted-foreground">
                Track real-time traffic and conversion metrics.
              </p>
            </Link>
          </li>
          <li>
            <Link href="#automations">
              <h3>Automations</h3>
              <p className="font-normal text-muted-foreground">
                Trigger workflows from webhooks and schedules.
              </p>
            </Link>
          </li>
          <li>
            <Link href="#integrations">
              <h3>Integrations</h3>
              <p className="font-normal text-muted-foreground">
                Connect your existing tools and data sources.
              </p>
            </Link>
          </li>
        </ul>
      </NavigationMenuContent>
    </NavigationMenuItem>

    <NavigationMenuItem>
      <NavigationMenuTrigger>
        Resources
        <NavigationMenuIcon />
      </NavigationMenuTrigger>
      <NavigationMenuContent>
        <ul className="flex list-none flex-col justify-center">
          <li>
            <Link href="#documentation">
              <h3>Documentation</h3>
              <p className="font-normal text-muted-foreground">
                Guides, API references, and SDK examples.
              </p>
            </Link>
          </li>
          <li>
            <Link href="#changelog">
              <h3>Changelog</h3>
              <p className="font-normal text-muted-foreground">
                Recent improvements and platform updates.
              </p>
            </Link>
          </li>
          <li>
            <Link href="#status">
              <h3>Status</h3>
              <p className="font-normal text-muted-foreground">
                Live uptime monitoring and incident history.
              </p>
            </Link>
          </li>
        </ul>
      </NavigationMenuContent>
    </NavigationMenuItem>

    <NavigationMenuItem>
      <Link href="#pricing">Pricing</Link>
    </NavigationMenuItem>
  </NavigationMenuList>

  <NavigationMenuPortal>
    <NavigationMenuPositioner>
      <NavigationMenuPopup>
        <NavigationMenuArrow />
        <NavigationMenuViewport />
      </NavigationMenuPopup>
    </NavigationMenuPositioner>
  </NavigationMenuPortal>
</NavigationMenu>
```

## Examples

### Variants

#### Default

{% demo name="NavigationMenuDefaultVariant" /%}

#### Ghost

{% demo name="NavigationMenuGhost" /%}

### Sizes

#### Small

{% demo name="NavigationMenuSmall" /%}

#### Medium

`"medium"` is set as default so it does not need to be explicitly set.

{% demo name="NavigationMenuMedium" /%}

#### Large

{% demo name="NavigationMenuLarge" /%}

### Nested submenu

{% demo name="NavigationMenuNestedSubmenu" /%}

### Nested inline submenu

{% demo name="NavigationMenuNestedInline" /%}

### Disabled

{% demo name="NavigationMenuDisabled" /%}

## API reference

### Navigation Menu

| Prop      | Type                                 | Default     |
| --------- | ------------------------------------ | ----------- |
| `variant` | `"default"` \| `"ghost"`             | `"default"` |
| `size`    | `"small"` \| `"medium"` \| `"large"` | `"medium"`  |

## Credits

### Base UI

To view the full API reference and more information about the `NavigationMenu` component, please visit [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu).
