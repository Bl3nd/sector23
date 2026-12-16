import { ChevronRight } from "lucide-react";

import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@/registry/sector23/ui/collapsible";

export function CollapsibleDefault() {
  return (
    <Collapsible className="flex w-full max-w-xs flex-col">
      <CollapsibleTrigger className="group flex w-fit items-center gap-2 rounded-md border border-transparent px-2.5 py-1.5 text-sm font-medium text-foreground transition-[background-color,border-color,box-shadow] duration-150 ease-default outline-none hover:bg-accent hover:text-accent-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40 data-panel-open:bg-accent data-panel-open:text-accent-foreground">
        <ChevronRight className="size-3.5 text-muted-foreground transition-transform duration-150 ease-emphasized group-data-panel-open:rotate-90 motion-reduce:transition-none" />
        Recovery keys
      </CollapsibleTrigger>
      <CollapsiblePanel
        contentProps={{
          className:
            "mt-1.5 flex flex-col gap-1.5 rounded-md border border-border bg-muted/50 px-3 py-2.5 font-mono text-xs text-muted-foreground",
        }}
      >
        <div>4829-1735-6621</div>
        <div>9182-6407-5532</div>
        <div>3051-7924-9018</div>
      </CollapsiblePanel>
    </Collapsible>
  );
}
