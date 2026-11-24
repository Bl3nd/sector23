import type { ReactNode } from "react";

import type { TocItem } from "./table-of-contents";

import { TableOfContents } from "./table-of-contents";

interface DocumentProps {
  children: ReactNode;
  toc?: TocItem[];
}

export function Document({ children, toc = [] }: DocumentProps) {
  return (
    <div className="flex min-w-0 flex-1 gap-8">
      <main className="min-w-0 flex-1">
        <article>{children}</article>
      </main>
      <TableOfContents items={toc} />
    </div>
  );
}
