import { Install } from "@/app/docs/_components/install";

export const install = {
  render: Install,
  selfClosing: true,
  attributes: {
    name: {
      type: String,
      required: true,
    },
  },
};
