"use client";

import { Field as BaseField } from "@base-ui/react";
import { createContext, useContext } from "react";

import { mergeClassName } from "@/lib/merge-tv";

import type { FieldVariantProps } from "./field.styles";

import { field } from "./field.styles";

type FieldContext = FieldVariantProps;

const FieldContext = createContext<FieldContext>({
  size: "medium",
});

function useField() {
  return useContext(FieldContext);
}

type FieldProps = BaseField.Root.Props & FieldVariantProps;

function Field({ size, className, children, ...props }: FieldProps) {
  return (
    <FieldContext.Provider value={{ size }}>
      <BaseField.Root
        data-slot="field"
        className={mergeClassName(field({ size }).root(), className)}
        {...props}
      >
        {children}
      </BaseField.Root>
    </FieldContext.Provider>
  );
}

type FieldLabelProps = BaseField.Label.Props;

function FieldLabel({ className, ...props }: FieldLabelProps) {
  return (
    <BaseField.Label
      data-slot="field-label"
      className={mergeClassName(field().label(), className)}
      {...props}
    />
  );
}

type FieldControlProps = BaseField.Control.Props;

function FieldControl({ className, ...props }: FieldControlProps) {
  const { size } = useField();

  return (
    <BaseField.Control
      data-slot="field-control"
      className={mergeClassName(field({ size }).control(), className)}
      {...props}
    />
  );
}

type FieldDescriptionProps = BaseField.Description.Props;

function FieldDescription({ className, ...props }: FieldDescriptionProps) {
  return (
    <BaseField.Description
      data-slot="field-description"
      className={mergeClassName(field().description(), className)}
      {...props}
    />
  );
}

type FieldItemProps = BaseField.Item.Props;

function FieldItem({ className, ...props }: FieldItemProps) {
  return (
    <BaseField.Item
      data-slot="field-item"
      className={mergeClassName(field().item(), className)}
      {...props}
    />
  );
}

type FieldErrorProps = BaseField.Error.Props;

function FieldError({ className, ...props }: FieldErrorProps) {
  return (
    <BaseField.Error
      data-slot="field-error"
      className={mergeClassName(field().error(), className)}
      {...props}
    />
  );
}

type FieldValidityProps = BaseField.Validity.Props;

function FieldValidity(props: FieldValidityProps) {
  return <BaseField.Validity {...props} />;
}

export { Field, FieldLabel, FieldControl, FieldDescription, FieldItem, FieldError, FieldValidity };
