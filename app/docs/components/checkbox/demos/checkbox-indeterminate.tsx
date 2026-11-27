import { Checkbox, CheckboxIndicator } from "@/registry/sector23/ui/checkbox";
import { Label } from "@/registry/sector23/ui/label";

export function CheckboxIndeterminate() {
  return (
    <Label className="flex items-center gap-1.5">
      <Checkbox indeterminate>
        <CheckboxIndicator />
      </Checkbox>
      Accept terms and conditions
    </Label>
  );
}
