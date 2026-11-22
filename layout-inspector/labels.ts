import type { Point } from "./geometry";
import type { Rect } from "./geometry";

/** A number the overlay prints. `from` is the end of the measure on the component. */
export type LabelMark = {
  readonly text: string;
  readonly role: "padding" | "gap" | "margin" | "edge" | "between";
  readonly from: Point;
  readonly to: Point;
};

/** Center of the pill, in viewport pixels. Width and height match the drawn pill. */
export type PlacedLabel = {
  readonly text: string;
  readonly role: LabelMark["role"];
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
};

const PILL_HEIGHT = 16;

/** Pixels of the stroke left visible between the line and the pill. */
const CLEARANCE = 2;

function pillWidth(text: string): number {
  return text.length * 7 + 10;
}

type Draft = PlacedLabel & {
  readonly len: number;
  readonly px: number;
  readonly py: number;
  readonly mx: number;
  readonly my: number;
  readonly side: number;
  readonly gap: number;
};

/**
 * The number sits at the middle of its line. A horizontal pill sits just
 * above the stroke, and a vertical pill sits just to the right, so the
 * colored line stays visible.
 */
function onSegment(mark: LabelMark): Draft {
  const dx = mark.to.x - mark.from.x;
  const dy = mark.to.y - mark.from.y;
  const len = Math.hypot(dx, dy) || 1;
  const px = -dy / len;
  const py = dx / len;
  const width = pillWidth(mark.text);
  const horizontal = Math.abs(dx) >= Math.abs(dy);
  const side = horizontal ? -Math.sign(py) || -1 : Math.sign(px) || 1;
  const gap = (horizontal ? PILL_HEIGHT : width) / 2 + CLEARANCE;
  const mx = mark.from.x + dx / 2;
  const my = mark.from.y + dy / 2;
  return {
    text: mark.text,
    role: mark.role,
    x: mx + px * side * gap,
    y: my + py * side * gap,
    width,
    height: PILL_HEIGHT,
    len,
    px,
    py,
    mx,
    my,
    side,
    gap,
  };
}

function onSide(label: Draft, side: number): Draft {
  return {
    ...label,
    side,
    x: label.mx + label.px * side * label.gap,
    y: label.my + label.py * side * label.gap,
  };
}

function overlaps(a: PlacedLabel, b: PlacedLabel): boolean {
  return (
    Math.abs(a.x - b.x) * 2 < a.width + b.width && Math.abs(a.y - b.y) * 2 < a.height + b.height
  );
}

/**
 * Slides `label` off `block` along the line's perpendicular, away from the
 * component, by just enough to clear it. The number stays next to its line.
 */
function nudge(label: Draft, block: PlacedLabel, anchor: Rect): Draft {
  const overlapX = (label.width + block.width) / 2 - Math.abs(label.x - block.x);
  const overlapY = (label.height + block.height) / 2 - Math.abs(label.y - block.y);
  const amount = Math.min(overlapX, overlapY) + 2;
  const centerX = anchor.x + anchor.width / 2;
  const centerY = anchor.y + anchor.height / 2;
  const outward = (label.x - centerX) * label.px + (label.y - centerY) * label.py >= 0 ? 1 : -1;
  return {
    ...label,
    x: label.x + label.px * outward * amount,
    y: label.y + label.py * outward * amount,
  };
}

function hitsAnother(candidate: Draft, placed: readonly Draft[], self: number): boolean {
  return placed.some(
    (other, index) => index !== self && other !== undefined && overlaps(candidate, other),
  );
}

function separate(labels: readonly Draft[], anchor: Rect): Draft[] {
  let placed = [...labels];
  for (let pass = 0; pass < 8; pass += 1) {
    let moved = false;
    for (let i = 0; i < placed.length; i += 1) {
      const current = placed[i];
      if (!current) {
        continue;
      }
      let next = current;
      for (let j = 0; j < placed.length; j += 1) {
        const other = placed[j];
        if (j === i || !other || current.len < other.len || !overlaps(next, other)) {
          continue;
        }
        const flipped = onSide(next, -next.side);
        next = hitsAnother(flipped, placed, i) ? nudge(next, other, anchor) : flipped;
        moved = true;
      }
      if (next !== current) {
        placed = placed.map((label, index) => (index === i ? next : label));
      }
    }
    if (!moved) {
      break;
    }
  }
  return placed;
}

/**
 * Puts each number at the middle of the colored line it measures, just off
 * the stroke. A number that would cover another moves to the other side of
 * its line. It moves further off only when both sides are taken.
 */
export function placeLabels(marks: readonly LabelMark[], anchor: Rect): PlacedLabel[] {
  return separate(marks.map(onSegment), anchor).map((draft) => ({
    text: draft.text,
    role: draft.role,
    x: draft.x,
    y: draft.y,
    width: draft.width,
    height: draft.height,
  }));
}
