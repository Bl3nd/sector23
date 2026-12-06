import { ClipboardPaste, Copy, Scissors } from "lucide-react";

import {
  ContextMenu,
  ContextMenuGroup,
  ContextMenuGroupLabel,
  ContextMenuItem,
  ContextMenuPopup,
  ContextMenuPortal,
  ContextMenuPositioner,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/registry/sector23/ui/context-menu";

export function ContextMenuGrouped() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-36 w-64 items-center justify-center rounded-lg border border-dashed border-border text-sm text-muted-foreground select-none">
        Right-click here
      </ContextMenuTrigger>
      <ContextMenuPortal>
        <ContextMenuPositioner>
          <ContextMenuPopup>
            <ContextMenuGroup>
              <ContextMenuGroupLabel>Edit</ContextMenuGroupLabel>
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
            </ContextMenuGroup>
            <ContextMenuSeparator />
            <ContextMenuGroup>
              <ContextMenuGroupLabel>Page</ContextMenuGroupLabel>
              <ContextMenuItem>
                Reload <kbd>Ctrl+R</kbd>
              </ContextMenuItem>
              <ContextMenuItem>Save As</ContextMenuItem>
              <ContextMenuItem>Inspect</ContextMenuItem>
            </ContextMenuGroup>
          </ContextMenuPopup>
        </ContextMenuPositioner>
      </ContextMenuPortal>
    </ContextMenu>
  );
}
