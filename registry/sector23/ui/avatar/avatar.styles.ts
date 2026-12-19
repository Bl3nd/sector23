import { tv } from "tailwind-variants";

const avatar = tv({
  slots: {
    root: "relative inline-flex size-9 items-center justify-center overflow-hidden rounded-full bg-muted align-middle text-sm leading-none font-normal text-foreground select-none",
    image: [
      "absolute inset-0 size-full object-cover transition-opacity duration-150 ease-emphasized",
      "data-ending-style:opacity-0",
      "data-error:invisible",
      "data-loading:invisible",
      "data-starting-style:opacity-0",
    ],
    fallback: "absolute inset-0 flex size-full items-center justify-center",
  },
});

export { avatar };
