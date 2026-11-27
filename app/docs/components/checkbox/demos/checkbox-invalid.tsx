import { Checkbox, CheckboxIndicator } from "@/registry/sector23/ui/checkbox";
import { Field, FieldDescription, FieldLabel } from "@/registry/sector23/ui/field";

export function CheckboxInvalid() {
  return (
    <Field invalid>
      <FieldLabel>
        <Checkbox>
          <CheckboxIndicator />
        </Checkbox>
        Accept terms and conditions
      </FieldLabel>
      <FieldDescription>You must accept the terms and conditions to continue.</FieldDescription>
    </Field>
  );
}
