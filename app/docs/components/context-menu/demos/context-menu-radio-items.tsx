import {
  ContextMenu,
  ContextMenuGroupLabel,
  ContextMenuPopup,
  ContextMenuPortal,
  ContextMenuPositioner,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuRadioItemIndicator,
  ContextMenuTrigger,
} from "@/registry/sector23/ui/context-menu";

export function ContextMenuRadioItems() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-36 w-64 items-center justify-center rounded-lg border border-dashed border-border text-sm text-muted-foreground select-none">
        Right-click here
      </ContextMenuTrigger>
      <ContextMenuPortal>
        <ContextMenuPositioner>
          <ContextMenuPopup>
            <ContextMenuRadioGroup defaultValue="date">
              <ContextMenuGroupLabel>Sort by</ContextMenuGroupLabel>
              <ContextMenuRadioItem value="date">
                <ContextMenuRadioItemIndicator />
                <span>Date</span>
              </ContextMenuRadioItem>
              <ContextMenuRadioItem value="name">
                <ContextMenuRadioItemIndicator />
                <span>Name</span>
              </ContextMenuRadioItem>
              <ContextMenuRadioItem value="type">
                <ContextMenuRadioItemIndicator />
                <span>Type</span>
              </ContextMenuRadioItem>
              <ContextMenuRadioItem value="size">
                <ContextMenuRadioItemIndicator />
                <span>Size</span>
              </ContextMenuRadioItem>
            </ContextMenuRadioGroup>
          </ContextMenuPopup>
        </ContextMenuPositioner>
      </ContextMenuPortal>
    </ContextMenu>
  );
}
