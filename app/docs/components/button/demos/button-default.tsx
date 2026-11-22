import { ShoppingCart } from "lucide-react";

import { Button } from "@/registry/sector23/ui/button";

export function ButtonDefault() {
  return (
    <Button>
      <ShoppingCart data-inline="start" />
      Buy now
    </Button>
  );
}
