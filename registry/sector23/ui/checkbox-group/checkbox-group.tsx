"use client";

import { CheckboxGroup as BaseCheckboxGroup } from "@base-ui/react";

import { mergeClassName } from "@/lib/merge-tv";

import { checkboxGroup } from "./checkbox-group.styles";

type CheckboxGroupProps = BaseCheckboxGroup.Props;

function CheckboxGroup({ className, ...props }: CheckboxGroupProps) {
  return (
    <BaseCheckboxGroup
      data-slot="checkbox-group"
      className={mergeClassName(checkboxGroup(), className)}
      {...props}
    />
  );
}

export { CheckboxGroup };
