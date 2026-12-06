import { ClipboardPaste, Copy, Scissors } from "lucide-react";

import {
  ContextMenu,
  ContextMenuItem,
  ContextMenuPopup,
  ContextMenuPortal,
  ContextMenuPositioner,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/registry/sector23/ui/context-menu";

export function ContextMenuItemDisabled() {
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
            <ContextMenuItem disabled>
              <span>
                <ClipboardPaste />
                Paste
              </span>
              <kbd>Ctrl+V</kbd>
            </ContextMenuItem>
            <ContextMenuSeparator />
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
