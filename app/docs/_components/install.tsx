import { PackageManagerCommand } from "@/app/components/package-manager-command";

import { loadManualInstall } from "../_lib/manual-install";
import { InstallTabs } from "./install-tabs";

interface InstallProps {
  name: string;
}

export async function Install({ name }: InstallProps) {
  const manual = await loadManualInstall(name);

  if (!manual) {
    return (
      <p className="my-4 text-sm text-muted-foreground">
        Installation instructions for <code className="font-mono">{name}</code> are unavailable.
      </p>
    );
  }

  return (
    <InstallTabs
      command={
        <PackageManagerCommand
          command={`npx shadcn@latest add @sector23/${name}`}
          className="my-0 rounded-none border-0 bg-transparent shadow-none"
        />
      }
      dependencies={<PackageManagerCommand command={manual.dependencyCommand} className="my-0" />}
      manual={manual}
    />
  );
}
