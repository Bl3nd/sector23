import { tv } from "tailwind-variants";

const collapsible = tv({
  slots: {
    root: "",
    trigger: "",
    panel: [
      "h-(--collapsible-panel-height) overflow-hidden transition-[height,opacity] duration-150 ease-emphasized",
      "data-ending-style:h-0 data-ending-style:opacity-0",
      "data-starting-style:h-0 data-starting-style:opacity-0",
      "motion-reduce:transition-none",
    ],
    panelContent: "",
  },
});

export { collapsible };
