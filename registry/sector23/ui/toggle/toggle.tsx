"use client";

import { Toggle as BaseToggle } from "@base-ui/react";

import { mergeClassName } from "@/lib/merge-tv";

import type { ToggleVariantProps } from "./toggle.styles";

import { toggle } from "./toggle.styles";

type ToggleProps<TValue extends string = string> = BaseToggle.Props<TValue> & ToggleVariantProps;

function Toggle<TValue extends string = string>({
  size,
  className,
  ...props
}: ToggleProps<TValue>) {
  return (
    <BaseToggle<TValue>
      data-slot="toggle"
      className={mergeClassName(toggle({ size }), className)}
      {...props}
    />
  );
}

export { Toggle };
