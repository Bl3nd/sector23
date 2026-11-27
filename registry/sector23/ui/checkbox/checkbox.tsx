"use client";

import { Checkbox as BaseCheckbox } from "@base-ui/react";
import { Check, Minus } from "lucide-react";
import { createContext, useContext } from "react";

import { mergeClassName } from "@/lib/merge-tv";

import type { CheckboxVariantProps } from "./checkbox.styles";

import { checkbox } from "./checkbox.styles";

type CheckboxContext = CheckboxVariantProps;

const CheckboxContext = createContext<CheckboxContext>({
  size: "medium",
});

function useCheckbox() {
  return useContext(CheckboxContext);
}

type CheckboxProps = BaseCheckbox.Root.Props & CheckboxVariantProps;

function Checkbox({ size, className, children, ...props }: CheckboxProps) {
  return (
    <CheckboxContext.Provider value={{ size }}>
      <BaseCheckbox.Root
        data-slot="checkbox"
        className={mergeClassName(checkbox({ size }).root(), className)}
        {...props}
      >
        {children}
      </BaseCheckbox.Root>
    </CheckboxContext.Provider>
  );
}

type CheckboxIndicatorProps = BaseCheckbox.Indicator.Props;

function CheckboxIndicator({ className, children, render, ...props }: CheckboxIndicatorProps) {
  const { size } = useCheckbox();

  return (
    <BaseCheckbox.Indicator
      data-slot="checkbox-indicator"
      className={mergeClassName(checkbox({ size }).indicator(), className)}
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
