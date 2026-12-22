---
title: Tabs
nextjs:
  metadata:
    title: Tabs
---

# Tabs

A set of panels where one is shown at a time.

{% demo name="TabsDefault" /%}

## Installation

{% callout %}
Complete [Get started](/docs/getting-started) and set up your project before installing this component.
{% /callout %}

{% install name="tabs" /%}

## Usage

```tsx
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "@/components/ui/tabs";
```

```tsx
<Tabs defaultValue="overview">
  <TabsList>
    <TabsTab value="overview">Overview</TabsTab>
    <TabsTab value="projects">Projects</TabsTab>
    <TabsTab value="settings">Settings</TabsTab>
    <TabsIndicator renderBeforeHydration />
  </TabsList>
  <div className="grid min-h-24 w-full max-w-md grid-cols-1">
    <TabsPanel value="overview">
      <h3 className="font-medium text-foreground">Workspace overview</h3>
      <p className="mt-1 text-muted-foreground">
        Track recent deployments, active team members, and current usage across your workspace.
      </p>
    </TabsPanel>
    <TabsPanel value="projects">
      <h3 className="font-medium text-foreground">Active projects</h3>
      <p className="mt-1 text-muted-foreground">
        Manage repositories, environment variables, and preview builds for each project.
      </p>
    </TabsPanel>
    <TabsPanel value="settings">
      <h3 className="font-medium text-foreground">Workspace settings</h3>
      <p className="mt-1 text-muted-foreground">
        Configure billing details, access permissions, and notification preferences.
      </p>
    </TabsPanel>
  </div>
</Tabs>
```

## Examples

### Variants

#### Default

{% demo name="TabsDefaultVariant" /%}

#### Line

{% demo name="TabsLine" /%}

### Vertical

{% demo name="TabsVertical" /%}

### Animated

{% demo name="TabsAnimated" /%}

### Tab disabled

{% demo name="TabsTabDisabled" /%}

## API reference

### Tabs

| Prop       | Type                    | Default     |
| ---------- | ----------------------- | ----------- |
| `variant`  | `"default"` \| `"line"` | `"default"` |
| `animated` | `boolean`               | `false`     |

## Credits

### Base UI

To view the full API reference and more information about the `Tabs` component, please visit [Base UI Tabs](https://base-ui.com/react/components/tabs).
