import { describe, expect, test } from "bun:test";

import type { Between, ElementFacts, ElementReading, Rect, View } from "./geometry";

import { betweenView, elementView, roundPx } from "./geometry";

const rect = (x: number, y: number, width: number, height: number): Rect => ({
  x,
  y,
  width,
  height,
});

const zeroSides = { top: 0, right: 0, bottom: 0, left: 0 };

function facts(overrides: Partial<ElementFacts>): ElementFacts {
  return {
    box: rect(100, 100, 100, 50),
    border: zeroSides,
    padding: zeroSides,
    containingBlock: rect(0, 0, 400, 300),
    parentLayout: { kind: "flow" },
    siblings: [],
    ...overrides,
  };
}

function lengthOf(measure: { length: number } | undefined): number | undefined {
  return measure?.length;
}

function reading(view: View): ElementReading {
  if (view.kind !== "element") {
    throw new Error(`expected an element view, got ${view.kind}`);
  }
  return view.reading;
}

function between(view: View): Between {
  if (view.kind !== "between") {
    throw new Error(`expected a between view, got ${view.kind}`);
  }
  return view.between;
}

describe("roundPx", () => {
  test("rounds to an integer and never prints negative zero", () => {
    expect(Number(roundPx(7.4))).toBe(7);
    expect(Number(roundPx(7.5))).toBe(8);
    expect(Object.is(roundPx(-0.2), 0)).toBe(true);
    expect(Number(roundPx(Number.NaN))).toBe(0);
  });
});

describe("elementView padding", () => {
  test("measures inward from the padding edge, past the border", () => {
    const view = reading(
      elementView(
        facts({
          border: { top: 1, right: 1, bottom: 1, left: 1 },
          padding: { top: 8, right: 16, bottom: 8, left: 16 },
        }),
      ),
    );
    expect(lengthOf(view.padding.left)).toBe(16);
    expect(view.padding.left?.from.x).toBe(101);
    expect(view.padding.left?.to.x).toBe(117);
    expect(lengthOf(view.padding.top)).toBe(8);
    expect(view.padding.right?.from.x).toBe(199);
    expect(view.padding.right?.to.x).toBe(183);
  });

  test("omits a side whose rounded padding is zero", () => {
    const view = reading(elementView(facts({ padding: { ...zeroSides, left: 0.4, top: 12 } })));
    expect(Object.keys(view.padding)).toEqual(["top"]);
  });
});

describe("elementView edges", () => {
  test("runs from the box edge to each containing block edge", () => {
    const view = reading(elementView(facts({})));
    expect(lengthOf(view.edges.left)).toBe(100);
    expect(lengthOf(view.edges.top)).toBe(100);
    expect(lengthOf(view.edges.right)).toBe(200);
    expect(lengthOf(view.edges.bottom)).toBe(150);
    expect(view.edges.left?.from.x).toBe(100);
    expect(view.edges.left?.to.x).toBe(0);
  });

  test("omits a side where the box touches the containing block", () => {
    const view = reading(elementView(facts({ box: rect(0, 100, 100, 50) })));
    expect(view.edges.left).toBeUndefined();
    expect(lengthOf(view.edges.top)).toBe(100);
  });

  test("omits a side where the box spills past the containing block", () => {
    const view = reading(elementView(facts({ box: rect(-20, 100, 100, 50) })));
    expect(view.edges.left).toBeUndefined();
  });
});

