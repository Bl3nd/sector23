"use client";

import { NumberField as BaseNumberField } from "@base-ui/react";
import { Minus, MoveHorizontal, Plus } from "lucide-react";
import { createContext, useContext } from "react";

import { mergeClassName } from "@/lib/merge-tv";

import type { NumberFieldVariantProps } from "./number-field.styles";

import { numberField } from "./number-field.styles";

type NumberFieldContext = NumberFieldVariantProps;

const NumberFieldContext = createContext<NumberFieldContext>({
  size: "small",
});

function useNumberField() {
  return useContext(NumberFieldContext);
}

type NumberFieldProps = BaseNumberField.Root.Props & NumberFieldVariantProps;

function NumberField({ size, className, children, ...props }: NumberFieldProps) {
  return (
    <NumberFieldContext.Provider value={{ size }}>
      <BaseNumberField.Root
        data-slot="number-field"
        className={mergeClassName(numberField({ size }).root(), className)}
        {...props}
      >
        {children}
      </BaseNumberField.Root>
    </NumberFieldContext.Provider>
  );
}

type NumberFieldScrubAreaProps = BaseNumberField.ScrubArea.Props;

function NumberFieldScrubArea({
  className,
  direction = "horizontal",
  ...props
}: NumberFieldScrubAreaProps) {
  return (
    <BaseNumberField.ScrubArea
      data-slot="number-field-scrub-area"
      data-direction={direction}
      direction={direction}
      className={mergeClassName(numberField().scrubArea(), className)}
      {...props}
    />
  );
}

type NumberFieldScrubAreaCursorProps = BaseNumberField.ScrubAreaCursor.Props;

function NumberFieldScrubAreaCursor({
  className,
  children,
  ...props
}: NumberFieldScrubAreaCursorProps) {
  return (
    <BaseNumberField.ScrubAreaCursor
      data-slot="number-field-scrub-area-cursor"
      className={mergeClassName(numberField().scrubAreaCursor(), className)}
      {...props}
    >
      {children ?? <MoveHorizontal />}
    </BaseNumberField.ScrubAreaCursor>
  );
}

type NumberFieldGroupProps = BaseNumberField.Group.Props;

function NumberFieldGroup({ className, ...props }: NumberFieldGroupProps) {
  const { size } = useNumberField();

  return (
    <BaseNumberField.Group
      data-slot="number-field-group"
      className={mergeClassName(numberField({ size }).group(), className)}
      {...props}
    />
  );
}

type NumberFieldDecrementProps = BaseNumberField.Decrement.Props;

function NumberFieldDecrement({ className, children, ...props }: NumberFieldDecrementProps) {
  const { size } = useNumberField();

  return (
    <BaseNumberField.Decrement
      data-slot="number-field-decrement"
      className={mergeClassName(numberField({ size }).decrement(), className)}
      {...props}
    >
      {children ?? <Minus />}
    </BaseNumberField.Decrement>
  );
}

type NumberFieldInputProps = BaseNumberField.Input.Props;

function NumberFieldInput({ className, ...props }: NumberFieldInputProps) {
  const { size } = useNumberField();

  return (
    <BaseNumberField.Input
      data-slot="number-field-input"
      className={mergeClassName(numberField({ size }).input(), className)}
      {...props}
    />
  );
}

type NumberFieldIncrementProps = BaseNumberField.Increment.Props;

function NumberFieldIncrement({ className, children, ...props }: NumberFieldIncrementProps) {
  const { size } = useNumberField();

  return (
    <BaseNumberField.Increment
      data-slot="number-field-increment"
      className={mergeClassName(numberField({ size }).increment(), className)}
      {...props}
    >
      {children ?? <Plus />}
    </BaseNumberField.Increment>
  );
}

export {
  NumberField,
  NumberFieldScrubArea,
  NumberFieldScrubAreaCursor,
  NumberFieldGroup,
  NumberFieldDecrement,
  NumberFieldInput,
  NumberFieldIncrement,
};
