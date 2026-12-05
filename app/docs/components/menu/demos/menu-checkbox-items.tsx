import { Ellipsis } from "lucide-react";

import { Button } from "@/registry/sector23/ui/button";
import {
  Menu,
  MenuCheckboxItem,
  MenuCheckboxItemIndicator,
  MenuPopup,
  MenuPortal,
  MenuPositioner,
  MenuTrigger,
} from "@/registry/sector23/ui/menu";

export function MenuCheckboxItems() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="outline" size="icon-medium" />} aria-label="Open menu">
        <Ellipsis />
      </MenuTrigger>
      <MenuPortal>
        <MenuPositioner>
          <MenuPopup>
            <MenuCheckboxItem defaultChecked>
              <MenuCheckboxItemIndicator />
              <span>Show Bookmarks Bar</span>
            </MenuCheckboxItem>
            <MenuCheckboxItem>
              <MenuCheckboxItemIndicator />
              <span>Show Full URLs</span>
            </MenuCheckboxItem>
            <MenuCheckboxItem defaultChecked>
              <MenuCheckboxItemIndicator />
              <span>Show Status Bar</span>
            </MenuCheckboxItem>
            <MenuCheckboxItem>
              <MenuCheckboxItemIndicator />
              <span>Show Sidebar</span>
            </MenuCheckboxItem>
          </MenuPopup>
        </MenuPositioner>
      </MenuPortal>
    </Menu>
  );
}
