import type { ComponentType } from "react";

import { readDemoSource } from "../_lib/demo-source";
import { highlightCode } from "../_lib/highlight";
import { DemoToolbar } from "./demo-toolbar";

interface DemoProps {
  component: string;
  name: string;
}

interface ResolvedDemo {
  Component: ComponentType;
  source: string | null;
}

const CODE_CLASS_NAME =
  "twinkleplop w-max min-w-full px-4 py-3.5 font-mono text-xs leading-relaxed text-foreground";

const VALID_SEGMENT = /^[a-z0-9-]+$/;

function toPascalCase(value: string) {
  return value
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

async function resolveDemo(component: string, name: string): Promise<ResolvedDemo | null> {
  if (!VALID_SEGMENT.test(component)) {
    return null;
  }

  try {
    const demos = (await import(`../components/${component}/demos`)) as Record<string, unknown>;
    const exportName = name in demos ? name : toPascalCase(name);
    const candidate = demos[exportName];

    if (typeof candidate === "function") {
      return {
        Component: candidate as ComponentType,
        source: await readDemoSource(component, exportName),
      };
    }

    return null;
  } catch {
    return null;
  }
}

export async function Demo({ component, name }: DemoProps) {
  const demo = await resolveDemo(component, name);
  const DemoComponent = demo?.Component;
  const source = demo?.source;
  const highlightedHtml = source ? highlightCode(source, "tsx", CODE_CLASS_NAME) : null;

  return (
    <div className="my-6 flex flex-col gap-1.5 rounded-xl border border-border bg-card p-2">
      <div className="flex items-center justify-end sm:justify-between">
        <p className="ms-1 hidden font-mono text-xs font-medium tracking-tight sm:block">
          {name}.tsx
        </p>
        {source ? (
          <DemoToolbar code={source} title={`${name}.tsx`}>
            {highlightedHtml ? (
              <div dangerouslySetInnerHTML={{ __html: highlightedHtml }} />
            ) : (
              <pre className={CODE_CLASS_NAME}>
                <code>{source}</code>
              </pre>
            )}
          </DemoToolbar>
        ) : null}
      </div>
      <div className="flex min-h-48 w-full items-center justify-center rounded-lg border border-border bg-background p-6 shadow-xs sm:p-10">
        {DemoComponent ? (
          <DemoComponent />
        ) : (
          <p className="text-sm text-muted-foreground">
            Demo <code className="font-mono">{name}</code> not found
            {component ? (
              <>
                {" "}
                for <code className="font-mono">{component}</code>
              </>
            ) : null}
            .
          </p>
        )}
      </div>
    </div>
  );
}
