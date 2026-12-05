import { Ellipsis } from "lucide-react";

import { Button } from "@/registry/sector23/ui/button";
import {
  Menu,
  MenuGroupLabel,
  MenuPopup,
  MenuPortal,
  MenuPositioner,
  MenuRadioGroup,
  MenuRadioItem,
  MenuRadioItemIndicator,
  MenuTrigger,
} from "@/registry/sector23/ui/menu";

export function MenuRadioItems() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="outline" size="icon-medium" />} aria-label="Open menu">
        <Ellipsis />
      </MenuTrigger>
      <MenuPortal>
        <MenuPositioner>
          <MenuPopup>
            <MenuRadioGroup defaultValue="date">
              <MenuGroupLabel>Sort by</MenuGroupLabel>
              <MenuRadioItem value="date">
                <MenuRadioItemIndicator />
                <span>Date</span>
              </MenuRadioItem>
              <MenuRadioItem value="name">
                <MenuRadioItemIndicator />
                <span>Name</span>
              </MenuRadioItem>
              <MenuRadioItem value="type">
                <MenuRadioItemIndicator />
                <span>Type</span>
              </MenuRadioItem>
              <MenuRadioItem value="size">
                <MenuRadioItemIndicator />
                <span>Size</span>
              </MenuRadioItem>
            </MenuRadioGroup>
          </MenuPopup>
        </MenuPositioner>
      </MenuPortal>
    </Menu>
  );
}
