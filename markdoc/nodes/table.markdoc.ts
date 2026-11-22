import type { Config, Node } from "@markdoc/markdoc";

import { Tag, nodes as defaultNodes } from "@markdoc/markdoc";

const ALIGN_CLASSES: Record<string, string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

function getAlignClass(align: unknown) {
  if (typeof align === "string" && align in ALIGN_CLASSES) {
    return ALIGN_CLASSES[align];
  }
  return "text-left";
}

export const table = {
  ...defaultNodes.table,
  transform(node: Node, config: Config) {
    const attributes = node.transformAttributes(config);
    const children = node.transformChildren(config);

    return new Tag(
      "div",
      {
        className: "my-4 w-full overflow-hidden rounded-lg border border-border bg-card shadow-xs",
      },
      [
        new Tag(
          "div",
          {
            className: "w-full overflow-x-auto",
          },
          [
            new Tag(
              "table",
              {
                ...attributes,
                className: "w-full border-collapse text-left text-sm",
              },
              children,
            ),
          ],
        ),
      ],
    );
  },
};

export const thead = {
  ...defaultNodes.thead,
  transform(node: Node, config: Config) {
    const attributes = node.transformAttributes(config);
    const children = node.transformChildren(config);

    return new Tag(
      "thead",
      {
        ...attributes,
        className: "border-b border-border bg-muted/50",
      },
      children,
    );
  },
};

export const tbody = {
  ...defaultNodes.tbody,
  transform(node: Node, config: Config) {
    const attributes = node.transformAttributes(config);
    const children = node.transformChildren(config);

    return new Tag(
      "tbody",
      {
        ...attributes,
        className: "divide-y divide-border [&>tr]:transition-colors [&>tr:hover]:bg-muted/30",
      },
      children,
    );
  },
};

export const tr = {
  ...defaultNodes.tr,
  transform(node: Node, config: Config) {
    const attributes = node.transformAttributes(config);
    const children = node.transformChildren(config);

    return new Tag("tr", attributes, children);
  },
};

export const th = {
  ...defaultNodes.th,
  transform(node: Node, config: Config) {
    const { align, ...attributes } = node.transformAttributes(config);
    const children = node.transformChildren(config);
    const alignClass = getAlignClass(align);

    return new Tag(
      "th",
      {
        ...attributes,
        className: `px-4 py-2.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase whitespace-nowrap ${alignClass}`,
      },
      children,
    );
  },
};

export const td = {
  ...defaultNodes.td,
  transform(node: Node, config: Config) {
    const { align, ...attributes } = node.transformAttributes(config);
    const children = node.transformChildren(config);
    const alignClass = getAlignClass(align);

    return new Tag(
      "td",
      {
        ...attributes,
        className: `px-4 py-3 align-top text-sm leading-7 text-foreground ${alignClass}`,
      },
      children,
    );
  },
};
