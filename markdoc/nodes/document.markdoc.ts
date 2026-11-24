import type { Config, Node, RenderableTreeNode } from "@markdoc/markdoc";

import { Tag, nodes as defaultNodes } from "@markdoc/markdoc";

import type { TocItem } from "@/app/docs/_components/table-of-contents";

import { Document } from "@/app/docs/_components/document";

function extractText(nodes: RenderableTreeNode[]): string {
  let text = "";

  for (const node of nodes) {
    if (typeof node === "string" || typeof node === "number") {
      text += String(node);
    } else if (Array.isArray(node)) {
      text += extractText(node);
    } else if (Tag.isTag(node)) {
      text += extractText(node.children);
    }
  }

  return text;
}

function collectHeadings(nodes: RenderableTreeNode[]): TocItem[] {
  const items: TocItem[] = [];

  for (const node of nodes) {
    if (Array.isArray(node)) {
      items.push(...collectHeadings(node));
    } else if (Tag.isTag(node)) {
      if (node.name === "h2" || node.name === "h3" || node.name === "h4") {
        const id = typeof node.attributes.id === "string" ? node.attributes.id : "";
        const title = extractText(node.children).trim();
        const level = Number(node.name.slice(1)) as 2 | 3 | 4;

        if (id && title) {
          items.push({ id, title, level });
        }
      }

      if (node.children.length > 0) {
        items.push(...collectHeadings(node.children));
      }
    }
  }

  return items;
}

export const document = {
  ...defaultNodes.document,
  render: Document,
  transform(node: Node, config: Config) {
    const attributes = node.transformAttributes(config);
    const children = node.transformChildren(config);
    const toc = collectHeadings(children);
    const renderName =
      typeof config.nodes?.document?.render === "string"
        ? config.nodes.document.render
        : "Document";

    return new Tag(renderName, { ...attributes, toc }, children);
  },
};
