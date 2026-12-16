"use client";

import type { ComponentProps } from "react";

import { Collapsible as BaseCollapsible } from "@base-ui/react";

import { mergeClassName } from "@/lib/merge-tv";

import { collapsible } from "./collapsible.styles";

type CollapsibleProps = BaseCollapsible.Root.Props;

function Collapsible({ className, ...props }: CollapsibleProps) {
  return (
    <BaseCollapsible.Root
      data-slot="collapsible"
      className={mergeClassName(collapsible().root(), className)}
      {...props}
    />
  );
}

type CollapsibleTriggerProps = BaseCollapsible.Trigger.Props;

function CollapsibleTrigger({ className, ...props }: CollapsibleTriggerProps) {
  return (
    <BaseCollapsible.Trigger
      data-slot="collapsible-trigger"
      className={mergeClassName(collapsible().trigger(), className)}
      {...props}
    />
  );
}

type CollapsiblePanelProps = BaseCollapsible.Panel.Props & {
  contentProps?: ComponentProps<"div">;
};

function CollapsiblePanel({ contentProps, className, children, ...props }: CollapsiblePanelProps) {
  return (
    <BaseCollapsible.Panel
      data-slot="collapsible-panel"
      className={mergeClassName(collapsible().panel(), className)}
      {...props}
    >
      <div
        data-slot="collapsible-panel-content"
        className={collapsible().panelContent({ className: contentProps?.className })}
        {...contentProps}
      >
        {children}
      </div>
    </BaseCollapsible.Panel>
  );
}

export { Collapsible, CollapsibleTrigger, CollapsiblePanel };