describe("elementView gaps", () => {
  const box = rect(100, 100, 100, 50);

  test("a flex gap on the main axis is labelled flex-gap", () => {
    const view = reading(
      elementView(
        facts({
          box,
          parentLayout: { kind: "flex", mainAxis: "x", gap: { x: 12, y: 0 } },
          siblings: [rect(0, 100, 88, 50), rect(212, 100, 50, 50)],
        }),
      ),
    );
    expect(view.gaps.left).toMatchObject({ length: 12, kind: "flex-gap" });
    expect(view.gaps.right).toMatchObject({ length: 12, kind: "flex-gap" });
  });

  test("a flex distance across the main axis is margin even when it equals the gap", () => {
    const view = reading(
      elementView(
        facts({
          box,
          parentLayout: { kind: "flex", mainAxis: "x", gap: { x: 12, y: 12 } },
          siblings: [rect(100, 38, 100, 50)],
        }),
      ),
    );
    expect(view.gaps.top).toMatchObject({ length: 12, kind: "margin" });
  });

  test("a distance that differs from the declared gap is margin", () => {
    const view = reading(
      elementView(
        facts({
          box,
          parentLayout: { kind: "flex", mainAxis: "x", gap: { x: 12, y: 0 } },
          siblings: [rect(0, 100, 80, 50)],
        }),
      ),
    );
    expect(view.gaps.left).toMatchObject({ length: 20, kind: "margin" });
  });

  test("a grid gap applies on both axes", () => {
    const view = reading(
      elementView(
        facts({
          box,
          parentLayout: { kind: "grid", gap: { x: 8, y: 16 } },
          siblings: [rect(100, 34, 100, 50), rect(8, 100, 84, 50)],
        }),
      ),
    );
    expect(view.gaps.top).toMatchObject({ length: 16, kind: "grid-gap" });
    expect(view.gaps.left).toMatchObject({ length: 8, kind: "grid-gap" });
  });

  test("a flow parent never reports a gap kind other than margin", () => {
    const view = reading(elementView(facts({ box, siblings: [rect(0, 100, 88, 50)] })));
    expect(view.gaps.left).toMatchObject({ length: 12, kind: "margin" });
  });

  test("picks the nearest sibling on a side", () => {
    const view = reading(
      elementView(
        facts({
          box,
          siblings: [rect(0, 100, 40, 50), rect(50, 100, 40, 50)],
        }),
      ),
    );
    expect(lengthOf(view.gaps.left)).toBe(10);
  });

  test("ignores a sibling that does not share the cross axis", () => {
    const view = reading(elementView(facts({ box, siblings: [rect(0, 0, 90, 50)] })));
    expect(view.gaps.left).toBeUndefined();
  });

  test("omits a side with no neighbor and a side with zero distance", () => {
    const view = reading(elementView(facts({ box, siblings: [rect(0, 100, 100, 50)] })));
    expect(view.gaps).toEqual({});
  });

  test("a sub-pixel overlap still finds the touching neighbor", () => {
    const view = reading(
      elementView(
        facts({
          box,
          siblings: [rect(0, 100, 100.2, 50), rect(0, 100, 40, 50)],
        }),
      ),
    );
    expect(view.gaps.left).toBeUndefined();
  });
});

describe("betweenView", () => {
  const reference = rect(100, 100, 100, 50);

  test("a target to the right with shared rows is apart-x", () => {
    const result = between(betweenView(reference, rect(230, 120, 40, 100)));
    expect(result.kind).toBe("apart-x");
    if (result.kind === "apart-x") {
      expect(lengthOf(result.x)).toBe(30);
      expect(result.x.from).toEqual({ x: 200, y: 135 });
      expect(result.x.to).toEqual({ x: 230, y: 135 });
    }
  });

  test("a target above with shared columns is apart-y", () => {
    const result = between(betweenView(reference, rect(120, 40, 50, 40)));
    expect(result.kind).toBe("apart-y");
    if (result.kind === "apart-y") {
      expect(lengthOf(result.y)).toBe(20);
    }
  });

  test("a target diagonal to the reference is apart-xy", () => {
    const result = between(betweenView(reference, rect(210, 170, 40, 40)));
    expect(result.kind).toBe("apart-xy");
    if (result.kind === "apart-xy") {
      expect(lengthOf(result.x)).toBe(10);
      expect(lengthOf(result.y)).toBe(20);
    }
  });

  test("touching boxes keep a zero-length measure", () => {
    const result = between(betweenView(reference, rect(200, 100, 40, 50)));
    expect(result.kind).toBe("apart-x");
    if (result.kind === "apart-x") {
      expect(lengthOf(result.x)).toBe(0);
    }
  });

  test("a nested target reports the inset on every side", () => {
    const result = between(betweenView(reference, rect(110, 105, 60, 20)));
    expect(result.kind).toBe("overlap");
    if (result.kind === "overlap") {
      expect(lengthOf(result.insets.top)).toBe(5);
      expect(lengthOf(result.insets.left)).toBe(10);
      expect(lengthOf(result.insets.right)).toBe(30);
      expect(lengthOf(result.insets.bottom)).toBe(25);
    }
  });

  test("a partly overlapping target is overlap", () => {
    const result = between(betweenView(reference, rect(150, 120, 100, 100)));
    expect(result.kind).toBe("overlap");
  });

  test("carries both outlines for drawing", () => {
    const target = rect(230, 120, 40, 100);
    const view = betweenView(reference, target);
    expect(view).toMatchObject({ kind: "between", reference, target });
  });

  test("measures the same distance in either direction", () => {
    const target = rect(230, 120, 40, 100);
    const forward = between(betweenView(reference, target));
    const backward = between(betweenView(target, reference));
    if (forward.kind === "apart-x" && backward.kind === "apart-x") {
      expect(lengthOf(backward.x)).toBe(forward.x.length);
    } else {
      throw new Error("expected apart-x both ways");
    }
  });
});
