import type { ReactNode } from "react";

import { Children } from "react";

import type { TocItem } from "./table-of-contents";

import { getDocsNavigation } from "../_lib/navigation";
import { DocsPager } from "./docs-pager";
import { TableOfContents } from "./table-of-contents";

interface DocumentProps {
  children: ReactNode;
  toc?: TocItem[];
  headerEnd?: number;
}

export async function Document({ children, toc = [], headerEnd = 0 }: DocumentProps) {
  const groups = await getDocsNavigation();
  const links = groups.flatMap((group) => group.links);
  const childArray = Children.toArray(children);
  const headerChildren = childArray.slice(0, headerEnd);
  const bodyChildren = childArray.slice(headerEnd);

  return (
    <div className="flex min-w-0 flex-1 gap-8">
      <main className="min-w-0 flex-1">
        <article>
          {headerChildren}
          <DocsPager links={links} />
          {bodyChildren}
        </article>
      </main>
      <TableOfContents items={toc} />
    </div>
  );
}
