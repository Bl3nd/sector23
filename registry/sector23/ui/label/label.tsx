import { mergeProps, useRender } from "@base-ui/react";

import { label } from "./label.styles";

type LabelProps = useRender.ComponentProps<"label">;

function Label({ className, render, ...props }: LabelProps) {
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
