"use client";

import { useId } from "react";

import { Label } from "@/registry/sector23/ui/label";
import { Radio, RadioGroup, RadioIndicator } from "@/registry/sector23/ui/radio-group";

export function RadioGroupDisabled() {
  const id = useId();

  return (
    <RadioGroup aria-labelledby={id} defaultValue="option-1" disabled>
      <div id={id} className="text-base font-medium text-foreground">
        Options
      </div>
      <Label className="flex items-center gap-1.5">
        <Radio value="option-1">
          <RadioIndicator />
        </Radio>
        Option 1
      </Label>
      <Label className="flex items-center gap-1.5">
        <Radio value="option-2">
          <RadioIndicator />
        </Radio>
        Option 2
      </Label>
      <Label className="flex items-center gap-1.5">
        <Radio value="option-3">
          <RadioIndicator />
        </Radio>
        Option 3
      </Label>
    </RadioGroup>
  );
}
