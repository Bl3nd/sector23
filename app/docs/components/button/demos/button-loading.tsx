"use client";

import { Loader2 } from "lucide-react";
import { useId } from "react";

import { Button } from "@/registry/sector23/ui/button";

export function ButtonLoading() {
  const labelId = useId();
  return (
    <Button disabled focusableWhenDisabled aria-labelledby={labelId}>
      <span id={labelId}>
        <Loader2 className="animate-spin" data-inline="start" />
        Loading...
      </span>
    </Button>
  );
}
