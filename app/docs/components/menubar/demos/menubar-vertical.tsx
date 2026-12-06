import { ChevronRight } from "lucide-react";

import { Button } from "@/registry/sector23/ui/button";
import {
  Menu,
  MenuArrow,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuPopup,
  MenuPortal,
  MenuPositioner,
  MenuSeparator,
  MenuSubmenu,
  MenuSubmenuTrigger,
  MenuTrigger,
} from "@/registry/sector23/ui/menu";
import { Menubar } from "@/registry/sector23/ui/menubar";

export function MenubarVertical() {
  return (
    <Menubar orientation="vertical">
      <Menu>
        <MenuTrigger render={<Button variant="ghost" />}>File</MenuTrigger>
        <MenuPortal>
          <MenuPositioner align="start">
            <MenuPopup>
              <MenuArrow />
              <MenuItem>
                New File <kbd>Ctrl+N</kbd>
              </MenuItem>
              <MenuItem>
                Open... <kbd>Ctrl+O</kbd>
              </MenuItem>
              <MenuItem>
                Save <kbd>Ctrl+S</kbd>
              </MenuItem>
              <MenuSeparator />
              <MenuSubmenu>
                <MenuSubmenuTrigger>
                  Export
                  <ChevronRight />
                </MenuSubmenuTrigger>
                <MenuPortal>
                  <MenuPositioner>
                    <MenuPopup>
                      <MenuItem>PDF</MenuItem>
                      <MenuItem>HTML</MenuItem>
                      <MenuItem>Markdown</MenuItem>
                    </MenuPopup>
                  </MenuPositioner>
                </MenuPortal>
              </MenuSubmenu>
              <MenuSeparator />
              <MenuItem>
                Print <kbd>Ctrl+P</kbd>
              </MenuItem>
            </MenuPopup>
          </MenuPositioner>
        </MenuPortal>
      </Menu>

      <Menu>
        <MenuTrigger render={<Button variant="ghost" />}>Edit</MenuTrigger>
        <MenuPortal>
          <MenuPositioner align="start">
            <MenuPopup>
              <MenuArrow />
              <MenuItem>
                Undo <kbd>Ctrl+Z</kbd>
              </MenuItem>
              <MenuItem>
                Redo <kbd>Ctrl+Y</kbd>
              </MenuItem>
              <MenuSeparator />
              <MenuGroup>
                <MenuGroupLabel>Clipboard</MenuGroupLabel>
                <MenuItem>
                  Cut <kbd>Ctrl+X</kbd>
                </MenuItem>
                <MenuItem>
                  Copy <kbd>Ctrl+C</kbd>
                </MenuItem>
                <MenuItem>
                  Paste <kbd>Ctrl+V</kbd>
                </MenuItem>
              </MenuGroup>
            </MenuPopup>
          </MenuPositioner>
        </MenuPortal>
      </Menu>

      <Menu>
        <MenuTrigger render={<Button variant="ghost" />}>View</MenuTrigger>
        <MenuPortal>
          <MenuPositioner align="start">
            <MenuPopup>
              <MenuArrow />
              <MenuGroup>
                <MenuGroupLabel>Zoom</MenuGroupLabel>
                <MenuItem>
                  Zoom In <kbd>Ctrl++</kbd>
                </MenuItem>
                <MenuItem>
                  Zoom Out <kbd>Ctrl+-</kbd>
                </MenuItem>
                <MenuItem>
                  Reset Zoom <kbd>Ctrl+0</kbd>
                </MenuItem>
              </MenuGroup>
              <MenuSeparator />
              <MenuItem>Full Screen</MenuItem>
            </MenuPopup>
          </MenuPositioner>
        </MenuPortal>
      </Menu>
    </Menubar>
  );
}
