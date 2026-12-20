"use client";

import { X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/registry/sector23/ui/button";
import {
  ToastClose,
  ToastContent,
  ToastDescription,
  ToastHeader,
  ToastPortal,
  ToastProvider,
  Toast,
  ToastTitle,
  ToastViewport,
  useToastManager,
} from "@/registry/sector23/ui/toast";

export function ToastDownLeft() {
  return (
    <ToastProvider>
      <ToastButton />
      <ToastPortal>
        <ToastViewport>
          <ToastList />
        </ToastViewport>
      </ToastPortal>
    </ToastProvider>
  );
}

function ToastButton() {
  const toastManager = useToastManager();
  const [count, setCount] = useState(0);

  function createToast() {
    setCount((prev) => prev + 1);
    toastManager.add({
      title: `Toast ${count + 1} created`,
      description: "This is a toast notification.",
    });
  }

  return (
    <Button variant="outline" onClick={createToast}>
      Down-left
    </Button>
  );
}

function ToastList() {
  const { toasts } = useToastManager();

  return toasts.map((toast) => (
    <Toast key={toast.id} toast={toast} swipeDirection={["down", "left"]}>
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
