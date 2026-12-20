"use client";

import { PasswordFieldPreview as BasePasswordField } from "@base-ui/react";
import { createContext, useContext } from "react";

import { mergeClassName } from "@/lib/merge-tv";

import type { PasswordFieldVariantProps } from "./password-field.styles";

import { passwordField } from "./password-field.styles";

type PasswordFieldContext = PasswordFieldVariantProps;

const PasswordFieldContext = createContext<PasswordFieldContext>({
  size: "medium",
});

function usePasswordField() {
  return useContext(PasswordFieldContext);
}

type PasswordFieldProps = BasePasswordField.Root.Props & PasswordFieldVariantProps;

function PasswordField({ size, children, ...props }: PasswordFieldProps) {
  return (
    <PasswordFieldContext.Provider value={{ size }}>
      <BasePasswordField.Root {...props}>{children}</BasePasswordField.Root>
    </PasswordFieldContext.Provider>
  );
}

type PasswordFieldGroupProps = BasePasswordField.Group.Props;

function PasswordFieldGroup({ className, ...props }: PasswordFieldGroupProps) {
  const { size } = usePasswordField();

  return (
    <BasePasswordField.Group
      data-slot="password-field-group"
      className={mergeClassName(passwordField({ size }).group(), className)}
      {...props}
    />
  );
}

type PasswordFieldInputProps = BasePasswordField.Input.Props;

function PasswordFieldInput({ className, ...props }: PasswordFieldInputProps) {
  const { size } = usePasswordField();

  return (
    <BasePasswordField.Input
      data-slot="password-field-input"
      className={mergeClassName(passwordField({ size }).input(), className)}
      {...props}
    />
  );
}

type PasswordFieldToggleProps = BasePasswordField.Toggle.Props;

function PasswordFieldToggle({ className, ...props }: PasswordFieldToggleProps) {
  return (
    <BasePasswordField.Toggle
      data-slot="password-field-toggle"
      className={mergeClassName(passwordField().toggle(), className)}
      {...props}
    />
  );
}

type PasswordFieldToggleIndicatorProps = BasePasswordField.ToggleIndicator.Props;

function PasswordFieldToggleIndicator({ className, ...props }: PasswordFieldToggleIndicatorProps) {
  const { size } = usePasswordField();

  return (
    <BasePasswordField.ToggleIndicator
      data-slot="password-field-toggle-indicator"
      className={mergeClassName(passwordField({ size }).toggleIndicator(), className)}
      {...props}
    />
  );
}

export {
  PasswordField,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldToggle,
  PasswordFieldToggleIndicator,
};
