import { Plus } from "lucide-react";

import { Button } from "@/registry/sector23/ui/button";

export function ButtonIconSmall() {
  return (
    <Button size="icon-small" aria-label="Add">
      <Plus />
    </Button>
  );
}
