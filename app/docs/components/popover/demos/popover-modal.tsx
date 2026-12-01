import { Bell } from "lucide-react";

import { Button } from "@/registry/sector23/ui/button";
import {
  Popover,
  PopoverBackdrop,
  PopoverDescription,
  PopoverPopup,
  PopoverPortal,
  PopoverPositioner,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/sector23/ui/popover";

export function PopoverModal() {
  return (
    <Popover modal>
      <PopoverTrigger
        render={<Button variant="outline" size="icon-medium" />}
        aria-label="Notifications"
      >
        <Bell />
      </PopoverTrigger>
      <PopoverPortal>
        <PopoverBackdrop />
        <PopoverPositioner>
          <PopoverPopup>
            <PopoverTitle>Notifications</PopoverTitle>
            <PopoverDescription>You are all caught up. Good job!</PopoverDescription>
          </PopoverPopup>
        </PopoverPositioner>
      </PopoverPortal>
    </Popover>
  );
}
