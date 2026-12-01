import { Bell } from "lucide-react";

import { Button } from "@/registry/sector23/ui/button";
import {
  Popover,
  PopoverArrow,
  PopoverDescription,
  PopoverPopup,
  PopoverPortal,
  PopoverPositioner,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/sector23/ui/popover";

export function PopoverDefault() {
  return (
    <Popover>
      <PopoverTrigger
        render={<Button variant="outline" size="icon-medium" />}
        aria-label="Notifications"
      >
        <Bell />
      </PopoverTrigger>
      <PopoverPortal>
        <PopoverPositioner>
          <PopoverPopup>
            <PopoverArrow />
            <PopoverTitle>Notifications</PopoverTitle>
            <PopoverDescription>You are all caught up. Good job!</PopoverDescription>
          </PopoverPopup>
        </PopoverPositioner>
      </PopoverPortal>
    </Popover>
  );
}
