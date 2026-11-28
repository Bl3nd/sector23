"use client";

import { Toggle as BaseToggle } from "@base-ui/react";

import { mergeClassName } from "@/lib/merge-tv";

import type { ToggleVariantProps } from "./toggle.styles";

import { toggle } from "./toggle.styles";

type ToggleProps<Value extends string> = BaseToggle.Props<Value> & ToggleVariantProps;

function Toggle<Value extends string>({ size, className, ...props }: ToggleProps<Value>) {
  return (
    <BaseToggle<Value>
      data-slot="toggle"
      className={mergeClassName(toggle({ size }), className)}
      {...props}
    />
  );
}

export { Toggle };
