import { Bold } from "lucide-react";

import { Toggle } from "@/registry/sector23/ui/toggle";

export function ToggleLarge() {
  return (
    <Toggle size="large">
      <Bold data-inline="start" /> Bold
    </Toggle>
  );
}
