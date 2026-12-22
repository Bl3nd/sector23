import type { Config, Node } from "@markdoc/markdoc";

import { Tag } from "@markdoc/markdoc";

import { PackageManagerCommand } from "@/app/components/package-manager-command";

export const command = {
  render: PackageManagerCommand,
  selfClosing: true,
  attributes: {
    command: {
      type: String,
      required: true,
    },
    npm: {
      type: String,
    },
    pnpm: {
      type: String,
    },
    yarn: {
      type: String,
    },
    bun: {
      type: String,
    },
  },
  transform(node: Node, config: Config) {
    const attributes = node.transformAttributes(config);
    const renderName =
      typeof config.tags?.command?.render === "string"
        ? config.tags.command.render
        : "PackageManagerCommand";

    return new Tag(renderName, attributes);
  },
};
