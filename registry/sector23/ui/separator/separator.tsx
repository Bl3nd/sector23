"use client";

import { Separator as BaseSeparator } from "@base-ui/react";

import { mergeClassName } from "@/lib/merge-tv";

import { separator } from "./separator.styles";

type SeparatorProps = BaseSeparator.Props;

function Separator({ className, ...props }: SeparatorProps) {
  return (
    <BaseSeparator
      data-slot="separator"
      className={mergeClassName(separator(), className)}
      {...props}
    />
  );
}

export { Separator };
