"use client";

import { Tabs as BaseTabs } from "@base-ui/react";
import { createContext, useContext } from "react";

import { mergeClassName } from "@/lib/merge-tv";

import type { TabsVariantProps } from "./tabs.styles";

import { tabs } from "./tabs.styles";

type TabsContext = TabsVariantProps;

const TabsContext = createContext<TabsContext>({
  variant: "default",
  animated: false,
});

function useTabs() {
  return useContext(TabsContext);
}

type TabsProps = BaseTabs.Root.Props & TabsVariantProps;

function Tabs({ variant, animated, className, children, ...props }: TabsProps) {
  return (
    <TabsContext.Provider value={{ variant, animated }}>
      <BaseTabs.Root
        data-slot="tabs"
        className={mergeClassName(tabs().root(), className)}
        {...props}
      >
        {children}
      </BaseTabs.Root>
    </TabsContext.Provider>
  );
}

type TabsListProps = BaseTabs.List.Props;

function TabsList({ className, ...props }: TabsListProps) {
  const { variant } = useTabs();

  return (
    <BaseTabs.List
      data-slot="tabs-list"
      className={mergeClassName(tabs({ variant }).list(), className)}
      {...props}
    />
  );
}

type TabsTabProps = BaseTabs.Tab.Props;

function TabsTab({ className, ...props }: TabsTabProps) {
  return (
    <BaseTabs.Tab
      data-slot="tabs-tab"
      className={mergeClassName(tabs().tab(), className)}
      {...props}
    />
  );
}

type TabsIndicatorProps = BaseTabs.Indicator.Props;

function TabsIndicator({ className, ...props }: TabsIndicatorProps) {
  const { variant } = useTabs();

  return (
    <BaseTabs.Indicator
      data-slot="tabs-indicator"
      className={mergeClassName(tabs({ variant }).indicator(), className)}
      {...props}
    />
  );
}

type TabsPanelProps = BaseTabs.Panel.Props;

function TabsPanel({ className, ...props }: TabsPanelProps) {
  const { animated } = useTabs();

  return (
    <BaseTabs.Panel
      data-slot="tabs-panel"
      className={mergeClassName(tabs({ animated }).panel(), className)}
      {...props}
    />
  );
}

export { Tabs, TabsList, TabsTab, TabsIndicator, TabsPanel };
