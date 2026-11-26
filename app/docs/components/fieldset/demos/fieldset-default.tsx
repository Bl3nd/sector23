import { Field, FieldControl, FieldDescription, FieldLabel } from "@/registry/sector23/ui/field";
import { Fieldset, FieldsetLegend } from "@/registry/sector23/ui/fieldset";

export function FieldsetDefault() {
  return (
    <Fieldset className="w-sm">
      <FieldsetLegend>Project details</FieldsetLegend>
      <Field>
        <FieldLabel>Name</FieldLabel>
        <FieldControl required placeholder="Enter project name" />
        <FieldDescription>This is used to identify the project.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Project code</FieldLabel>
        <FieldControl placeholder="PRJ-0003" />
      </Field>
    </Fieldset>
  );
}
