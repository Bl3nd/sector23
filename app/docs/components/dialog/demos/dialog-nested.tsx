import { X } from "lucide-react";

import { Button } from "@/registry/sector23/ui/button";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPopup,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@/registry/sector23/ui/dialog";

export function DialogNested() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Notice</DialogTrigger>
      <DialogPortal>
        <DialogBackdrop />
        <DialogPopup>
          <DialogHeader>
            <DialogTitle>Scheduled maintenance</DialogTitle>
            <DialogClose render={<Button variant="ghost" />}>
              <X />
            </DialogClose>
            <DialogDescription>
              We will be performing maintenance on the database on Sunday. We are sorry for the
              inconvenience it may cause.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Dialog>
              <DialogTrigger render={<Button variant="outline" />}>More information</DialogTrigger>
              <DialogPortal>
                <DialogPopup>
                  <DialogHeader>
                    <DialogTitle>More information</DialogTitle>
                    <DialogDescription>
                      The dashboard will be read-only for 15 minutes this Sunday at 02:00 UTC while
                      we upgrade our database.
                    </DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <DialogClose render={<Button variant="outline" />}>Close</DialogClose>
                  </DialogFooter>
                </DialogPopup>
              </DialogPortal>
            </Dialog>
          </DialogFooter>
        </DialogPopup>
      </DialogPortal>
    </Dialog>
  );
}
