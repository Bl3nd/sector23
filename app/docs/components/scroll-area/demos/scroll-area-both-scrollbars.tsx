import {
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaCorner,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from "@/registry/sector23/ui/scroll-area";

const items = Array.from({ length: 36 }, (_, index) => index + 1);

export function ScrollAreaBothScrollbars() {
  return (
    <ScrollArea className="h-56 w-full max-w-sm">
      <ScrollAreaViewport>
        <ScrollAreaContent className="grid w-max grid-cols-6 gap-3">
          {items.map((item) => (
            <div
              key={item}
              className="flex h-16 w-24 items-center justify-center rounded-md border border-border bg-muted/50 font-mono text-xs text-muted-foreground tabular-nums"
            >
              Cell {String(item).padStart(2, "0")}
            </div>
          ))}
        </ScrollAreaContent>
      </ScrollAreaViewport>
      <ScrollAreaScrollbar>
        <ScrollAreaThumb />
      </ScrollAreaScrollbar>
      <ScrollAreaScrollbar orientation="horizontal">
        <ScrollAreaThumb />
      </ScrollAreaScrollbar>
      <ScrollAreaCorner />
    </ScrollArea>
  );
}
