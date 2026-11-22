import type { Measure, Rect, Side, View } from "./geometry";
import type { LabelMark } from "./labels";

import { placeLabels } from "./labels";

const SIDES = ["top", "right", "bottom", "left"] as const satisfies readonly Side[];

type Role = "box" | "reference" | "target" | "padding" | "gap" | "margin" | "edge" | "between";

/** A new role fails the build until it has a color. */
const COLORS: Record<Role, string> = {
  box: "#1971c2",
  reference: "#1971c2",
  target: "#c2255c",
  padding: "#2b8a3e",
  gap: "#d9480f",
  margin: "#862e9c",
  edge: "#495057",
  between: "#c2255c",
};

/**
 * Inherited properties such as font and color cross a shadow boundary, so the
 * first rule resets the host before anything else.
 */
const STYLES = `
:host { all: initial }
:host { position: fixed; inset: 0; display: block; pointer-events: none }
svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible }
line { stroke-width: 1; shape-rendering: crispEdges }
rect { fill-opacity: 0.12; stroke-width: 1; shape-rendering: crispEdges }
.label {
	position: absolute;
	transform: translate(-50%, -50%);
	padding: 2px 4px;
	border-radius: 3px;
	color: #fff;
	font: 600 11px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
	white-space: nowrap;
}
`;

const SVG_NS = "http://www.w3.org/2000/svg";

/** Selects the top-layer elements that can paint over the host. */
const OPEN_TOP_LAYER = ":popover-open, :modal";

export type Overlay = {
  readonly host: HTMLElement;
  /** Skips the redraw when the view equals the previous one. */
  draw(view: View): void;
  remove(): void;
};

type Shape =
  | { readonly kind: "outline"; readonly rect: Rect; readonly role: Role }
  | {
      readonly kind: "measure";
      readonly measure: Measure;
      readonly role: Role;
    };

function present<T>(map: Partial<Record<Side, T>>): T[] {
  return SIDES.flatMap((side) => {
    const value = map[side];
    return value === undefined ? [] : [value];
  });
}

function shapesOf(view: View): Shape[] {
  switch (view.kind) {
    case "none":
      return [];
    case "element": {
      const { box, padding, gaps, edges } = view.reading;
      return [
        { kind: "outline", rect: box, role: "box" },
        ...present(padding).map((measure): Shape => ({
          kind: "measure",
          measure,
          role: "padding",
        })),
        ...present(gaps).map((measure): Shape => ({
          kind: "measure",
          measure,
          role: measure.kind === "margin" ? "margin" : "gap",
        })),
        ...present(edges).map((measure): Shape => ({
          kind: "measure",
          measure,
          role: "edge",
        })),
      ];
    }
    case "between": {
      const { between } = view;
      const measures =
        between.kind === "apart-x"
          ? [between.x]
          : between.kind === "apart-y"
            ? [between.y]
            : between.kind === "apart-xy"
              ? [between.x, between.y]
              : SIDES.map((side) => between.insets[side]);
      return [
        { kind: "outline", rect: view.reference, role: "reference" },
        { kind: "outline", rect: view.target, role: "target" },
        ...measures.map((measure): Shape => ({
          kind: "measure",
          measure,
          role: "between",
        })),
      ];
    }
  }
}

/**
 * A fixed, full-viewport host on document.documentElement with pointer-events
 * none and an open shadow root. Outlines are SVG rects, measures are SVG lines,
 * and labels are HTML pills at the middle of the line, just off the stroke. The overlay
 * writes only inside its own root.
 */
export function createOverlay(): Overlay {
  const host = document.createElement("div");
  host.setAttribute("popover", "manual");
  const root = host.attachShadow({ mode: "open" });

  const style = document.createElement("style");
  style.textContent = STYLES;
  const svg = document.createElementNS(SVG_NS, "svg");
  const labels = document.createElement("div");
  root.append(style, svg, labels);
  document.documentElement.append(host);

  let shown = showTopLayer(host);
  let openTopLayer = shown ? currentTopLayer(host) : new Set<Element>();
  let lastKey = "";

  return {
    host,
    draw(view) {
      if (shown) {
        const now = currentTopLayer(host);
        const opened = [...now].some((el) => !openTopLayer.has(el));
        openTopLayer = now;
        if (opened) {
          host.hidePopover();
          shown = showTopLayer(host);
        }
      }

      const key = JSON.stringify(view);
      if (key === lastKey) {
        return;
      }
      lastKey = key;

      const shapes = shapesOf(view);
      svg.replaceChildren(...shapes.map(svgShape));
      const anchor = anchorOf(view);
      labels.replaceChildren(
        ...(anchor ? placeLabels(marksOf(shapes), anchor).map(labelElement) : []),
      );
    },
    remove() {
      host.remove();
    },
  };
}

function showTopLayer(host: HTMLElement): boolean {
  try {
    host.showPopover();
    return true;
  } catch {
    // Browsers without the Popover API throw here. The host stays a fixed
    // element, which still paints but sits under top-layer content.
    return false;
  }
}

function currentTopLayer(host: HTMLElement): Set<Element> {
  const open = new Set(document.querySelectorAll(OPEN_TOP_LAYER));
  open.delete(host);
  return open;
}

function svgShape(shape: Shape): SVGElement {
  const color = COLORS[shape.role];
  if (shape.kind === "outline") {
    const rect = document.createElementNS(SVG_NS, "rect");
    rect.setAttribute("x", String(shape.rect.x));
    rect.setAttribute("y", String(shape.rect.y));
    rect.setAttribute("width", String(shape.rect.width));
    rect.setAttribute("height", String(shape.rect.height));
    rect.setAttribute("fill", color);
    rect.setAttribute("stroke", color);
    return rect;
  }
  const line = document.createElementNS(SVG_NS, "line");
  line.setAttribute("x1", String(shape.measure.from.x));
  line.setAttribute("y1", String(shape.measure.from.y));
  line.setAttribute("x2", String(shape.measure.to.x));
  line.setAttribute("y2", String(shape.measure.to.y));
  line.setAttribute("stroke", color);
  return line;
}

function anchorOf(view: View): Rect | null {
  if (view.kind === "element") {
    return view.reading.box;
  }
  if (view.kind === "between") {
    return view.target;
  }
  return null;
}

function marksOf(shapes: readonly Shape[]): LabelMark[] {
  return shapes.flatMap((shape) => {
    if (shape.kind !== "measure") {
      return [];
    }
    const role = shape.role;
    if (
      role !== "padding" &&
      role !== "gap" &&
      role !== "margin" &&
      role !== "edge" &&
      role !== "between"
    ) {
      return [];
    }
    return [
      {
        text: String(shape.measure.length),
        role,
        from: shape.measure.from,
        to: shape.measure.to,
      },
    ];
  });
}

function labelElement(placed: {
  text: string;
  role: LabelMark["role"];
  x: number;
  y: number;
}): HTMLElement {
  const label = document.createElement("div");
  label.className = "label";
  label.textContent = placed.text;
  label.style.left = `${placed.x}px`;
  label.style.top = `${placed.y}px`;
  label.style.background = COLORS[placed.role];
  return label;
}
