import type { ReactNode } from "react";

import { Info } from "lucide-react";

interface CalloutProps {
  children: ReactNode;
}

export function Callout({ children }: CalloutProps) {
  return (
    <aside
      role="note"
      className="my-4 flex gap-3 rounded-lg border border-border bg-muted/50 px-4 py-3 shadow-xs"
    >
      <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
      <div className="min-w-0 text-sm leading-relaxed text-foreground [&_p]:text-sm [&_p]:leading-relaxed">
        {children}
      </div>
    </aside>
  );
}
