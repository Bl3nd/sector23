"use client";

import { Checkbox as BaseCheckbox } from "@base-ui/react";
import { Check, Minus } from "lucide-react";

import { mergeClassName } from "@/lib/merge-tv";

import { checkbox } from "./checkbox.styles";

type CheckboxProps = BaseCheckbox.Root.Props;

function Checkbox({ className, ...props }: CheckboxProps) {
  return (
    <BaseCheckbox.Root
      data-slot="checkbox"
      className={mergeClassName(checkbox().root(), className)}
      {...props}
    />
  );
}

type CheckboxIndicatorProps = BaseCheckbox.Indicator.Props;

function CheckboxIndicator({ className, children, render, ...props }: CheckboxIndicatorProps) {
  return (
    <BaseCheckbox.Indicator
      data-slot="checkbox-indicator"
      className={mergeClassName(checkbox().indicator(), className)}
      render={
        render ??
        (children == null
          ? (indicatorProps, state) => (
              <span {...indicatorProps}>{state.indeterminate ? <Minus /> : <Check />}</span>
            )
          : undefined)
      }
      {...props}
    >
      {children}
    </BaseCheckbox.Indicator>
  );
}

export { Checkbox, CheckboxIndicator };
