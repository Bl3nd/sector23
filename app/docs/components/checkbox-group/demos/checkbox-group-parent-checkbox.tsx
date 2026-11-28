"use client";

import { useId, useState } from "react";

import { Checkbox, CheckboxIndicator } from "@/registry/sector23/ui/checkbox";
import { CheckboxGroup } from "@/registry/sector23/ui/checkbox-group";
import { Label } from "@/registry/sector23/ui/label";

const notifications = ["email", "sms", "push"];

export function CheckboxGroupParentCheckbox() {
  const id = useId();
  const [value, setValue] = useState<string[]>(["email"]);

  return (
    <CheckboxGroup
      aria-labelledby={id}
      value={value}
      onValueChange={setValue}
      allValues={notifications}
    >
      <Label id={id} className="-ms-4 flex items-center gap-1.5">
        <Checkbox parent>
          <CheckboxIndicator />
        </Checkbox>
        Notifications
      </Label>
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
