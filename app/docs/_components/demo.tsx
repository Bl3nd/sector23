import type { ComponentType } from "react";

interface DemoProps {
  component: string;
  name: string;
}

const VALID_SEGMENT = /^[a-z0-9-]+$/;

function toPascalCase(value: string) {
  return value
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

async function resolveDemo(component: string, name: string): Promise<ComponentType | null> {
  if (!VALID_SEGMENT.test(component)) {
    return null;
  }

  try {
    const demos = (await import(`../components/${component}/demos`)) as Record<string, unknown>;
    const candidate = demos[name] ?? demos[toPascalCase(name)];

    if (typeof candidate === "function") {
      return candidate as ComponentType;
    }

    return null;
  } catch {
    return null;
  }
}

export async function Demo({ component, name }: DemoProps) {
  const DemoComponent = await resolveDemo(component, name);

  return (
    <div className="my-6 flex min-h-48 w-full items-center justify-center rounded-lg border border-border bg-card p-6 shadow-xs sm:p-10">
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
  );
}
