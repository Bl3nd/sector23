import type { ElementFacts, ParentLayout, Point, Rect, Sides } from "./geometry";
import type { LayoutBox, Scope, TextBox } from "./tree";

import { refine, siblingRects } from "./tree";

const SVG_NS = "http://www.w3.org/2000/svg";

/** An element, or a text run laid out beside one in a flex or grid parent. */
export type Target = Element | Text;

/**
 * True when the event passed through an input, textarea, select, or any
 * contenteditable element. The check walks the whole path, so an input inside
 * a shadow root and a descendant of a contenteditable both count.
 */
export function isEditablePath(path: readonly EventTarget[]): boolean {
  return path.some(
    (node) =>
      node instanceof HTMLElement &&
      (node.isContentEditable ||
        node.tagName === "INPUT" ||
        node.tagName === "TEXTAREA" ||
        node.tagName === "SELECT"),
  );
}

/**
 * One frame of layout boxes. The hit and the sibling list both read it, so a
 * text run cannot be selectable and missing from the icon's neighbors.
 */
export function createScope(host: Element): Scope<Target> {
  const cache = new Map<Element, readonly LayoutBox<Target>[]>();
  return {
    children(parent) {
      if (!(parent instanceof Element)) {
        return [];
      }
      const cached = cache.get(parent);
      if (cached) {
        return cached;
      }
      const items = layoutChildren(parent, host);
      cache.set(parent, items);
      return items;
    },
    parent(child) {
      return nearestRenderedAncestor(child);
    },
  };
}

/**
 * The element the browser would click, then the layout box under that point
 * which `pointer-events: none` hid. An svg child resolves to the svg element.
 * The host and the document root are never hits.
 */
export function pickTarget(scope: Scope<Target>, point: Point, host: Element): Target | null {
  const raw = document.elementFromPoint(point.x, point.y);
  if (!raw || raw === host || raw === document.documentElement) {
    return null;
  }
  const ceiling = svgCeiling(raw);
  if (!ceiling || ceiling === host || ceiling === document.documentElement) {
    return null;
  }
  return refine(scope, ceiling, point);
}

export function readBox(target: Target): Rect {
  if (target instanceof Text) {
    return glyphBox(target)?.rect ?? { x: 0, y: 0, width: 0, height: 0 };
  }
  const r = target.getBoundingClientRect();
  return { x: r.x, y: r.y, width: r.width, height: r.height };
}

export function readFacts(target: Target, scope: Scope<Target>): ElementFacts {
  if (target instanceof Text) {
    const parent = scope.parent(target);
    const layoutParent = parent instanceof Element ? parent : null;
    return {
      box: readBox(target),
      border: { top: 0, right: 0, bottom: 0, left: 0 },
      padding: { top: 0, right: 0, bottom: 0, left: 0 },
      containingBlock: layoutParent
        ? contentBox(layoutParent, getComputedStyle(layoutParent))
        : viewport(),
      parentLayout: layoutParent ? readParentLayout(layoutParent) : { kind: "flow" },
      siblings: siblingRects(scope, target),
    };
  }

  const style = getComputedStyle(target);
  const outOfFlow = style.position === "absolute" || style.position === "fixed";
  const layoutParent = outOfFlow ? null : nearestRenderedAncestor(target);

  return {
    box: readBox(target),
    border: sides(style, "border", "-width"),
    padding: sides(style, "padding", ""),
    containingBlock: containingBlock(target, style),
    parentLayout: layoutParent ? readParentLayout(layoutParent) : { kind: "flow" },
    siblings: layoutParent ? siblingRects(scope, target) : [],
  };
}

/** Computed lengths are px except percentages, which this tool does not resolve. */
function px(value: string): number {
  return value.endsWith("px") ? Number.parseFloat(value) : 0;
}

function sides(
  style: CSSStyleDeclaration,
  prefix: "border" | "padding",
  suffix: "-width" | "",
): Sides<number> {
  return {
    top: px(style.getPropertyValue(`${prefix}-top${suffix}`)),
    right: px(style.getPropertyValue(`${prefix}-right${suffix}`)),
    bottom: px(style.getPropertyValue(`${prefix}-bottom${suffix}`)),
    left: px(style.getPropertyValue(`${prefix}-left${suffix}`)),
  };
}

function paddingBox(element: Element, style: CSSStyleDeclaration): Rect {
  const box = readBox(element);
  const border = sides(style, "border", "-width");
  return {
    x: box.x + border.left,
    y: box.y + border.top,
    width: box.width - border.left - border.right,
    height: box.height - border.top - border.bottom,
  };
}

function contentBox(element: Element, style: CSSStyleDeclaration): Rect {
  const outer = paddingBox(element, style);
  const padding = sides(style, "padding", "");
  return {
    x: outer.x + padding.left,
    y: outer.y + padding.top,
    width: outer.width - padding.left - padding.right,
    height: outer.height - padding.top - padding.bottom,
  };
}

function viewport(): Rect {
  const root = document.documentElement;
  return { x: 0, y: 0, width: root.clientWidth, height: root.clientHeight };
}

/** Viewport sized and anchored to the document, so it moves when the page scrolls. */
function initialContainingBlock(): Rect {
  const root = document.documentElement;
  return {
    x: -window.scrollX,
    y: -window.scrollY,
    width: root.clientWidth,
    height: root.clientHeight,
  };
}

