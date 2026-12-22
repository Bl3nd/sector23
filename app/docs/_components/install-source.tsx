"use client";

import { ChevronRight } from "lucide-react";

import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@/registry/sector23/ui/collapsible";

import type { RegistryFileSource } from "../_lib/manual-install";

import { CopyButton } from "./copy-button";

const PRE_CLASS_NAME =
  "twinkleplop overflow-x-auto px-4 py-3.5 font-mono text-xs leading-relaxed text-foreground";

export function InstallSource({ file }: { file: RegistryFileSource }) {
  return (
    <Collapsible className="overflow-hidden rounded-lg border border-border bg-card">
      <div className="flex items-center gap-1 border-border bg-card/80 pe-1.5">
        <CollapsibleTrigger className="group flex min-w-0 flex-1 items-center gap-2 px-3 py-2 text-left font-mono text-xs text-foreground outline-none hover:bg-accent focus-visible:bg-accent">
          <ChevronRight className="size-3.5 shrink-0 text-muted-foreground transition-transform duration-150 ease-emphasized group-data-panel-open:rotate-90 motion-reduce:transition-none" />
          <span className="truncate">{file.path}</span>
        </CollapsibleTrigger>
        <CopyButton code={file.source} />
      </div>
      <CollapsiblePanel>
        {file.html ? (
          <div
            className="border-t border-border bg-muted/50"
            dangerouslySetInnerHTML={{ __html: file.html }}
          />
        ) : (
          <pre className={`${PRE_CLASS_NAME} border-t border-border bg-muted/50`}>
            <code>{file.source}</code>
          </pre>
        )}
      </CollapsiblePanel>
    </Collapsible>
  );
}
