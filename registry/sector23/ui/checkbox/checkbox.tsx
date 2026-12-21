"use client";

import { Checkbox as BaseCheckbox } from "@base-ui/react";
import { Check, Minus } from "lucide-react";
import { useState } from "react";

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

function CheckboxIndicatorIcon({
  checked,
  indeterminate,
}: {
  checked: boolean;
  indeterminate: boolean;
}) {
  const [lastIcon, setLastIcon] = useState<"check" | "minus">(indeterminate ? "minus" : "check");

  if (indeterminate && lastIcon !== "minus") {
    setLastIcon("minus");
  } else if (checked && !indeterminate && lastIcon !== "check") {
    setLastIcon("check");
  }

  const icon = indeterminate ? "minus" : checked ? "check" : lastIcon;

  return icon === "minus" ? <Minus /> : <Check />;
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
              <span {...indicatorProps}>
                <CheckboxIndicatorIcon
                  checked={state.checked}
                  indeterminate={state.indeterminate}
                />
              </span>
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
