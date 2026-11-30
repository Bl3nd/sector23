"use client";

import { Form as BaseForm } from "@base-ui/react";

import { mergeClassName } from "@/lib/merge-tv";

import { form } from "./form.styles";

type FormProps = BaseForm.Props;

function Form({ className, ...props }: FormProps) {
  return <BaseForm data-slot="form" className={mergeClassName(form(), className)} {...props} />;
}

export { Form };
