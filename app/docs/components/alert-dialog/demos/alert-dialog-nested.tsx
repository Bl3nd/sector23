"use client";

import { X } from "lucide-react";
import { useState } from "react";

import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/registry/sector23/ui/alert-dialog";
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

export function AlertDialogNested() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [alertOpen, setAlertOpen] = useState(false);

  return (
    <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
      <DialogTrigger render={<Button variant="outline" />}>Project settings</DialogTrigger>
      <DialogPortal>
        <DialogBackdrop />
        <DialogPopup>
          <DialogHeader>
            <DialogTitle>Project settings</DialogTitle>
            <DialogClose render={<Button variant="ghost" />}>
              <X />
            </DialogClose>
            <DialogDescription>
              Manage your project configuration. Deleting this project will permanently remove all
              deployments and environment variables.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <AlertDialog open={alertOpen} onOpenChange={setAlertOpen}>
              <AlertDialogTrigger render={<Button variant="destructive" />}>
                Delete project
              </AlertDialogTrigger>
              <AlertDialogPortal>
                <AlertDialogPopup>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Delete project?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This action cannot be undone. All deployments, domains, and environment
                      variables associated with this project will be permanently deleted.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogClose render={<Button variant="outline" />}>
                      Cancel
                    </AlertDialogClose>
                    <Button
                      variant="destructive"
                      onClick={() => {
                        setAlertOpen(false);
                        setDialogOpen(false);
                      }}
                    >
                      Delete project
                    </Button>
                  </AlertDialogFooter>
                </AlertDialogPopup>
              </AlertDialogPortal>
            </AlertDialog>
          </DialogFooter>
        </DialogPopup>
      </DialogPortal>
    </Dialog>
  );
}
