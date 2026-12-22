"use client";

import { ChevronRight } from "lucide-react";
import { useState, type ReactNode } from "react";

import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@/registry/sector23/ui/collapsible";
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "@/registry/sector23/ui/tabs";

import type { ManualInstall } from "../_lib/manual-install";

import { InstallScrollArea } from "./install-scroll-area";
import { InstallSource } from "./install-source";

interface InstallTabsProps {
  command: ReactNode;
  dependencies: ReactNode;
  manual: ManualInstall;
}

export function InstallTabs({ command, dependencies, manual }: InstallTabsProps) {
  const [collapsibleOpen, setCollapsibleOpen] = useState(true);

  return (
    <Tabs
      defaultValue="command"
      variant="line"
      className="my-4 overflow-hidden rounded-lg border border-border bg-muted/50 shadow-xs"
    >
      <div className="border-b border-border bg-card/80 px-2.5">
        <TabsList className="mb-0 h-9 w-full border-b-0">
          <TabsTab value="command" className="px-2 text-xs">
            Command
          </TabsTab>
          <TabsTab value="manual" className="px-2 text-xs">
            Manual
          </TabsTab>
          <TabsIndicator />
        </TabsList>
      </div>
      <TabsPanel value="command" className="rounded-none border-0 bg-transparent p-0">
        <InstallScrollArea>{command}</InstallScrollArea>
      </TabsPanel>
      <TabsPanel value="manual" className="rounded-none border-0 bg-transparent p-0">
        <Collapsible
          className="flex flex-col"
          open={collapsibleOpen}
          onOpenChange={setCollapsibleOpen}
        >
          <CollapsibleTrigger className="group flex w-full items-center gap-2 px-3 py-2.5 text-left text-sm font-medium text-foreground outline-none hover:bg-accent focus-visible:bg-accent">
            <ChevronRight className="size-3.5 shrink-0 text-muted-foreground transition-transform duration-150 ease-emphasized group-data-panel-open:rotate-90 motion-reduce:transition-none" />
            Manual installation
          </CollapsibleTrigger>
          <CollapsiblePanel>
            <InstallScrollArea>
              <div className="flex flex-col gap-4 border-t border-border px-4 py-4">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  File paths use the default shadcn aliases.
                </p>
                <ol className="flex list-decimal flex-col gap-4 ps-5 text-sm leading-relaxed text-foreground">
                  <li>
                    <p>Install the npm dependencies.</p>
                    <div className="mt-2">{dependencies}</div>
                  </li>
                  {manual.utility ? (
                    <li>
                      <p>
                        Copy the shared <code className="font-mono text-xs">merge-tv</code> helper
                        if it is not already in your project.
                      </p>
                      <div className="mt-2">
                        <InstallSource file={manual.utility} />
                      </div>
                    </li>
                  ) : null}
                  <li>
                    <p>Copy the component files into your project.</p>
                    <div className="mt-2 flex flex-col gap-2">
                      {manual.files.map((file) => (
                        <InstallSource key={file.path} file={file} />
                      ))}
                    </div>
                  </li>
                  {manual.css ? (
                    <li>
                      <p>
                        Add the easing tokens this component uses to your CSS{" "}
                        <code className="font-mono text-xs">@theme</code> block.
                      </p>
                      <div className="mt-2">
                        <InstallSource file={manual.css} />
                      </div>
                    </li>
                  ) : null}
                </ol>
              </div>
            </InstallScrollArea>
          </CollapsiblePanel>
        </Collapsible>
      </TabsPanel>
    </Tabs>
  );
}
