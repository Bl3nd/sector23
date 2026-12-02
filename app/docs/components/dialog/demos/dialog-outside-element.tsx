import { X } from "lucide-react";

import { Button } from "@/registry/sector23/ui/button";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogPopup,
  DialogPortal,
  DialogTrigger,
  DialogViewport,
} from "@/registry/sector23/ui/dialog";

export function DialogOutsideElement() {
  return (
    <Dialog outside>
      <DialogTrigger render={<Button />}>Open dialog</DialogTrigger>
      <DialogPortal>
        <DialogBackdrop />
        <DialogViewport>
          <DialogPopup>
            <DialogClose
              render={<Button variant="secondary" size="icon-medium" />}
              className="pointer-events-auto absolute -top-10 right-0 xl:top-0"
            >
              <X />
            </DialogClose>
            <div className="pointer-events-auto size-full max-w-6xl rounded-lg border border-border bg-popover p-3 text-popover-foreground shadow-lg transition-[scale] duration-150 ease-emphasized group-data-starting-style/popup:scale-105" />
          </DialogPopup>
        </DialogViewport>
      </DialogPortal>
    </Dialog>
  );
}
