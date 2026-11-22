import type { Config, Node } from "@markdoc/markdoc";

import { Tag } from "@markdoc/markdoc";

import { Demo } from "@/app/docs/_components/demo";

function slugify(value: unknown): string {
  if (typeof value !== "string") {
    return "";
  }

  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const demo = {
  render: Demo,
  selfClosing: true,
  attributes: {
    name: {
      type: String,
      required: true,
    },
    component: {
      type: String,
    },
  },
  transform(node: Node, config: Config) {
    const attributes = node.transformAttributes(config);
    const frontmatter = config.variables?.markdoc?.frontmatter as
      | { slug?: unknown; title?: unknown }
      | undefined;

    const component =
      typeof attributes.component === "string" && attributes.component.length > 0
        ? attributes.component
        : slugify(frontmatter?.slug ?? frontmatter?.title);

    const renderName =
      typeof config.tags?.demo?.render === "string" ? config.tags.demo.render : "Demo";

    return new Tag(renderName, {
      ...attributes,
      component,
    });
  },
};
