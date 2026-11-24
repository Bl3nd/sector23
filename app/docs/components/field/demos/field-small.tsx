import {
  Field,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/registry/sector23/ui/field";

export function FieldSmall() {
  return (
    <Field size="small" className="w-56">
      <FieldLabel>Name</FieldLabel>
      <FieldControl required placeholder="John Doe" />
      <FieldError match="valueMissing">Name is required</FieldError>
      <FieldDescription>Enter your name</FieldDescription>
    </Field>
  );
}
