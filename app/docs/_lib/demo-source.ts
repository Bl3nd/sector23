import { readFile } from "node:fs/promises";
import path from "node:path";

const EXPORT_PATTERN = /export\s*\{\s*(\w+)\s*\}\s*from\s*"\.\/([a-z0-9-]+)"/g;

/**
 * Reads the source of a demo from its exported name. The file is looked up through the
 * component's `demos/index.ts`, since names like `OTPFieldDefault` don't map to a file name.
 */
export async function readDemoSource(
  component: string,
  exportName: string,
): Promise<string | null> {
  const demosDirectory = path.join(process.cwd(), "app/docs/components", component, "demos");

  try {
    const index = await readFile(path.join(demosDirectory, "index.ts"), "utf8");
    const match = [...index.matchAll(EXPORT_PATTERN)].find(([, name]) => name === exportName);

    if (!match) {
      return null;
    }

    const source = await readFile(path.join(demosDirectory, `${match[2]}.tsx`), "utf8");
    return source.trimEnd();
  } catch {
    return null;
  }
}
