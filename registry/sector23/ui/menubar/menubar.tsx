"use client";

import { Menubar as BaseMenubar } from "@base-ui/react";

import { mergeClassName } from "@/lib/merge-tv";

import type { MenubarVariantProps } from "./menubar.styles";

import { menubar } from "./menubar.styles";

type MenubarProps = BaseMenubar.Props & MenubarVariantProps;

function Menubar({ outline, className, ...props }: MenubarProps) {
  return (
    <BaseMenubar
      data-slot="menubar"
      className={mergeClassName(menubar({ outline }), className)}
      {...props}
    />
  );
}

export { Menubar };
