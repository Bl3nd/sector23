import type { PackageManagerCommands } from "@/app/lib/package-manager";

import { resolvePackageManagerCommands } from "@/app/lib/package-manager";

import { PackageManagerCommandClient } from "./package-manager-command-client";

interface PackageManagerCommandProps {
  command: string;
  npm?: string;
  pnpm?: string;
  yarn?: string;
  bun?: string;
  className?: string;
}

const PRE_CLASS_NAME =
  "overflow-x-auto px-4 py-3.5 font-mono text-xs leading-relaxed text-muted-foreground";

export function PackageManagerCommand({
  command,
  npm,
  pnpm,
  yarn,
  bun,
  className,
}: PackageManagerCommandProps) {
  const overrides: Partial<PackageManagerCommands> = {
    ...(npm ? { npm } : {}),
    ...(pnpm ? { pnpm } : {}),
    ...(yarn ? { yarn } : {}),
    ...(bun ? { bun } : {}),
  };

  const commands = resolvePackageManagerCommands(command, overrides);

  return (
    <PackageManagerCommandClient
      commands={commands}
      preClassName={PRE_CLASS_NAME}
      className={className}
    />
  );
}
