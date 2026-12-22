import { readFile } from "node:fs/promises";
import path from "node:path";
import { cache } from "react";

import { highlightCode } from "./highlight";

const NAME_PATTERN = /^[a-z0-9-]+$/;

const CODE_CLASS_NAME =
  "twinkleplop overflow-x-auto px-4 py-3.5 font-mono text-xs leading-relaxed text-foreground";

interface RegistryFile {
  path: string;
  type: string;
  target?: string;
}

interface RegistryItem {
  name: string;
  dependencies?: string[];
  registryDependencies?: string[];
  files?: RegistryFile[];
  cssVars?: {
    theme?: Record<string, string>;
  };
}

interface RegistryFileSource {
  path: string;
  language: string;
  source: string;
  html: string | null;
}

interface ManualInstall {
  dependencyCommand: string;
  utility: RegistryFileSource | null;
  files: RegistryFileSource[];
  css: RegistryFileSource | null;
}

function languageFromPath(filePath: string): string {
  if (filePath.endsWith(".tsx")) {
    return "tsx";
  }

  if (filePath.endsWith(".ts")) {
    return "ts";
  }

  if (filePath.endsWith(".css")) {
    return "css";
  }

  return "tsx";
}

function displayPath(target: string | undefined, fallback: string): string {
  if (!target) {
    return fallback;
  }

  return target.replace(/^@ui\//, "components/ui/").replace(/^@lib\//, "lib/");
}

function toFileSource(
  filePath: string,
  source: string,
  language = languageFromPath(filePath),
): RegistryFileSource {
  const formatted = source.replace(/\n$/, "");

  return {
    path: filePath,
    language,
    source: formatted,
    html: highlightCode(formatted, language, CODE_CLASS_NAME),
  };
}

async function readRegistryItems(file: string): Promise<RegistryItem[]> {
  const source = await readFile(path.join(process.cwd(), file), "utf8");
  const parsed = JSON.parse(source) as { items?: RegistryItem[] };
  return parsed.items ?? [];
}

async function readSourceFile(filePath: string): Promise<string> {
  return readFile(path.join(process.cwd(), filePath), "utf8");
}

function cssSource(theme: Record<string, string>): string {
  const declarations = Object.entries(theme)
    .map(([name, value]) => `  --${name}: ${value};`)
    .join("\n");

  return `@theme inline {\n${declarations}\n}`;
}

export const loadManualInstall = cache(async function loadManualInstall(
  name: string,
): Promise<ManualInstall | null> {
  if (!NAME_PATTERN.test(name)) {
    return null;
  }

  const [uiItems, libItems] = await Promise.all([
    readRegistryItems("registry/sector23/ui/registry.json"),
    readRegistryItems("lib/registry.json"),
  ]);

  const item = uiItems.find((entry) => entry.name === name);

  if (!item) {
    return null;
  }

  const dependencies = item.dependencies ?? [];
  const dependencyCommand =
    dependencies.length > 0 ? `npm install ${dependencies.join(" ")}` : "npm install";

  const files = await Promise.all(
    (item.files ?? []).map(async (file) => {
      const source = await readSourceFile(path.join("registry/sector23/ui", file.path));
      return toFileSource(displayPath(file.target, file.path), source);
    }),
  );

  let utility: RegistryFileSource | null = null;

  if (item.registryDependencies?.includes("@sector23/merge-tv")) {
    const mergeTv = libItems.find((entry) => entry.name === "merge-tv");
    const mergeTvFile = mergeTv?.files?.[0];

    if (mergeTvFile) {
      const source = await readSourceFile(path.join("lib", mergeTvFile.path));
      utility = toFileSource(displayPath(mergeTvFile.target, "lib/merge-tv.ts"), source);
    }
  }

  const theme = item.cssVars?.theme;
  const css =
    theme && Object.keys(theme).length > 0
      ? toFileSource("CSS theme tokens", cssSource(theme), "css")
      : null;

  return {
    dependencyCommand,
    utility,
    files,
    css,
  };
});

export type { ManualInstall, RegistryFileSource };
