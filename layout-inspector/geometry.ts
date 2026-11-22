/** Viewport CSS pixels, unrounded. */
export interface Point {
  readonly x: number;
  readonly y: number;
}

/** Viewport CSS pixels from getBoundingClientRect, unrounded. */
export interface Rect {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

export type Side = "top" | "right" | "bottom" | "left";
export type Sides<T> = Readonly<Record<Side, T>>;
export type Axis = "x" | "y";

/** A label value. Only roundPx creates one, so every label is an integer. */
export type IntPx = number & { readonly __brand: "IntPx" };

export function roundPx(value: number): IntPx {
  if (!Number.isFinite(value)) {
    return 0 as IntPx;
  }
  // Adding zero turns -0 into 0, so a label never reads "-0".
  return (Math.round(value) + 0) as IntPx;
}

/** A line to draw and the integer printed on it. */
export interface Measure {
  readonly from: Point;
  readonly to: Point;
  readonly length: IntPx;
}

export type GapKind = "flex-gap" | "grid-gap" | "margin";
export type GapMeasure = Measure & { readonly kind: GapKind };

/** The layout of the element that places the box and its siblings. */
export type ParentLayout =
  | { readonly kind: "flow" }
  | {
      readonly kind: "flex";
      readonly mainAxis: Axis;
      /** Declared column-gap on x and row-gap on y. */
      readonly gap: Readonly<Record<Axis, number>>;
    }
  | {
      readonly kind: "grid";
      readonly gap: Readonly<Record<Axis, number>>;
    };

/**
 * Plain data read from the page by dom.ts. Geometry never sees an Element.
 * The containing block is already resolved to the right edge box, so geometry
 * holds no CSS positioning rules.
 */
export interface ElementFacts {
  /** Border box. */
  readonly box: Rect;
  readonly border: Sides<number>;
  readonly padding: Sides<number>;
  readonly containingBlock: Rect;
  readonly parentLayout: ParentLayout;
  /** Rendered in-flow siblings. Excludes the element and empty boxes. */
  readonly siblings: readonly Rect[];
}

/**
 * Every map is partial. A side is absent when its rounded length is zero or
 * when no neighbor exists, so the renderer never checks for zero.
 */
export interface ElementReading {
  readonly box: Rect;
  readonly padding: Partial<Sides<Measure>>;
  readonly gaps: Partial<Sides<GapMeasure>>;
  readonly edges: Partial<Sides<Measure>>;
}

/**
 * The relation between a pinned reference and the hovered target. A zero
 * length is kept here, because touching boxes are a real answer.
 */
export type Between =
  | { readonly kind: "apart-x"; readonly x: Measure }
  | { readonly kind: "apart-y"; readonly y: Measure }
  | { readonly kind: "apart-xy"; readonly x: Measure; readonly y: Measure }
  /** Nested or partly overlapping. One measure per side between matching edges. */
  | { readonly kind: "overlap"; readonly insets: Sides<Measure> };

export type View =
  | { readonly kind: "none" }
  | { readonly kind: "element"; readonly reading: ElementReading }
  | {
      readonly kind: "between";
      readonly reference: Rect;
      readonly target: Rect;
      readonly between: Between;
    };

const SIDES = ["top", "right", "bottom", "left"] as const;

/**
 * Layout rounds to fractions of a pixel, so two boxes that touch can overlap by
 * a hair. Without a tolerance the hair hides the true neighbor behind a far one.
 */
const TOUCH_TOLERANCE = 0.5;

const right = (r: Rect) => r.x + r.width;
const bottom = (r: Rect) => r.y + r.height;

function measure(from: Point, to: Point, distance: number): Measure {
  return { from, to, length: roundPx(distance) };
}

/**
 * Padding: one inward measure per side, from the padding edge.
 * Gaps: per side, the nearest sibling whose span overlaps the box on the other
 * axis. The kind is flex-gap or grid-gap only when the rounded distance equals
 * the declared gap on that axis, and for flex only on the main axis.
 * Everything else is margin.
 * Edges: box edge to containingBlock edge on each side.
 */
export function elementView(facts: ElementFacts): View {
  const { box } = facts;
  const cx = box.x + box.width / 2;
  const cy = box.y + box.height / 2;

  const padding: Partial<Record<Side, Measure>> = {};
  const gaps: Partial<Record<Side, GapMeasure>> = {};
  const edges: Partial<Record<Side, Measure>> = {};

  for (const side of SIDES) {
    const inset = facts.padding[side];
    const start = edgePoint(box, side, cx, cy, facts.border[side]);
    const end = edgePoint(box, side, cx, cy, facts.border[side] + inset);
    const paddingMeasure = measure(start, end, inset);
    if (paddingMeasure.length !== 0) {
      padding[side] = paddingMeasure;
    }

    const gap = nearestGap(facts, side, cx, cy);
    if (gap) {
      gaps[side] = gap;
    }

    const boxEdge = edgePoint(box, side, cx, cy, 0);
    const cbEdge = edgePoint(facts.containingBlock, side, cx, cy, 0);
    const toCb = signedOutward(facts.containingBlock, box, side);
    // A box that spills past its containing block has no edge distance.
    const edge = toCb >= 0 ? measure(boxEdge, cbEdge, toCb) : null;
    if (edge && edge.length !== 0) {
      edges[side] = edge;
    }
  }

  return { kind: "element", reading: { box, padding, gaps, edges } };
}

/** Point on the given side of a rect, `inset` pixels inward, at the cross-axis center. */
function edgePoint(rect: Rect, side: Side, cx: number, cy: number, inset: number): Point {
  switch (side) {
    case "top": {
      return { x: cx, y: rect.y + inset };
    }
    case "bottom": {
      return { x: cx, y: bottom(rect) - inset };
    }
    case "left": {
      return { x: rect.x + inset, y: cy };
    }
    case "right": {
      return { x: right(rect) - inset, y: cy };
    }
  }
}

/** How far the inner rect's edge sits inside the outer rect's edge on one side. */
function signedOutward(outer: Rect, inner: Rect, side: Side): number {
  switch (side) {
    case "top": {
      return inner.y - outer.y;
    }
    case "bottom": {
      return bottom(outer) - bottom(inner);
    }
    case "left": {
      return inner.x - outer.x;
    }
    case "right": {
      return right(outer) - right(inner);
    }
  }
}

/** Space between the box's edge on `side` and the facing edge of a sibling beyond it. */
function clearSpace(box: Rect, sibling: Rect, side: Side): number {
  switch (side) {
    case "top": {
      return box.y - bottom(sibling);
    }
    case "bottom": {
      return sibling.y - bottom(box);
    }
    case "left": {
      return box.x - right(sibling);
    }
    case "right": {
      return sibling.x - right(box);
    }
  }
}

function nearestGap(facts: ElementFacts, side: Side, cx: number, cy: number): GapMeasure | null {
  const { box } = facts;
  const horizontal = side === "left" || side === "right";

  let distance = Infinity;
  for (const sibling of facts.siblings) {
    const spansCrossAxis = horizontal
      ? sibling.y < bottom(box) && bottom(sibling) > box.y
      : sibling.x < right(box) && right(sibling) > box.x;
    if (!spansCrossAxis) {
      continue;
    }
    const d = clearSpace(box, sibling, side);
    if (d >= -TOUCH_TOLERANCE && d < distance) {
      distance = d;
    }
  }
  if (distance === Infinity) {
    return null;
  }

  const clear = Math.max(0, distance);
  const length = roundPx(clear);
  if (length === 0) {
    return null;
  }

  const from = edgePoint(box, side, cx, cy, 0);
  const to = edgePoint(box, side, cx, cy, -clear);
  return {
    from,
    to,
    length,
    kind: gapKind(facts.parentLayout, horizontal, length),
  };
}

function gapKind(layout: ParentLayout, horizontal: boolean, length: IntPx): GapKind {
  if (layout.kind === "flow") {
    return "margin";
  }
  const axis: Axis = horizontal ? "x" : "y";
  if (layout.kind === "flex" && layout.mainAxis !== axis) {
    return "margin";
  }
  if (roundPx(layout.gap[axis]) !== length) {
    return "margin";
  }
  return layout.kind === "flex" ? "flex-gap" : "grid-gap";
}

export function betweenView(reference: Rect, target: Rect): View {
  return {
    kind: "between",
    reference,
    target,
    between: relation(reference, target),
  };
}

function relation(reference: Rect, target: Rect): Between {
  const x = axisGap(reference.x, right(reference), target.x, right(target));
  const y = axisGap(reference.y, bottom(reference), target.y, bottom(target));

  const rcx = reference.x + reference.width / 2;
  const rcy = reference.y + reference.height / 2;

  if (x && y) {
    return {
      kind: "apart-xy",
      x: measure({ x: x.from, y: rcy }, { x: x.to, y: rcy }, x.distance),
      y: measure({ x: rcx, y: y.from }, { x: rcx, y: y.to }, y.distance),
    };
  }
  if (x) {
    const at = overlapMid(reference.y, bottom(reference), target.y, bottom(target));
    return {
      kind: "apart-x",
      x: measure({ x: x.from, y: at }, { x: x.to, y: at }, x.distance),
    };
  }
  if (y) {
    const at = overlapMid(reference.x, right(reference), target.x, right(target));
    return {
      kind: "apart-y",
      y: measure({ x: at, y: y.from }, { x: at, y: y.to }, y.distance),
    };
  }

  const midX = overlapMid(reference.x, right(reference), target.x, right(target));
  const midY = overlapMid(reference.y, bottom(reference), target.y, bottom(target));
  return {
    kind: "overlap",
    insets: {
      top: measure(
        { x: midX, y: reference.y },
        { x: midX, y: target.y },
        Math.abs(target.y - reference.y),
      ),
      right: measure(
        { x: right(reference), y: midY },
        { x: right(target), y: midY },
        Math.abs(right(target) - right(reference)),
      ),
      bottom: measure(
        { x: midX, y: bottom(reference) },
        { x: midX, y: bottom(target) },
        Math.abs(bottom(target) - bottom(reference)),
      ),
      left: measure(
        { x: reference.x, y: midY },
        { x: target.x, y: midY },
        Math.abs(target.x - reference.x),
      ),
    },
  };
}

/** The clear span between two intervals on one axis, or null when they overlap. */
function axisGap(
  refStart: number,
  refEnd: number,
  targetStart: number,
  targetEnd: number,
): { from: number; to: number; distance: number } | null {
  if (targetStart >= refEnd) {
    return { from: refEnd, to: targetStart, distance: targetStart - refEnd };
  }
  if (refStart >= targetEnd) {
    return { from: refStart, to: targetEnd, distance: refStart - targetEnd };
  }
  return null;
}

/** Midpoint of the shared span of two overlapping intervals. */
function overlapMid(aStart: number, aEnd: number, bStart: number, bEnd: number): number {
  return (Math.max(aStart, bStart) + Math.min(aEnd, bEnd)) / 2;
}
