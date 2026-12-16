import { Plus } from "lucide-react";

import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/registry/sector23/ui/accordion";

export function AccordionIcon() {
  return (
    <Accordion
      className="w-full max-w-sm"
      icon={<Plus className="group-data-panel-open:rotate-45" />}
    >
      <AccordionItem>
        <AccordionHeader>
          <AccordionTrigger>How do I reset my password?</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>
          Select Forgot password on the sign-in screen and enter your email address. We will send
          you a link to choose a new password.
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem>
        <AccordionHeader>
          <AccordionTrigger>Can I change my plan later?</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>
          Yes. You can upgrade or downgrade your plan at any time from your billing settings, and
          changes take effect immediately.
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem>
        <AccordionHeader>
          <AccordionTrigger>How do I export my workspace data?</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>
          Open Workspace settings and select Export data to download a copy of your projects,
          members, and activity history.
        </AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}
