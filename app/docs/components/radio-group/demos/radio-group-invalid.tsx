"use client";

import { Field, FieldDescription, FieldItem, FieldLabel } from "@/registry/sector23/ui/field";
import { Fieldset, FieldsetLegend } from "@/registry/sector23/ui/fieldset";
import { Radio, RadioGroup, RadioIndicator } from "@/registry/sector23/ui/radio-group";

type RadioGroupValue = "option-1" | "option-2" | "option-3";

export function RadioGroupInvalid() {
  return (
    <Field invalid>
      <Fieldset render={<RadioGroup<RadioGroupValue> defaultValue="option-1" />}>
        <FieldsetLegend>Options</FieldsetLegend>
        <FieldItem>
          <FieldLabel>
            <Radio<RadioGroupValue> value="option-1">
              <RadioIndicator />
            </Radio>
            Option 1
          </FieldLabel>
        </FieldItem>
        <FieldItem>
          <FieldLabel>
            <Radio<RadioGroupValue> value="option-2">
              <RadioIndicator />
            </Radio>
            Option 2
          </FieldLabel>
        </FieldItem>
        <FieldItem>
          <FieldLabel>
            <Radio<RadioGroupValue> value="option-3">
              <RadioIndicator />
            </Radio>
            Option 3
          </FieldLabel>
        </FieldItem>
        <FieldDescription>Please select an option</FieldDescription>
      </Fieldset>
    </Field>
  );
}
