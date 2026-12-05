"use client";

import { Fragment } from "react";

import { Button } from "@/registry/sector23/ui/button";
import {
  createMenuHandle,
  Menu,
  MenuArrow,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuPopup,
  MenuPortal,
  MenuPositioner,
  MenuSeparator,
  MenuTrigger,
  MenuViewport,
} from "@/registry/sector23/ui/menu";

type MenuContent = {
  heading: string;
  groups: string[][];
};

const MENUS = {
  file: {
    heading: "File",
    groups: [
      ["New File", "New Window", "Open…"],
      ["Save", "Save As…", "Close Tab"],
    ],
  },
  edit: {
    heading: "Edit",
    groups: [
      ["Undo", "Redo"],
      ["Cut", "Copy", "Paste"],
      ["Find and Replace…", "Select All"],
    ],
  },
  view: {
    heading: "View",
    groups: [
      ["Command Palette…", "Appearance"],
      ["Zoom In", "Zoom Out", "Reset Zoom"],
    ],
  },
} as const satisfies Record<string, MenuContent>;

const demoHandle = createMenuHandle<keyof typeof MENUS>();

export function MenuAnimated() {
  return (
    <div className="flex items-center gap-1">
      {Object.entries(MENUS).map(([key, menu]) => (
        <MenuTrigger
          key={key}
          render={<Button variant="ghost" />}
          handle={demoHandle}
          payload={key as keyof typeof MENUS}
        >
          {menu.heading}
        </MenuTrigger>
      ))}

      <Menu handle={demoHandle} modal={false}>
        {({ payload }) => (
          <MenuPortal>
            <MenuPositioner align="start">
              <MenuPopup>
                <MenuArrow />
                <MenuViewport>
                  {payload &&
                    MENUS[payload].groups.map((group, groupIndex) => (
                      <Fragment key={groupIndex}>
                        <MenuGroup>
                          {groupIndex == 0 && (
                            <MenuGroupLabel>{MENUS[payload].heading}</MenuGroupLabel>
                          )}
                          {group.map((item) => (
                            <MenuItem key={item}>{item}</MenuItem>
                          ))}
                        </MenuGroup>
                        {groupIndex < MENUS[payload].groups.length - 1 && <MenuSeparator />}
                      </Fragment>
                    ))}
                </MenuViewport>
              </MenuPopup>
            </MenuPositioner>
          </MenuPortal>
        )}
      </Menu>
    </div>
  );
}
