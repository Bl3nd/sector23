import type { Node, Config } from "@markdoc/markdoc";
import type { ReactNode } from "react";

import { nodes as defaultNodes, Tag } from "@markdoc/markdoc";
import { ExternalLink } from "lucide-react";

export const link = {
  ...defaultNodes.link,
  render: MarkdocLink,
  transform(node: Node, config: Config) {
    const attributes = node.transformAttributes(config);
    const href = attributes.href;
    const children = node.transformChildren(config);
    return new Tag(this.render.toString(), { href }, children);
  },
};

function MarkdocLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 rounded-sm border border-transparent text-sm font-medium text-primary outline-none hover:underline focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
    >
      {children} <ExternalLink className="size-3" />
    </a>
  );
}
