"use client";

import { Fieldset as BaseFieldset } from "@base-ui/react";
import { createContext, useContext } from "react";

import { mergeClassName } from "@/lib/merge-tv";

import type { FieldsetVariantProps } from "./fieldset.styles";

import { fieldset } from "./fieldset.styles";

type FieldsetContext = FieldsetVariantProps;

const FieldsetContext = createContext<FieldsetContext>({
  outline: false,
});

function useFieldset() {
  return useContext(FieldsetContext);
}

type FieldsetProps = BaseFieldset.Root.Props & FieldsetVariantProps;

function Fieldset({ outline, className, children, ...props }: FieldsetProps) {
  return (
    <FieldsetContext.Provider value={{ outline }}>
      <BaseFieldset.Root
        data-slot="fieldset"
        className={mergeClassName(fieldset({ outline }).root(), className)}
        {...props}
      >
        {children}
      </BaseFieldset.Root>
    </FieldsetContext.Provider>
  );
}

type FieldsetLegendProps = BaseFieldset.Legend.Props;

function FieldsetLegend({ className, ...props }: FieldsetLegendProps) {
  const { outline } = useFieldset();

  return (
    <BaseFieldset.Legend
      data-slot="fieldset-legend"
      className={mergeClassName(fieldset({ outline }).legend(), className)}
      {...props}
    />
  );
}

export { Fieldset, FieldsetLegend };
