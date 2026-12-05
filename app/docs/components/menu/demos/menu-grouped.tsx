import { AppWindowPlus, Ellipsis, HatGlasses } from "lucide-react";

import { Button } from "@/registry/sector23/ui/button";
import {
  Menu,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuPopup,
  MenuPortal,
  MenuPositioner,
  MenuSeparator,
  MenuTrigger,
} from "@/registry/sector23/ui/menu";

export function MenuGrouped() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="outline" size="icon-medium" />} aria-label="Open menu">
        <Ellipsis />
      </MenuTrigger>
      <MenuPortal>
        <MenuPositioner>
          <MenuPopup>
            <MenuGroup>
              <MenuGroupLabel>Actions</MenuGroupLabel>
              <MenuItem>
                New Tab <kbd>Ctrl+T</kbd>
              </MenuItem>
              <MenuItem>
                <span>
                  <AppWindowPlus />
                  New Window
                </span>
                <kbd>Ctrl+N</kbd>
              </MenuItem>
              <MenuItem>
                <span>
                  <HatGlasses />
                  New Private Window
                </span>
                <kbd>Ctrl+Shift+P</kbd>
              </MenuItem>
            </MenuGroup>
            <MenuSeparator />
            <MenuGroup>
              <MenuGroupLabel>Other</MenuGroupLabel>
              <MenuItem>Downloads</MenuItem>
              <MenuItem>Settings</MenuItem>
              <MenuItem>Help</MenuItem>
              <MenuItem>About</MenuItem>
            </MenuGroup>
          </MenuPopup>
        </MenuPositioner>
      </MenuPortal>
    </Menu>
  );
}
