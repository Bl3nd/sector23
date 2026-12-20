import { Eye, EyeOff } from "lucide-react";
import { useId } from "react";

import { Label } from "@/registry/sector23/ui/label";
import {
  PasswordField,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldToggle,
  PasswordFieldToggleIndicator,
} from "@/registry/sector23/ui/password-field";

export function PasswordFieldToggleDisabled() {
  const id = useId();

  return (
    <div className="flex w-full max-w-56 flex-col gap-1.5">
      <PasswordField id={id}>
        <Label htmlFor={id}>Password</Label>
        <PasswordFieldGroup>
          <PasswordFieldInput placeholder="Enter your password" />
          <PasswordFieldToggle aria-label="Show password" disabled>
            <PasswordFieldToggleIndicator match="off">
              <EyeOff />
            </PasswordFieldToggleIndicator>
            <PasswordFieldToggleIndicator match="on">
              <Eye />
            </PasswordFieldToggleIndicator>
          </PasswordFieldToggle>
        </PasswordFieldGroup>
      </PasswordField>
    </div>
  );
}
