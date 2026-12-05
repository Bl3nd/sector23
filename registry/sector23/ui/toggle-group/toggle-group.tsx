"use client";

import { ToggleGroup as BaseToggleGroup } from "@base-ui/react";

import { mergeClassName } from "@/lib/merge-tv";

import { toggleGroup } from "./toggle-group.styles";

type ToggleGroupProps<Value extends string = string> = BaseToggleGroup.Props<Value>;

function ToggleGroup<Value extends string = string>({
  className,
  ...props
}: ToggleGroupProps<Value>) {
  return (
    <BaseToggleGroup<Value>
      data-slot="toggle-group"
      className={mergeClassName(toggleGroup(), className)}
      {...props}
    />
  );
}

export { ToggleGroup };
