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
    title: "5. Privacy and data handling",
    body: "We collect and process only the information necessary to provide and improve the service, as described in our privacy policy. We do not sell your personal information to third parties.",
  },
  {
    title: "6. Security practices",
    body: "We maintain administrative, technical, and physical safeguards designed to protect data stored on the platform. You remain responsible for securing devices and networks used to connect to the service.",
  },
  {
    title: "7. Third-party integrations",
    body: "Optional integrations connect your workspace to external services governed by their own terms and privacy policies. Enabling an integration authorizes the exchange of data required for it to function.",
  },
  {
    title: "8. Billing and subscriptions",
    body: "Paid plans renew automatically at the end of each billing cycle unless canceled beforehand. Changes to your plan take effect immediately or at the start of the next billing period depending on the adjustment.",
  },
  {
    title: "9. Service availability",
    body: "We aim to keep the service available and reliable, though scheduled maintenance and unexpected outages may occasionally occur. We will provide advance notice for planned downtime whenever possible.",
  },
  {
    title: "10. Intellectual property",
    body: "The service, including its design, software, and trademarks, is protected by intellectual property laws. Nothing in these terms grants you a right to use our branding or copy underlying software.",
  },
  {
    title: "11. Limitation of liability",
    body: "To the fullest extent permitted by law, we are not liable for indirect, incidental, special, or consequential damages arising from your use of or inability to use the service.",
  },
  {
    title: "12. Changes to these terms",
    body: "We may update these terms from time to time to reflect improvements to the service or changes in legal requirements. Continued use after updates take effect constitutes acceptance of the revised terms.",
  },
  {
    title: "13. Termination",
    body: "You may stop using the service and delete your account at any time. We reserve the right to suspend or terminate accounts that materially violate these terms.",
  },
];

export function DialogOutsideScroll() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Terms of service</DialogTrigger>
      <DialogPortal>
        <DialogBackdrop />
        <DialogViewport>
          <ScrollArea style={{ position: undefined }} className="size-full overscroll-contain">
            <ScrollAreaViewport className="h-full overscroll-contain border-0">
              <ScrollAreaContent className="flex min-h-full items-center justify-center p-0">
                <DialogPopup className="my-12">
                  <DialogHeader>
                    <DialogTitle>Terms of service</DialogTitle>
                    <DialogClose render={<Button variant="ghost" />}>
                      <X />
                    </DialogClose>
                    <DialogDescription>
                      Please review the terms below before continuing to use the platform.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="flex flex-col gap-3">
                    {sections.map((section) => (
                      <section key={section.title} className="flex flex-col gap-1">
                        <h3 className="text-sm font-medium text-foreground">{section.title}</h3>
                        <p className="text-sm text-muted-foreground">{section.body}</p>
                      </section>
                    ))}
                  </div>
                  <DialogFooter>
                    <DialogClose render={<Button variant="outline" />}>Close</DialogClose>
                  </DialogFooter>
                </DialogPopup>
              </ScrollAreaContent>
            </ScrollAreaViewport>
            <ScrollAreaScrollbar>
              <ScrollAreaThumb />
            </ScrollAreaScrollbar>
          </ScrollArea>
        </DialogViewport>
      </DialogPortal>
    </Dialog>
  );
}
