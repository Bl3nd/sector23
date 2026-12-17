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
  DialogViewport,
} from "@/registry/sector23/ui/dialog";
import {
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from "@/registry/sector23/ui/scroll-area";

const sections = [
  {
    title: "1. Acceptance of terms",
    body: "By accessing or using this service, you agree to be bound by these terms and all applicable laws and regulations. If you do not agree with any part of these terms, you may not use the service.",
  },
  {
    title: "2. Account responsibilities",
    body: "You are responsible for safeguarding the credentials used to access your account and for any activity that occurs under it. Notify us promptly if you suspect unauthorized access.",
  },
  {
    title: "3. Acceptable use",
    body: "You agree not to misuse the platform, attempt to probe or bypass security controls, or interfere with the availability of the service for other users.",
  },
  {
    title: "4. Content ownership",
    body: "You retain full ownership of all content you submit or store through the service. You grant us a limited license solely to host, process, and display that content as needed to operate the service.",
  },
  {
    title: "5. Service availability",
    body: "We aim to keep the service available and reliable, though scheduled maintenance and unexpected outages may occasionally occur. We will provide advance notice for planned downtime whenever possible.",
  },
  {
    title: "6. Changes to these terms",
    body: "We may update these terms from time to time to reflect improvements to the service or changes in legal requirements. Continued use after updates take effect constitutes acceptance of the revised terms.",
  },
  {
    title: "7. Termination",
    body: "You may stop using the service and delete your account at any time. We reserve the right to suspend or terminate accounts that materially violate these terms.",
  },
];

export function DialogInsideScroll() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Terms of service</DialogTrigger>
      <DialogPortal>
        <DialogBackdrop />
        <DialogViewport>
          <DialogPopup className="sm:w-lg">
            <DialogHeader>
              <DialogTitle>Terms of service</DialogTitle>
              <DialogClose render={<Button variant="ghost" />}>
                <X />
              </DialogClose>
              <DialogDescription>
                Please review the terms below before continuing to use the platform.
              </DialogDescription>
            </DialogHeader>
            <ScrollArea className="h-96 min-h-0 border-0 border-y border-border" gradient>
              <ScrollAreaViewport>
                <ScrollAreaContent className="py-0 ps-0">
                  {sections.map((section) => (
                    <section key={section.title} className="flex flex-col gap-1">
                      <h3 className="text-sm font-medium text-foreground">{section.title}</h3>
                      <p className="text-sm text-muted-foreground">{section.body}</p>
                    </section>
                  ))}
                </ScrollAreaContent>
              </ScrollAreaViewport>
              <ScrollAreaScrollbar>
                <ScrollAreaThumb />
              </ScrollAreaScrollbar>
            </ScrollArea>
            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>Close</DialogClose>
            </DialogFooter>
          </DialogPopup>
        </DialogViewport>
      </DialogPortal>
    </Dialog>
  );
}
