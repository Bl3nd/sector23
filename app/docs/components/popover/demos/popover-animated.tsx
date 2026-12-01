"use client";

import type { ComponentType } from "react";

import { Bell, HelpCircle } from "lucide-react";

import { Button } from "@/registry/sector23/ui/button";
import {
  createPopoverHandle,
  Popover,
  PopoverArrow,
  PopoverDescription,
  PopoverPopup,
  PopoverPortal,
  PopoverPositioner,
  PopoverTitle,
  PopoverTrigger,
  PopoverViewport,
} from "@/registry/sector23/ui/popover";

const demoHandle = createPopoverHandle<ComponentType>();

export function PopoverAnimated() {
  return (
    <div className="flex items-center gap-2">
      <PopoverTrigger
        render={<Button variant="outline" size="icon-medium" />}
        aria-label="Notifications"
        handle={demoHandle}
        payload={NotificationsPanel}
      >
        <Bell />
      </PopoverTrigger>
      <PopoverTrigger
        render={<Button variant="outline" size="icon-medium" />}
        aria-label="Help"
        handle={demoHandle}
        payload={HelpPanel}
      >
        <HelpCircle />
      </PopoverTrigger>

      <Popover handle={demoHandle}>
        {({ payload: Payload }) => (
          <PopoverPortal>
            <PopoverPositioner>
              <PopoverPopup>
                <PopoverArrow />
                <PopoverViewport>{Payload !== undefined && <Payload />}</PopoverViewport>
              </PopoverPopup>
            </PopoverPositioner>
          </PopoverPortal>
        )}
      </Popover>
    </div>
  );
}

function NotificationsPanel() {
  return (
    <div className="flex flex-col gap-1">
      <PopoverTitle>Notifications</PopoverTitle>
      <PopoverDescription>You are all caught up. Good job!</PopoverDescription>
    </div>
  );
}

function HelpPanel() {
  return (
    <div className="flex flex-col gap-1">
      <PopoverTitle>Need help?</PopoverTitle>
      <PopoverDescription>Contact support at support@example.com</PopoverDescription>
    </div>
  );
}
