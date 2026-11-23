import type { ClassNameValue } from "tailwind-variants";

import { twMerge } from "tailwind-variants";

type VariantClassName = ClassNameValue;
type ClassNameType<State> = ((state: State) => string | undefined) | undefined;

function mergeClassName<State>(
  part: VariantClassName,
  className: string | ClassNameType<State>,
): string | ((state: State) => string) {
  if (typeof className === "function") {
    return (state: State) => twMerge(part, className(state));
  }

  return twMerge(part, className);
}

export { mergeClassName };
