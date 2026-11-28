"use client";

import { useId } from "react";

import { Checkbox, CheckboxIndicator } from "@/registry/sector23/ui/checkbox";
import { CheckboxGroup } from "@/registry/sector23/ui/checkbox-group";
import { Label } from "@/registry/sector23/ui/label";

export function CheckboxGroupDisabled() {
  const id = useId();

  return (
    <CheckboxGroup aria-labelledby={id} defaultValue={["email"]} disabled>
      <div id={id} className="text-base font-medium text-foreground">
        Notifications
      </div>
      <Label className="flex items-center gap-1.5">
        <Checkbox value="email">
          <CheckboxIndicator />
        </Checkbox>
        Email
      </Label>
      <Label className="flex items-center gap-1.5">
        <Checkbox value="sms">
          <CheckboxIndicator />
        </Checkbox>
        SMS
      </Label>
      <Label className="flex items-center gap-1.5">
        <Checkbox value="push">
          <CheckboxIndicator />
        </Checkbox>
        Push
      </Label>
    </CheckboxGroup>
  );
}
