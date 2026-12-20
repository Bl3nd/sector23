import { Eye, EyeOff } from "lucide-react";

import { Field, FieldError, FieldLabel } from "@/registry/sector23/ui/field";
import {
  PasswordField,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldToggle,
  PasswordFieldToggleIndicator,
} from "@/registry/sector23/ui/password-field";

export function PasswordFieldInvalid() {
  return (
    <Field invalid className="w-full max-w-56">
      <FieldLabel>Password</FieldLabel>
      <PasswordField>
        <PasswordFieldGroup>
          <PasswordFieldInput placeholder="Enter your password" />
          <PasswordFieldToggle aria-label="Show password">
            <PasswordFieldToggleIndicator match="off">
              <EyeOff />
            </PasswordFieldToggleIndicator>
            <PasswordFieldToggleIndicator match="on">
              <Eye />
            </PasswordFieldToggleIndicator>
          </PasswordFieldToggle>
        </PasswordFieldGroup>
      </PasswordField>
      <FieldError match>Password is required.</FieldError>
    </Field>
  );
}
