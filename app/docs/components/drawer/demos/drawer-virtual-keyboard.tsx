"use client";

import { useId } from "react";

import { Button } from "@/registry/sector23/ui/button";
import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerPopup,
  DrawerPortal,
  DrawerTitle,
  DrawerTrigger,
  DrawerViewport,
  DrawerVirtualKeyboardProvider,
} from "@/registry/sector23/ui/drawer";
import { Field, FieldControl, FieldLabel } from "@/registry/sector23/ui/field";
import { Form } from "@/registry/sector23/ui/form";

export function DrawerVirtualKeyboard() {
  const formId = useId();

  return (
    <Drawer>
      <DrawerTrigger render={<Button variant="outline" />}>Edit profile</DrawerTrigger>
      <DrawerVirtualKeyboardProvider>
        <DrawerPortal>
          <DrawerBackdrop />
          <DrawerViewport>
            <DrawerPopup className="flex flex-col gap-4">
              <div className="mx-auto w-full max-w-lg shrink-0">
                <div className="absolute top-2 left-1/2 h-1 w-12 shrink-0 -translate-x-1/2 bg-border" />
                <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3">
                  <DrawerClose
                    render={<Button variant="outline" size="small" />}
                    className="justify-self-start"
                  >
                    Cancel
                  </DrawerClose>
                  <DrawerTitle className="text-center">Edit profile</DrawerTitle>
                  <DrawerClose render={<Button size="small" />} className="justify-self-end">
                    Save
                  </DrawerClose>
                </div>
              </div>
              <DrawerContent className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
                <Form
                  id={formId}
                  className="mx-auto w-full max-w-90 px-1 py-1"
                  onSubmit={(event) => {
                    event.preventDefault();
                  }}
                >
                  <Field name="name">
                    <FieldLabel>Name</FieldLabel>
                    <FieldControl
                      type="text"
                      defaultValue="Jane Doe"
                      placeholder="Jane Doe"
                      autoComplete="name"
                    />
                  </Field>
                  <Field name="email">
                    <FieldLabel>Email</FieldLabel>
                    <FieldControl
                      type="email"
                      defaultValue="jane@example.com"
                      placeholder="jane@example.com"
                      autoComplete="email"
                    />
                  </Field>
                  <Field name="website">
                    <FieldLabel>Website</FieldLabel>
                    <FieldControl
                      type="url"
                      defaultValue="https://sector23.dev"
                      placeholder="https://example.com"
                    />
                  </Field>
                </Form>
              </DrawerContent>
              <DrawerFooter className="mx-auto w-full max-w-lg shrink-0 items-center justify-between border-t border-border pt-3">
                <DrawerDescription className="text-xs">
                  Changes apply across your workspace.
                </DrawerDescription>
                <Button type="reset" form={formId} variant="ghost" size="small">
                  Reset
                </Button>
              </DrawerFooter>
            </DrawerPopup>
          </DrawerViewport>
        </DrawerPortal>
      </DrawerVirtualKeyboardProvider>
    </Drawer>
  );
}
