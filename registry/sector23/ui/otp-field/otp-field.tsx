"use client";

import { OTPField as BaseOTPField } from "@base-ui/react";

import { mergeClassName } from "@/lib/merge-tv";

import { otpField } from "./otp-field.styles";

type OTPFieldProps = BaseOTPField.Root.Props;

function OTPField({ className, ...props }: OTPFieldProps) {
  return (
    <BaseOTPField.Root
      data-slot="otp-field"
      className={mergeClassName(otpField().root(), className)}
      {...props}
    />
  );
}

type OTPFieldInputProps = BaseOTPField.Input.Props;

function OTPFieldInput({ className, ...props }: OTPFieldInputProps) {
  return (
    <BaseOTPField.Input
      data-slot="otp-field-input"
      className={mergeClassName(otpField().input(), className)}
      {...props}
    />
  );
}

type OTPFieldSeparatorProps = BaseOTPField.Separator.Props;

function OTPFieldSeparator({ className, ...props }: OTPFieldSeparatorProps) {
  return (
    <BaseOTPField.Separator
      data-slot="otp-field-separator"
      className={mergeClassName(otpField().separator(), className)}
      {...props}
    />
  );
}

export { OTPField, OTPFieldInput, OTPFieldSeparator };
