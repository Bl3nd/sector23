import { Field, FieldLabel } from "@/registry/sector23/ui/field";
import { Switch, SwitchThumb } from "@/registry/sector23/ui/switch";

export function SwitchInvalid() {
  return (
    <Field invalid>
      <FieldLabel>
        <Switch>
          <SwitchThumb />
        </Switch>
        Email notifications
      </FieldLabel>
    </Field>
  );
}
