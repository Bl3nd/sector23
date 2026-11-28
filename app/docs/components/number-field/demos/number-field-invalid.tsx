import { Field, FieldLabel } from "@/registry/sector23/ui/field";
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "@/registry/sector23/ui/number-field";

export function NumberFieldInvalid() {
  return (
    <Field invalid>
      <NumberField defaultValue={1} min={1} max={10}>
        <FieldLabel>Amount</FieldLabel>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
    </Field>
  );
}
