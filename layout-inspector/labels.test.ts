import { expect, test } from "bun:test";

import type { Point } from "./geometry";
import type { LabelMark, PlacedLabel } from "./labels";

import { placeLabels } from "./labels";

const button = { x: 200, y: 180, width: 96, height: 36 };

function overlaps(a: PlacedLabel, b: PlacedLabel): boolean {
  return (
    Math.abs(a.x - b.x) * 2 < a.width + b.width && Math.abs(a.y - b.y) * 2 < a.height + b.height
  );
}

/** Pixels between the pill and the stroke. Positive means the pill clears the line. */
function clearance(label: PlacedLabel, from: Point, to: Point): number {
  const horizontal = Math.abs(to.x - from.x) >= Math.abs(to.y - from.y);
  if (horizontal) {
    const line = (from.y + to.y) / 2;
    const top = label.y - label.height / 2;
    const bottom = label.y + label.height / 2;
    if (bottom <= line) {
      return line - bottom;
    }
    if (top >= line) {
      return top - line;
    }
    return -Math.min(line - top, bottom - line);
  }
  const line = (from.x + to.x) / 2;
  const left = label.x - label.width / 2;
  const right = label.x + label.width / 2;
  if (right <= line) {
    return line - right;
  }
  if (left >= line) {
    return left - line;
  }
  return -Math.min(line - left, right - line);
}

test("a lone number sits at the middle of the line and 2px off the stroke", () => {
  const horizontal: LabelMark = {
    text: "142",
    role: "edge",
    from: { x: 200, y: 180 },
    to: { x: 58, y: 180 },
  };
  const across = placeLabels([horizontal], button)[0];
  expect(across).toBeDefined();
  if (!across) {
    return;
  }
  expect(across.x).toBe(129);
  expect(clearance(across, horizontal.from, horizontal.to)).toBe(2);

  const vertical: LabelMark = {
    text: "8",
    role: "padding",
    from: { x: 248, y: 180 },
    to: { x: 248, y: 188 },
  };
  const down = placeLabels([vertical], button)[0];
  expect(down).toBeDefined();
  if (!down) {
    return;
  }
  expect(down.y).toBe(184);
  expect(clearance(down, vertical.from, vertical.to)).toBe(2);
});

test("numbers on one component stay at mid-line and off the stroke", () => {
  const midY = button.y + button.height / 2;
  const marks: LabelMark[] = [
    {
      text: "10",
      role: "padding",
      from: { x: button.x, y: midY },
      to: { x: button.x + 10, y: midY },
    },
    {
      text: "16",
      role: "gap",
      from: { x: button.x, y: midY },
      to: { x: button.x - 16, y: midY },
    },
    {
      text: "142",
      role: "edge",
      from: { x: button.x, y: midY },
      to: { x: button.x - 142, y: midY },
    },
    {
      text: "8",
      role: "padding",
      from: { x: button.x + button.width / 2, y: button.y },
      to: { x: button.x + button.width / 2, y: button.y + 8 },
    },
    {
      text: "10",
      role: "padding",
      from: { x: button.x + button.width, y: midY },
      to: { x: button.x + button.width - 10, y: midY },
    },
    {
      text: "16",
      role: "gap",
      from: { x: button.x + button.width, y: midY },
      to: { x: button.x + button.width + 16, y: midY },
    },
    {
      text: "264",
      role: "edge",
      from: { x: button.x + button.width, y: midY },
      to: { x: button.x + button.width + 264, y: midY },
    },
  ];

  const placed = placeLabels(marks, button);
  const used = new Set<PlacedLabel>();

  for (let i = 0; i < placed.length; i += 1) {
    for (let j = i + 1; j < placed.length; j += 1) {
      const a = placed[i];
      const b = placed[j];
      expect(a && b && overlaps(a, b)).toBe(false);
    }
  }

  for (const mark of marks) {
    const midX = (mark.from.x + mark.to.x) / 2;
    const lineY = (mark.from.y + mark.to.y) / 2;
    const horizontal = Math.abs(mark.to.x - mark.from.x) >= Math.abs(mark.to.y - mark.from.y);
    const label = placed.find((candidate) => {
      if (used.has(candidate) || candidate.text !== mark.text) {
        return false;
      }
      return horizontal ? candidate.x === midX : candidate.y === lineY;
    });
    expect(label).toBeDefined();
    if (!label) {
      continue;
    }
    used.add(label);
    expect(clearance(label, mark.from, mark.to)).toBe(2);
  }
});
