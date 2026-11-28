import { Bold } from "lucide-react";

import { Toggle } from "@/registry/sector23/ui/toggle";

export function ToggleDisabled() {
  return (
    <Toggle disabled>
      <Bold data-inline="start" /> Bold
    </Toggle>
  );
}
