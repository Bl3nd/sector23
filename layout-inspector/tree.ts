import type { Point, Rect } from "./geometry";

/**
 * One element a parent lays out. `inert` means the browser will not return it
 * from elementFromPoint, which is how a component hides an icon without
 * removing it from layout.
 */
export type ElementBox<H> = {
  readonly kind: "element";
  readonly handle: H;
  readonly rect: Rect;
  readonly inert: boolean;
  readonly flow: "in-flow" | "out-of-flow";
};

/** One text run. `lines` is what a point hits. `rect` is what a gap measures. */
export type TextBox<H> = {
  readonly kind: "text";
  readonly handle: H;
  readonly rect: Rect;
  readonly lines: readonly Rect[];
};

export type LayoutBox<H> = ElementBox<H> | TextBox<H>;

/**
 * The boxes under one parent for a single frame. `children` of a text handle
 * or an svg is empty, so descent stops there.
 */
export type Scope<H> = {
  children(parent: H): readonly LayoutBox<H>[];
  parent(child: H): H | null;
};

function area(rect: Rect): number {
  return Math.abs(rect.width * rect.height);
}

function containsRect(rect: Rect, point: Point): boolean {
  return (
    point.x >= rect.x &&
    point.x < rect.x + rect.width &&
    point.y >= rect.y &&
    point.y < rect.y + rect.height
  );
}

function containsBox(box: LayoutBox<unknown>, point: Point): boolean {
  if (box.kind === "text") {
    return box.lines.some((line) => containsRect(line, point));
  }
  return containsRect(box.rect, point);
}

function inFlow(box: LayoutBox<unknown>): boolean {
  return box.kind === "text" || box.flow === "in-flow";
}

/**
 * Walks down from the browser hit into boxes elementFromPoint could not
 * return. An in-flow inert element is one of those. A text box is one too,
 * because the scope only lists text when the parent is flex or grid and has
 * another item. Out-of-flow boxes are left alone, so a decorative overlay
 * does not become the target. The smallest containing box wins, and a tie
 * goes to the later box.
 */
export function refine<H>(scope: Scope<H>, start: H, point: Point): H {
  let current = start;
  const seen = new Set<H>();
  while (!seen.has(current)) {
    seen.add(current);
    const kids = scope.children(current);
    const pickable = kids.filter((kid) => {
      if (!inFlow(kid) || !containsBox(kid, point)) {
        return false;
      }
      return kid.kind === "text" || kid.inert;
    });
    const best = pickable.reduce<LayoutBox<H> | null>((winner, kid) => {
      if (!winner) {
        return kid;
      }
      const kidArea = area(kid.rect);
      const winnerArea = area(winner.rect);
      if (kidArea < winnerArea) {
        return kid;
      }
      if (kidArea === winnerArea && kids.indexOf(kid) > kids.indexOf(winner)) {
        return kid;
      }
      return winner;
    }, null);
    if (!best) {
      return current;
    }
    current = best.handle;
  }
  return current;
}

/** In-flow boxes beside `self`. Out-of-flow boxes are not gaps. */
export function siblingRects<H>(scope: Scope<H>, self: H): readonly Rect[] {
  const parent = scope.parent(self);
  if (parent === null) {
    return [];
  }
  return scope
    .children(parent)
    .filter((kid) => inFlow(kid) && kid.handle !== self)
    .map((kid) => kid.rect);
}
