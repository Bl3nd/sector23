"use client";

import { Input as BaseInput } from "@base-ui/react";

import { mergeClassName } from "@/lib/merge-tv";

import type { InputVariantProps } from "./input.styles";

import { input } from "./input.styles";

type InputProps = Omit<BaseInput.Props, "size"> & InputVariantProps;

function Input({ size, className, ...props }: InputProps) {
  return (
    <BaseInput
      data-slot="input"
      className={mergeClassName(input({ size }), className)}
      {...props}
    />
  );
}

export { Input };
