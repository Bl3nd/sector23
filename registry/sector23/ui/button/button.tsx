"use client";

import { Button as BaseButton } from "@base-ui/react";

import { mergeClassName } from "@/lib/merge-tv";

import type { ButtonVariantProps } from "./button.styles";

import { button } from "./button.styles";

type ButtonProps = BaseButton.Props & ButtonVariantProps;

function Button({ variant, size, className, ...props }: ButtonProps) {
  return (
    <BaseButton
      data-slot="button"
      className={mergeClassName(button({ variant, size }), className)}
      {...props}
    />
  );
}

export { Button };
