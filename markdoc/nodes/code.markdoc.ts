import type { Config, Node } from "@markdoc/markdoc";

import { Tag, nodes as defaultNodes } from "@markdoc/markdoc";

export const code = {
  ...defaultNodes.code,
  transform(node: Node, config: Config) {
    const attributes = node.transformAttributes(config);

    return new Tag(
      "code",
      {
        ...attributes,
        className:
          "rounded-sm border border-border/60 bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground whitespace-nowrap",
      },
      [node.attributes.content],
    );
  },
};
