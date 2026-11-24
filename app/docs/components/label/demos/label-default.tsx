import { Input } from "@/registry/sector23/ui/input";
import { Label } from "@/registry/sector23/ui/label";

export function LabelDefault() {
  return (
    <Label className="flex w-56 flex-col items-start gap-1.5">
      Name
      <Input placeholder="John Doe" />
    </Label>
  );
}