function nearestRenderedAncestor(node: Node): Element | null {
  let ancestor = node.parentElement;
  while (ancestor && getComputedStyle(ancestor).display === "contents") {
    ancestor = ancestor.parentElement;
  }
  return ancestor;
}

function svgCeiling(hit: Element): Element | null {
  if (hit.namespaceURI !== SVG_NS) {
    return hit;
  }
  return hit.closest("svg");
}

/**
 * Element children, plus a text run when this parent is flex or grid and the
 * list has at least two items. An svg is a leaf, so its geometry children are never boxes.
 * Whitespace-only text is dropped. The run's box starts at the first glyph.
 */
function layoutChildren(parent: Element, host: Element): readonly LayoutBox<Target>[] {
  if (parent.namespaceURI === SVG_NS && parent.localName === "svg") {
    return [];
  }
  const allowText = readParentLayout(parent).kind !== "flow";
  const items: LayoutBox<Target>[] = [];
  const visit = (container: Element) => {
    let run: Text[] = [];
    const flush = () => {
      const first = run[0];
      const last = run[run.length - 1];
      run = [];
      if (!allowText || !first || !last) {
        return;
      }
      const box = glyphRun(first, last);
      if (box) {
        items.push(box);
      }
    };
    for (const node of container.childNodes) {
      if (node instanceof Element) {
        flush();
        if (node === host || node === document.documentElement) {
          continue;
        }
        const style = getComputedStyle(node);
        if (style.display === "contents") {
          visit(node);
          continue;
        }
        if (style.display === "none") {
          continue;
        }
        const rect = readBox(node);
        if (rect.width === 0 && rect.height === 0) {
          continue;
        }
        const outOfFlow = style.position === "absolute" || style.position === "fixed";
        items.push({
          kind: "element",
          handle: node,
          rect,
          inert: style.pointerEvents === "none",
          flow: outOfFlow ? "out-of-flow" : "in-flow",
        });
        continue;
      }
      if (node instanceof Text && /\S/.test(node.data)) {
        run.push(node);
        continue;
      }
      if (!(node instanceof Text) && node.nodeType !== Node.COMMENT_NODE) {
        flush();
      }
    }
    flush();
  };
  visit(parent);
  if (items.length < 2) {
    return items.filter((item) => item.kind === "element");
  }
  return items;
}

function glyphBox(node: Text): TextBox<Text> | null {
  return glyphRun(node, node);
}

function glyphRun(first: Text, last: Text): TextBox<Text> | null {
  const start = first.data.search(/\S/);
  const trailing = last.data.match(/\s*$/);
  const end = last.data.length - (trailing?.[0].length ?? 0);
  if (start < 0 || (end <= start && first === last)) {
    return null;
  }
  const range = document.createRange();
  range.setStart(first, start);
  range.setEnd(last, Math.max(end, start));
  const lines = [...range.getClientRects()]
    .filter((line) => line.width > 0 || line.height > 0)
    .map((line) => ({
      x: line.x,
      y: line.y,
      width: line.width,
      height: line.height,
    }));
  range.detach();
  const head = lines[0];
  if (!head) {
    return null;
  }
  const x = Math.min(...lines.map((line) => line.x));
  const y = Math.min(...lines.map((line) => line.y));
  const right = Math.max(...lines.map((line) => line.x + line.width));
  const bottom = Math.max(...lines.map((line) => line.y + line.height));
  return {
    kind: "text",
    handle: first,
    rect: { x, y, width: right - x, height: bottom - y },
    lines,
  };
}

function createsContainingBlock(style: CSSStyleDeclaration): boolean {
  return style.transform !== "none" || style.filter !== "none" || style.contain !== "none";
}

/**
 * Static, relative, sticky: content box of the nearest ancestor that is not
 *   display: contents.
 * absolute: padding box of the nearest positioned ancestor, or of any ancestor
 *   with a transform, filter, or contain. Else the initial containing block.
 * fixed: the viewport, unless an ancestor with a transform, filter, or contain
 *   takes over, in which case that ancestor's padding box.
 */
function containingBlock(element: Element, style: CSSStyleDeclaration): Rect {
  switch (style.position) {
    case "fixed": {
      for (let a = element.parentElement; a; a = a.parentElement) {
        const s = getComputedStyle(a);
        if (createsContainingBlock(s)) {
          return paddingBox(a, s);
        }
      }
      return viewport();
    }
    case "absolute": {
      for (let a = element.parentElement; a; a = a.parentElement) {
        const s = getComputedStyle(a);
        if (s.position !== "static" || createsContainingBlock(s)) {
          return paddingBox(a, s);
        }
      }
      return initialContainingBlock();
    }
    default: {
      const ancestor = nearestRenderedAncestor(element);
      return ancestor ? contentBox(ancestor, getComputedStyle(ancestor)) : viewport();
    }
  }
}

function readParentLayout(parent: Element): ParentLayout {
  const style = getComputedStyle(parent);
  const gap = { x: px(style.columnGap), y: px(style.rowGap) };
  if (style.display === "flex" || style.display === "inline-flex") {
    const column = style.flexDirection.startsWith("column");
    return { kind: "flex", mainAxis: column ? "y" : "x", gap };
  }
  if (style.display === "grid" || style.display === "inline-grid") {
    return { kind: "grid", gap };
  }
  return { kind: "flow" };
}
