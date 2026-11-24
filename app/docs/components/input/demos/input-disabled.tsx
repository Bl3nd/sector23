import { Input } from "@/registry/sector23/ui/input";
import { Label } from "@/registry/sector23/ui/label";

export function InputDisabled() {
  return (
    <Label className="flex w-56 flex-col items-start gap-1.5">
      Name
      <Input disabled placeholder="John Doe" />
    </Label>
  );
}
