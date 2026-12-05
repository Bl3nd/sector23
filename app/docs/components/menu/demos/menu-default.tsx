import { AppWindowPlus, Ellipsis, HatGlasses } from "lucide-react";

import { Button } from "@/registry/sector23/ui/button";
import {
  Menu,
  MenuArrow,
  MenuItem,
  MenuPopup,
  MenuPortal,
  MenuPositioner,
  MenuSeparator,
  MenuTrigger,
} from "@/registry/sector23/ui/menu";

export function MenuDefault() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="outline" size="icon-medium" />} aria-label="Open menu">
        <Ellipsis />
      </MenuTrigger>
      <MenuPortal>
        <MenuPositioner>
          <MenuPopup>
            <MenuArrow />
            <MenuItem>
              New Tab <kbd>Ctrl+N</kbd>
            </MenuItem>
            <MenuItem>
              <span>
                <AppWindowPlus />
                New Window
              </span>
              <kbd>Ctrl+Shift+N</kbd>
            </MenuItem>
            <MenuItem>
              <span>
                <HatGlasses />
                New Private Window
              </span>
              <kbd>Ctrl+Shift+P</kbd>
            </MenuItem>
            <MenuSeparator />
            <MenuItem>Downloads</MenuItem>
            <MenuItem>Settings</MenuItem>
            <MenuItem>Help</MenuItem>
            <MenuItem>About</MenuItem>
          </MenuPopup>
        </MenuPositioner>
      </MenuPortal>
    </Menu>
  );
}
