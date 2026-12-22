"use client";

import { Terminal } from "lucide-react";
import { twMerge } from "tailwind-variants";

import type { PackageManagerCommands } from "@/app/lib/package-manager";

import { CopyButton } from "@/app/docs/_components/copy-button";
import { isPackageManager, PACKAGE_MANAGERS } from "@/app/lib/package-manager";
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "@/registry/sector23/ui/tabs";

import { usePackageManager } from "./package-manager-store";

interface PackageManagerCommandClientProps {
  commands: PackageManagerCommands;
  preClassName: string;
  className?: string;
}

export function PackageManagerCommandClient({
  commands,
  preClassName,
  className,
}: PackageManagerCommandClientProps) {
  const { packageManager, setPackageManager } = usePackageManager();
  const activeCommand = commands[packageManager];

  return (
    <Tabs
      variant="line"
      value={packageManager}
      onValueChange={(value) => {
        if (isPackageManager(value)) {
          setPackageManager(value);
        }
      }}
      className={twMerge(
        "my-4 overflow-hidden rounded-lg border border-border bg-muted/50 shadow-xs",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2 border-b border-border bg-card/80 px-2.5">
        <div className="flex min-w-0 items-center gap-1.5">
          <Terminal aria-hidden="true" className="ms-1 size-3.5 shrink-0 text-muted-foreground" />
          <TabsList className="mb-0 h-9 border-b-0">
            {PACKAGE_MANAGERS.map((pm) => (
              <TabsTab key={pm} value={pm} className="px-2 font-mono text-xs">
                {pm}
              </TabsTab>
            ))}
            <TabsIndicator />
          </TabsList>
        </div>
        <CopyButton code={activeCommand} className="shrink-0" />
      </div>
      {PACKAGE_MANAGERS.map((pm) => (
        <TabsPanel key={pm} value={pm} className="rounded-none border-0 bg-transparent p-0">
          <pre className={preClassName}>
            <code>{commands[pm]}</code>
          </pre>
        </TabsPanel>
      ))}
    </Tabs>
  );
}
