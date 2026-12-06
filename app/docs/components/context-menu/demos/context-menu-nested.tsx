import { ChevronRight, ClipboardPaste, Copy, Scissors } from "lucide-react";

import {
  ContextMenu,
  ContextMenuItem,
  ContextMenuPopup,
  ContextMenuPortal,
  ContextMenuPositioner,
  ContextMenuSeparator,
  ContextMenuSubmenu,
  ContextMenuSubmenuTrigger,
  ContextMenuTrigger,
} from "@/registry/sector23/ui/context-menu";

export function ContextMenuNested() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-36 w-64 items-center justify-center rounded-lg border border-dashed border-border text-sm text-muted-foreground select-none">
        Right-click here
      </ContextMenuTrigger>
      <ContextMenuPortal>
        <ContextMenuPositioner>
          <ContextMenuPopup>
            <ContextMenuItem>
              <span>
                <Scissors />
                Cut
              </span>
              <kbd>Ctrl+X</kbd>
            </ContextMenuItem>
            <ContextMenuItem>
              <span>
                <Copy />
                Copy
              </span>
              <kbd>Ctrl+C</kbd>
            </ContextMenuItem>
            <ContextMenuItem>
              <span>
                <ClipboardPaste />
                Paste
              </span>
              <kbd>Ctrl+V</kbd>
            </ContextMenuItem>
            <ContextMenuSeparator />
            <ContextMenuSubmenu>
              <ContextMenuSubmenuTrigger>
                Share
                <ChevronRight />
              </ContextMenuSubmenuTrigger>
              <ContextMenuPortal>
                <ContextMenuPositioner>
                  <ContextMenuPopup>
                    <ContextMenuItem>Copy Link</ContextMenuItem>
                    <ContextMenuItem>Email</ContextMenuItem>
                    <ContextMenuItem>Messages</ContextMenuItem>
                    <ContextMenuItem>Notes</ContextMenuItem>
                  </ContextMenuPopup>
                </ContextMenuPositioner>
              </ContextMenuPortal>
            </ContextMenuSubmenu>
            <ContextMenuItem>
              Reload <kbd>Ctrl+R</kbd>
            </ContextMenuItem>
            <ContextMenuItem>Save As</ContextMenuItem>
            <ContextMenuItem>Inspect</ContextMenuItem>
          </ContextMenuPopup>
        </ContextMenuPositioner>
      </ContextMenuPortal>
    </ContextMenu>
  );
}
