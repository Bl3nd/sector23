"use client";

import { Check, Copy } from "lucide-react";
import { useRef, useState } from "react";

import { Button } from "@/registry/sector23/ui/button";
import {
  createToastManager,
  Toast,
  ToastArrow,
  ToastContent,
  ToastPortal,
  ToastPositioner,
  ToastProvider,
  ToastTitle,
  ToastViewport,
  useToastManager,
} from "@/registry/sector23/ui/toast";

const anchoredToastManager = createToastManager();

export function ToastAnchored() {
  return (
    <ToastProvider toastManager={anchoredToastManager}>
      <CopyButton />
      <ToastPortal>
        <ToastViewport>
          <ToastList />
        </ToastViewport>
      </ToastPortal>
    </ToastProvider>
  );
}

function CopyButton() {
  const [copied, setCopied] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  function handleCopy() {
    setCopied(true);
    anchoredToastManager.add({
      title: "Copied",
      positionerProps: {
        anchor: buttonRef.current,
        sideOffset: 8,
      },
      timeout: 1500,
      onClose() {
        setCopied(false);
      },
    });
  }

  return (
    <Button
      ref={buttonRef}
      variant="outline"
      size="icon-medium"
      onClick={handleCopy}
      aria-label="Copy to clipboard"
      disabled={copied}
      focusableWhenDisabled
    >
      {copied ? <Check /> : <Copy />}
    </Button>
  );
}

function ToastList() {
  const { toasts } = useToastManager();

  return toasts.map((toast) => (
    <ToastPositioner key={toast.id} toast={toast}>
      <Toast toast={toast}>
        <ToastArrow />
        <ToastContent>
          <ToastTitle />
        </ToastContent>
      </Toast>
    </ToastPositioner>
  ));
}
