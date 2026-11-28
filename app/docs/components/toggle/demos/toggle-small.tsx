import { Bold } from "lucide-react";

import { Toggle } from "@/registry/sector23/ui/toggle";

export function ToggleSmall() {
  return (
    <Toggle size="small">
      <Bold data-inline="start" /> Bold
    </Toggle>
  );
}
