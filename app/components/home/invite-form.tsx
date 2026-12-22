"use client";

import { X } from "lucide-react";

import { Button } from "@/registry/sector23/ui/button";
import { Field, FieldControl, FieldError, FieldLabel } from "@/registry/sector23/ui/field";
import { Form } from "@/registry/sector23/ui/form";
import { Label } from "@/registry/sector23/ui/label";
import {
  Select,
  SelectIcon,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectLabel,
  SelectList,
  SelectPopup,
  SelectPortal,
  SelectPositioner,
  SelectTrigger,
  SelectValue,
} from "@/registry/sector23/ui/select";
import { Switch, SwitchThumb } from "@/registry/sector23/ui/switch";
import {
  Toast,
  ToastClose,
  ToastContent,
  ToastDescription,
  ToastHeader,
  ToastPortal,
  ToastProvider,
  ToastTitle,
  ToastViewport,
  useToastManager,
} from "@/registry/sector23/ui/toast";

const roles = [
  { label: "Viewer", value: "viewer" },
  { label: "Editor", value: "editor" },
  { label: "Admin", value: "admin" },
];

export function InviteForm() {
  return (
    <ToastProvider>
      <InviteFields />
      <ToastPortal>
        <ToastViewport>
          <InviteToasts />
        </ToastViewport>
      </ToastPortal>
    </ToastProvider>
  );
}

function InviteFields() {
  const toastManager = useToastManager();

  return (
    <Form<{ name: string; email: string }>
      className="gap-5"
      onFormSubmit={({ name, email }) => {
        toastManager.add({
          title: `${name} is invited`,
          description: `This is a demo, so nothing was sent to ${email}.`,
        });
      }}
    >
      <div>
        <h3 className="font-serif text-2xl font-semibold tracking-tight">Invite a teammate</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Submit it empty to see the validation messages.
        </p>
      </div>
      <Field name="name">
        <FieldLabel>Name</FieldLabel>
        <FieldControl required autoComplete="off" placeholder="Ada Lovelace" />
        <FieldError match="valueMissing">Enter a name</FieldError>
      </Field>
      <Field name="email">
        <FieldLabel>Email</FieldLabel>
        <FieldControl required type="email" autoComplete="off" placeholder="ada@example.com" />
        <FieldError match="valueMissing">Enter an email address</FieldError>
        <FieldError match="typeMismatch">Enter a valid email address</FieldError>
      </Field>
      <div className="flex flex-col gap-1.5">
        <Select items={roles} defaultValue="editor">
          <SelectLabel>Role</SelectLabel>
          <SelectTrigger className="w-full">
            <SelectValue />
            <SelectIcon />
          </SelectTrigger>
          <SelectPortal>
            <SelectPositioner>
              <SelectPopup>
                <SelectList>
                  {roles.map(({ label, value }) => (
                    <SelectItem key={value} value={value}>
                      <SelectItemText>{label}</SelectItemText>
                      <SelectItemIndicator />
                    </SelectItem>
                  ))}
                </SelectList>
              </SelectPopup>
            </SelectPositioner>
          </SelectPortal>
        </Select>
      </div>
      <Label className="flex items-center justify-between gap-4">
        Require two-factor sign-in
        <Switch defaultChecked>
          <SwitchThumb />
        </Switch>
      </Label>
      <Button type="submit" className="w-full">
        Send invite
      </Button>
    </Form>
  );
}

function InviteToasts() {
  const { toasts } = useToastManager();

  return toasts.map((toast) => (
    <Toast key={toast.id} toast={toast}>
      <ToastContent>
        <ToastHeader>
          <ToastTitle />
          <ToastDescription />
        </ToastHeader>
        <ToastClose render={<Button variant="ghost" />} aria-label="Close">
          <X />
        </ToastClose>
      </ToastContent>
    </Toast>
  ));
}
