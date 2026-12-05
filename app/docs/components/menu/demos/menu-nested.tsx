import { AppWindowPlus, ChevronRight, EllipsisVertical, HatGlasses } from "lucide-react";

import { Button } from "@/registry/sector23/ui/button";
import {
  Menu,
  MenuItem,
  MenuLinkItem,
  MenuPopup,
  MenuPortal,
  MenuPositioner,
  MenuSeparator,
  MenuSubmenu,
  MenuSubmenuTrigger,
  MenuTrigger,
} from "@/registry/sector23/ui/menu";

export function MenuNested() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="outline" size="icon-medium" />} aria-label="Open menu">
        <EllipsisVertical />
      </MenuTrigger>
      <MenuPortal>
        <MenuPositioner>
          <MenuPopup>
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
            <MenuSubmenu>
              <MenuSubmenuTrigger>
                Bookmarks
                <ChevronRight />
              </MenuSubmenuTrigger>
              <MenuPortal>
                <MenuPositioner>
                  <MenuPopup>
                    <MenuLinkItem href="#">Documentation</MenuLinkItem>
                    <MenuLinkItem href="#">GitHub</MenuLinkItem>
                    <MenuLinkItem href="#">Design System</MenuLinkItem>
                    <MenuLinkItem href="#">Release Notes</MenuLinkItem>
                    <MenuLinkItem href="#">API Reference</MenuLinkItem>
                    <MenuLinkItem href="#">Changelog</MenuLinkItem>
                  </MenuPopup>
                </MenuPositioner>
              </MenuPortal>
            </MenuSubmenu>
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
