"use client";

import { RadioGroup as BaseRadioGroup, Radio as BaseRadio } from "@base-ui/react";

import { mergeClassName } from "@/lib/merge-tv";

import { radioGroup } from "./radio-group.styles";

type RadioGroupProps<TValue = any> = BaseRadioGroup.Props<TValue>;

function RadioGroup<TValue = any>({ className, ...props }: RadioGroupProps<TValue>) {
  return (
    <BaseRadioGroup<TValue>
      data-slot="radio-group"
      className={mergeClassName(radioGroup().group(), className)}
      {...props}
    />
  );
}

type RadioProps<TValue = any> = BaseRadio.Root.Props<TValue>;

function Radio<TValue = any>({ className, ...props }: RadioProps<TValue>) {
  return (
    <BaseRadio.Root<TValue>
      data-slot="radio"
      className={mergeClassName(radioGroup().root(), className)}
      {...props}
    />
  );
}

type RadioIndicatorProps = BaseRadio.Indicator.Props;

function RadioIndicator({ className, ...props }: RadioIndicatorProps) {
  return (
    <BaseRadio.Indicator
      data-slot="radio-indicator"
      className={mergeClassName(radioGroup().indicator(), className)}
      {...props}
    />
  );
}

export { RadioGroup, Radio, RadioIndicator };
