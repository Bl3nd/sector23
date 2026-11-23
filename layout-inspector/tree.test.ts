import { expect, test } from "bun:test";

import type { Rect } from "./geometry";
import type { LayoutBox, Scope } from "./tree";

import { refine, siblingRects } from "./tree";

function rect(x: number, y: number, width: number, height: number): Rect {
  return { x, y, width, height };
}

function scopeOf(table: Record<string, readonly LayoutBox<string>[]>): Scope<string> {
  return {
    children(parent) {
      return table[parent] ?? [];
    },
    parent(child) {
      for (const [parent, kids] of Object.entries(table)) {
        if (kids.some((kid) => kid.handle === child)) {
          return parent;
        }
      }
      return null;
    },
  };
}

const button = scopeOf({
  button: [
    {
      kind: "element",
      handle: "svg",
      rect: rect(8, 12, 16, 16),
      inert: true,
      flow: "in-flow",
    },
    {
      kind: "text",
      handle: "words",
      rect: rect(32, 10, 60, 20),
      lines: [rect(32, 10, 60, 20)],
    },
  ],
});

test("refine picks the icon, the words, and the padding", () => {
  expect(refine(button, "button", { x: 12, y: 20 })).toBe("svg");
  expect(refine(button, "button", { x: 40, y: 20 })).toBe("words");
  expect(refine(button, "button", { x: 2, y: 2 })).toBe("button");
  expect(siblingRects(button, "svg")).toEqual([rect(32, 10, 60, 20)]);
});

test("refine selects a text box the scope listed", () => {
  const label = scopeOf({
    button: [
      {
        kind: "text",
        handle: "words",
        rect: rect(8, 8, 40, 16),
        lines: [rect(8, 8, 40, 16)],
      },
      {
        kind: "element",
        handle: "icon",
        rect: rect(56, 8, 16, 16),
        inert: true,
        flow: "in-flow",
      },
    ],
  });
  expect(refine(label, "button", { x: 12, y: 12 })).toBe("words");
});

test("refine does not enter an out-of-flow overlay or a hittable child", () => {
  const card = scopeOf({
    card: [
      {
        kind: "element",
        handle: "overlay",
        rect: rect(0, 0, 200, 200),
        inert: true,
        flow: "out-of-flow",
      },
      {
        kind: "element",
        handle: "title",
        rect: rect(10, 10, 40, 16),
        inert: false,
        flow: "in-flow",
      },
    ],
  });
  expect(refine(card, "card", { x: 20, y: 18 })).toBe("card");
});

test("refine prefers the smaller box, then the later one", () => {
  const row = scopeOf({
    row: [
      {
        kind: "element",
        handle: "wide",
        rect: rect(0, 0, 40, 40),
        inert: true,
        flow: "in-flow",
      },
      {
        kind: "element",
        handle: "tight",
        rect: rect(10, 10, 10, 10),
        inert: true,
        flow: "in-flow",
      },
    ],
  });
  expect(refine(row, "row", { x: 12, y: 12 })).toBe("tight");

  const tied = scopeOf({
    row: [
      {
        kind: "element",
        handle: "first",
        rect: rect(0, 0, 20, 20),
        inert: true,
        flow: "in-flow",
      },
      {
        kind: "element",
        handle: "second",
        rect: rect(0, 0, 20, 20),
        inert: true,
        flow: "in-flow",
      },
    ],
  });
  expect(refine(tied, "row", { x: 4, y: 4 })).toBe("second");
});

test("a wrapped line is hit on its lines, not the blank corner of the union", () => {
  const wrapped = scopeOf({
    row: [
      {
        kind: "element",
        handle: "icon",
        rect: rect(0, 0, 16, 16),
        inert: true,
        flow: "in-flow",
      },
      {
        kind: "text",
        handle: "words",
        rect: rect(24, 0, 40, 40),
        lines: [rect(24, 0, 40, 16), rect(24, 24, 20, 16)],
      },
    ],
  });
  expect(refine(wrapped, "row", { x: 50, y: 8 })).toBe("words");
  expect(refine(wrapped, "row", { x: 50, y: 18 })).toBe("row");
});
