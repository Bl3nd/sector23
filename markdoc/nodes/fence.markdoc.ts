import type { Config, Node } from "@markdoc/markdoc";

import { Tag, nodes as defaultNodes } from "@markdoc/markdoc";

import { CodeBlock } from "@/app/docs/_components/code-block";

export const fence = {
  ...defaultNodes.fence,
  render: CodeBlock,
  attributes: {
    ...defaultNodes.fence.attributes,
    title: {
      type: String,
    },
  },
  transform(node: Node, config: Config) {
    const attributes = node.transformAttributes(config);
    const renderName =
      typeof config.nodes?.fence?.render === "string" ? config.nodes.fence.render : "Fence";

    return new Tag(renderName, {
      code: typeof node.attributes.content === "string" ? node.attributes.content : "",
      language: typeof node.attributes.language === "string" ? node.attributes.language : undefined,
      title: typeof attributes.title === "string" ? attributes.title : undefined,
    });
  },
};
