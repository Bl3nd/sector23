import { mergeProps, useRender } from "@base-ui/react";

import { label } from "./label.styles";

function Label({ className, render, ...props }: useRender.ComponentProps<"label">) {
  const defaultProps = {
    className: label({ className }),
    "data-slot": "label",
  };

  const element = useRender({
    defaultTagName: "label",
    render,
    props: mergeProps<"label">(defaultProps, props),
  });

  return element;
}

export { Label };
