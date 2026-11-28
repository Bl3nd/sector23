import { Bold } from "lucide-react";

import { Toggle } from "@/registry/sector23/ui/toggle";

export function ToggleMedium() {
  return (
    <Toggle size="medium">
      <Bold data-inline="start" /> Bold
    </Toggle>
  );
}
