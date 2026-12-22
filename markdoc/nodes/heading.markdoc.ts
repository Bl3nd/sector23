import type { Config, RenderableTreeNode, Node } from "@markdoc/markdoc";

import { Tag, nodes as defaultNodes } from "@markdoc/markdoc";

function generateID(children: RenderableTreeNode[], attributes: Record<string, any>) {
  if (attributes.id && typeof attributes.id === "string") {
    return attributes.id;
  }

  return children
    .filter((child) => typeof child === "string")
    .join(" ")
    .replace(/[?]/g, "")
    .replace(/\s+/g, "-")
    .toLowerCase();
}

export const heading = {
  ...defaultNodes.heading,
  children: ["inline"],
  attributes: {
    id: { type: String },
    level: { type: Number, required: true, default: 1 },
  },
  transform(node: Node, config: Config) {
    const attributes = node.transformAttributes(config);
    const children = node.transformChildren(config);
    const level = node.attributes["level"];
    const id = level >= 2 ? generateID(children, attributes) : attributes.id;
    let className = "scroll-mt-[calc(var(--header-height)+1.5rem)] text-foreground font-serif ";

    switch (level) {
      case 1:
        className += "text-4xl font-bold";
        break;
      case 2:
        className += "text-2xl font-semibold mt-6 mb-1";
        break;
      case 3:
        className += "text-xl font-semibold mt-3 mb-1";
        break;
      case 4:
        className += "text-base font-medium mt-2 mb-1";
    }

    return new Tag(`h${node.attributes["level"]}`, { ...attributes, className, id }, children);
  },
};
