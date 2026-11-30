"use client";

import { Loader2 } from "lucide-react";
import { useId, useState } from "react";

import { Button } from "@/registry/sector23/ui/button";
import { Field, FieldControl, FieldError, FieldLabel } from "@/registry/sector23/ui/field";
import { Form } from "@/registry/sector23/ui/form";

export function FormDefault() {
  const labelId = useId();
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  return (
    <Form
      errors={errors}
      onSubmit={async (event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const value = formData.get("url") as string;
        setLoading(true);
        const response = await submitForm(value);
        const serverErrors = {
          url: response.error,
        };
        setErrors(serverErrors);
        setLoading(false);
      }}
      className="max-w-56"
    >
      <Field name="url">
        <FieldLabel>URL</FieldLabel>
        <FieldControl
          type="url"
          required
          defaultValue="https://example.com"
          placeholder="https://example.com"
          pattern="https?://.*"
        />
        <FieldError />
      </Field>

      <Button type="submit" disabled={loading} focusableWhenDisabled aria-labelledby={labelId}>
        <span id={labelId}>
          {loading ? (
            <>
              <Loader2 className="animate-spin" data-inline="start" /> Loading...
            </>
          ) : (
            "Submit"
          )}
        </span>
      </Button>
    </Form>
  );
}

async function submitForm(value: string) {
  await new Promise((resolve) => {
    setTimeout(resolve, 1000);
  });

  try {
    const url = new URL(value);
    if (url.hostname.endsWith("example.com")) {
      return { error: "The example domain is not allowed" };
    }
  } catch {
    return { error: "This is not a valid URL" };
  }

  return { success: true };
}
