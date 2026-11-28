import { Label } from "@/registry/sector23/ui/label";
import { Switch, SwitchThumb } from "@/registry/sector23/ui/switch";

export function SwitchMedium() {
  return (
    <Label className="flex items-center gap-1.5">
      <Switch size="medium">
        <SwitchThumb />
      </Switch>
      Email notifications
    </Label>
  );
}
