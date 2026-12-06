import { Check } from "lucide-react";

import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuCheckboxItemIndicator,
  ContextMenuPopup,
  ContextMenuPortal,
  ContextMenuPositioner,
  ContextMenuTrigger,
} from "@/registry/sector23/ui/context-menu";

export function ContextMenuCheckboxItems() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-36 w-64 items-center justify-center rounded-lg border border-dashed border-border text-sm text-muted-foreground select-none">
        Right-click here
      </ContextMenuTrigger>
      <ContextMenuPortal>
        <ContextMenuPositioner>
          <ContextMenuPopup>
            <ContextMenuCheckboxItem defaultChecked>
              <ContextMenuCheckboxItemIndicator>
                <Check />
              </ContextMenuCheckboxItemIndicator>
              <span>Show Bookmarks Bar</span>
            </ContextMenuCheckboxItem>
            <ContextMenuCheckboxItem>
              <ContextMenuCheckboxItemIndicator>
                <Check />
              </ContextMenuCheckboxItemIndicator>
              <span>Show Full URLs</span>
            </ContextMenuCheckboxItem>
            <ContextMenuCheckboxItem defaultChecked>
              <ContextMenuCheckboxItemIndicator>
                <Check />
              </ContextMenuCheckboxItemIndicator>
              <span>Show Status Bar</span>
            </ContextMenuCheckboxItem>
            <ContextMenuCheckboxItem>
              <ContextMenuCheckboxItemIndicator>
                <Check />
              </ContextMenuCheckboxItemIndicator>
              <span>Show Sidebar</span>
            </ContextMenuCheckboxItem>
          </ContextMenuPopup>
        </ContextMenuPositioner>
      </ContextMenuPortal>
    </ContextMenu>
  );
}
