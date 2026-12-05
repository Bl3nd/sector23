import { AppWindowPlus, ChevronRight, Ellipsis, HatGlasses, X } from "lucide-react";

import { Button } from "@/registry/sector23/ui/button";
import {
  Menu,
  MenuClear,
  MenuEmpty,
  MenuFilterProvider,
  MenuGroup,
  MenuGroupLabel,
  MenuInput,
  MenuInputContainer,
  MenuItem,
  MenuList,
  MenuPopup,
  MenuPortal,
  MenuPositioner,
  MenuSeparator,
  MenuSubmenu,
  MenuSubmenuTrigger,
  MenuTrigger,
} from "@/registry/sector23/ui/menu";

const bookmarks = [
  "Documentation",
  "GitHub",
  "Design System",
  "Release Notes",
  "API Reference",
  "Changelog",
];

export function MenuFiltering() {
  return (
    <MenuFilterProvider>
      <Menu>
        <MenuTrigger
          render={<Button variant="outline" size="icon-medium" />}
          aria-label="Open menu"
        >
          <Ellipsis />
        </MenuTrigger>
        <MenuPortal>
          <MenuPositioner>
            <MenuPopup className="w-full sm:w-72">
              <MenuInputContainer>
                <MenuInput aria-label="Filter menu" placeholder="Filter menu..." />
                <MenuClear aria-label="Clear filter">
                  <X />
                </MenuClear>
              </MenuInputContainer>
              <MenuEmpty>No results found.</MenuEmpty>
              <MenuList>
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
                  <MenuFilterProvider>
                    <MenuSubmenu>
                      <MenuSubmenuTrigger>
                        Bookmarks
                        <ChevronRight />
                      </MenuSubmenuTrigger>
                      <MenuPortal>
                        <MenuPositioner>
                          <MenuPopup>
                            <MenuInputContainer>
                              <MenuInput
                                aria-label="Filter bookmarks"
                                placeholder="Filter bookmarks..."
                              />
                              <MenuClear aria-label="Clear filter">
                                <X />
                              </MenuClear>
                            </MenuInputContainer>
                            <MenuEmpty>No bookmarks found.</MenuEmpty>
                            <MenuList>
                              {bookmarks.map((bookmark) => (
                                <MenuItem key={bookmark}>{bookmark}</MenuItem>
                              ))}
                            </MenuList>
                          </MenuPopup>
                        </MenuPositioner>
                      </MenuPortal>
                    </MenuSubmenu>
                  </MenuFilterProvider>
                </MenuGroup>
                <MenuSeparator />
                <MenuGroup>
                  <MenuGroupLabel>Other</MenuGroupLabel>
                  <MenuItem>Downloads</MenuItem>
                  <MenuItem>Extensions</MenuItem>
                  <MenuItem>Settings</MenuItem>
                  <MenuItem>Help</MenuItem>
                  <MenuItem>About</MenuItem>
                </MenuGroup>
              </MenuList>
            </MenuPopup>
          </MenuPositioner>
        </MenuPortal>
      </Menu>
    </MenuFilterProvider>
  );
}
