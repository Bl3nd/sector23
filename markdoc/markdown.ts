import type { MarkdownRenderHandler } from "@markdoc/markdoc";

import { Ast } from "@markdoc/markdoc";

const handlers: Record<string, MarkdownRenderHandler> = {
  Callout: (tag, context) => new Ast.Node("blockquote", {}, context.renderChildren(tag.children)),
  Install: (tag) => {
    const name = typeof tag.attributes.name === "string" ? tag.attributes.name : "component";

    return [
      new Ast.Node("fence", {
        language: "bash",
        content: `npx shadcn@latest add @sector23/${name}\n`,
      }),
      new Ast.Node("paragraph", {}, [
        new Ast.Node("text", {
          content:
            "Manual installation steps, including dependencies and source files, are available on the docs page.",
        }),
      ]),
    ];
  },
};

export default handlers;
