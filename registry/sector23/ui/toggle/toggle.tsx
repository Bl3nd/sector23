"use client";

import { Toggle as BaseToggle } from "@base-ui/react";

import { mergeClassName } from "@/lib/merge-tv";

import type { ToggleVariantProps } from "./toggle.styles";

import { toggle } from "./toggle.styles";

type ToggleProps = BaseToggle.Props & ToggleVariantProps;

function Toggle({ size, className, ...props }: ToggleProps) {
  return (
    <BaseToggle
      data-slot="toggle"
      className={mergeClassName(toggle({ size }), className)}
      {...props}
    />
  );
}

export { Toggle };
