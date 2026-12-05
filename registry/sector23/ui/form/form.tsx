"use client";

import { Form as BaseForm } from "@base-ui/react";

import { mergeClassName } from "@/lib/merge-tv";

import { form } from "./form.styles";

type FormProps<FormValues extends Record<string, any> = Record<string, any>> =
  BaseForm.Props<FormValues>;

function Form<FormValues extends Record<string, any> = Record<string, any>>({
  className,
  ...props
}: FormProps<FormValues>) {
  return (
    <BaseForm<FormValues>
      data-slot="form"
      className={mergeClassName(form(), className)}
      {...props}
    />
  );
}

export { Form };
