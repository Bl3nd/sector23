import { Bold } from "lucide-react";

import { Toggle } from "@/registry/sector23/ui/toggle";

export function ToggleIconLarge() {
  return (
    <Toggle size="icon-large" aria-label="Bold">
      <Bold />
    </Toggle>
  );
}
