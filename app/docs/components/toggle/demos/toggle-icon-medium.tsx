import { Bold } from "lucide-react";

import { Toggle } from "@/registry/sector23/ui/toggle";

export function ToggleIconMedium() {
  return (
    <Toggle size="icon-medium" aria-label="Bold">
      <Bold />
    </Toggle>
  );
}
