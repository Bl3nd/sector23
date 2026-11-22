import type { Config, Node } from "@markdoc/markdoc";

import { Tag, nodes as defaultNodes } from "@markdoc/markdoc";

export const paragraph = {
  ...defaultNodes.paragraph,
  transform(node: Node, config: Config) {
    const attributes = node.transformAttributes(config);
    const children = node.transformChildren(config);
    const className = "text-foreground text-sm leading-relaxed";
    return new Tag("p", { ...attributes, className }, children);
  },
};
