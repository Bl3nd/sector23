import { AlignCenter, AlignLeft, AlignRight } from "lucide-react";

import { Toggle } from "@/registry/sector23/ui/toggle";
import { ToggleGroup } from "@/registry/sector23/ui/toggle-group";

export function ToggleGroupDisabled() {
  return (
    <ToggleGroup aria-label="Text alignment" defaultValue={["left"]} disabled>
      <Toggle aria-label="Align left" value="left">
        <AlignLeft />
      </Toggle>
      <Toggle aria-label="Align center" value="center">
        <AlignCenter />
      </Toggle>
      <Toggle aria-label="Align right" value="right">
        <AlignRight />
      </Toggle>
    </ToggleGroup>
  );
}
