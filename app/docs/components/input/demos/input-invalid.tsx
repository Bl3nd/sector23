import { Field, FieldDescription, FieldError, FieldLabel } from "@/registry/sector23/ui/field";
import { Input } from "@/registry/sector23/ui/input";

export function InputInvalid() {
  return (
    <Field className="w-56">
      <FieldLabel>Name</FieldLabel>
      <Input required placeholder="John Doe" />
      <FieldError match="valueMissing">Name is required</FieldError>
      <FieldDescription>Enter your name</FieldDescription>
    </Field>
  );
}
