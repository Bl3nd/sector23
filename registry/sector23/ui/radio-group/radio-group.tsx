"use client";

import { RadioGroup as BaseRadioGroup, Radio as BaseRadio } from "@base-ui/react";

import { mergeClassName } from "@/lib/merge-tv";

import { radioGroup } from "./radio-group.styles";

type RadioGroupProps<Value> = BaseRadioGroup.Props<Value>;

function RadioGroup<Value>({ className, ...props }: RadioGroupProps<Value>) {
  return (
    <BaseRadioGroup<Value>
      data-slot="radio-group"
      className={mergeClassName(radioGroup().group(), className)}
      {...props}
    />
  );
}

type RadioProps<Value> = BaseRadio.Root.Props<Value>;

function Radio<Value>({ className, ...props }: RadioProps<Value>) {
  return (
    <BaseRadio.Root<Value>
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
