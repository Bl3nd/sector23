import {
  Field,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/registry/sector23/ui/field";

export function FieldInvalid() {
  return (
    <Field invalid className="w-56">
      <FieldLabel>Name</FieldLabel>
      <FieldControl required placeholder="John Doe" />
      <FieldError match={true}>Name is required</FieldError>
      <FieldDescription>Enter your name</FieldDescription>
    </Field>
  );
}
