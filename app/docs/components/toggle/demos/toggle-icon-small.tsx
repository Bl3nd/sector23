import { Bold } from "lucide-react";

import { Toggle } from "@/registry/sector23/ui/toggle";

export function ToggleIconSmall() {
  return (
    <Toggle size="icon-small" aria-label="Bold">
      <Bold />
    </Toggle>
  );
}
