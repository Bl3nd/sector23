import type { Target } from "./dom";
import type { Point, View } from "./geometry";
import type { InspectorEvent, InspectorState } from "./machine";
import type { Overlay } from "./overlay";

import { createScope, isEditablePath, pickTarget, readBox, readFacts } from "./dom";
import { betweenView, elementView } from "./geometry";
import { commandFromKey } from "./keys";
import { transition } from "./machine";
import { createOverlay } from "./overlay";

type Instance = {
  state: InspectorState<Target>;
  /** Last pointer position in viewport pixels. Hover is derived from it every frame. */
  pointer: Point | null;
  readonly overlay: Overlay;
  frame: number | null;
  refs: number;
};

const NONE: View = { kind: "none" };

const PRIMARY_BUTTON_EVENTS = [
  "pointerdown",
  "mousedown",
  "pointerup",
  "mouseup",
  "click",
] as const;

let current: {
  readonly instance: Instance;
  readonly detach: () => void;
} | null = null;

/**
 * Mounts the inspector on the current document and returns a function that
 * removes it.
 *
 * Ctrl+Shift+Backquote toggles it. Esc unpins, then turns it off. A primary
 * click pins the element under the pointer.
 *
 * Mounting is reference counted. A second mount shares the first instance, and
 * the instance tears down when the last disposer runs. Each disposer is safe to
 * call more than once.
 */
export function mountLayoutInspector(): () => void {
  if (!current) {
    const instance: Instance = {
      state: { mode: "off" },
      pointer: null,
      overlay: createOverlay(),
      frame: null,
      refs: 0,
    };
    current = { instance, detach: attach(instance) };
  }

  const mounted = current;
  mounted.instance.refs += 1;
  let disposed = false;

  return () => {
    if (disposed) {
      return;
    }
    disposed = true;
    mounted.instance.refs -= 1;
    if (mounted.instance.refs > 0) {
      return;
    }
    mounted.detach();
    if (current === mounted) {
      current = null;
    }
  };
}

/**
 * Installs window capture listeners and returns the function that removes them
 * along with the overlay and the frame loop.
 *
 * keydown is consumed only when the transition changes the state, so Esc still
 * reaches the page while the inspector is off.
 *
 * The primary button sequence is swallowed while the inspector is on. Page
 * handlers never see the click, focus does not move, and an open popover stays
 * open.
 */
function attach(instance: Instance): () => void {
  const onKeyDown = (event: KeyboardEvent) => {
    const command = commandFromKey({
      code: event.code,
      ctrl: event.ctrlKey,
      shift: event.shiftKey,
      alt: event.altKey,
      meta: event.metaKey,
      repeat: event.repeat,
      editable: isEditablePath(event.composedPath()),
    });
    if (command && dispatch(instance, { type: command })) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  };

  const onPointerMove = (event: PointerEvent) => {
    instance.pointer = { x: event.clientX, y: event.clientY };
  };

  const onPrimaryButton = (event: MouseEvent) => {
    if (instance.state.mode === "off" || event.button !== 0) {
      return;
    }
    event.preventDefault();
    event.stopImmediatePropagation();
    if (event.type !== "click") {
      return;
    }
    const target = pickTarget(
      createScope(instance.overlay.host),
      { x: event.clientX, y: event.clientY },
      instance.overlay.host,
    );
    if (target) {
      dispatch(instance, { type: "pin", target });
    }
  };

  window.addEventListener("keydown", onKeyDown, true);
  window.addEventListener("pointermove", onPointerMove, true);
  for (const type of PRIMARY_BUTTON_EVENTS) {
    window.addEventListener(type, onPrimaryButton, true);
  }

  return () => {
    window.removeEventListener("keydown", onKeyDown, true);
    window.removeEventListener("pointermove", onPointerMove, true);
    for (const type of PRIMARY_BUTTON_EVENTS) {
      window.removeEventListener(type, onPrimaryButton, true);
    }
    if (instance.frame !== null) {
      cancelAnimationFrame(instance.frame);
      instance.frame = null;
    }
    instance.overlay.remove();
  };
}

/** Returns true when the event changed the state. */
function dispatch(instance: Instance, event: InspectorEvent<Target>): boolean {
  const previous = instance.state;
  const next = transition(previous, event);
  if (next === previous) {
    return false;
  }
  instance.state = next;

  if (next.mode === "off") {
    if (instance.frame !== null) {
      cancelAnimationFrame(instance.frame);
      instance.frame = null;
    }
    instance.overlay.draw(NONE);
  } else if (previous.mode === "off") {
    scheduleFrame(instance);
  }
  return true;
}

function scheduleFrame(instance: Instance): void {
  if (instance.frame === null) {
    instance.frame = requestAnimationFrame(() => runFrame(instance));
  }
}

/**
 * Runs once per animation frame while the state is not off. Every frame
 * re-derives the view from the page, so scroll, resize, transitions, and
 * content changes need no separate invalidation path.
 */
function runFrame(instance: Instance): void {
  instance.frame = null;

  const pinned = instance.state;
  if (pinned.mode === "pinned" && !pinned.reference.isConnected) {
    dispatch(instance, { type: "reference-lost" });
  }
  if (instance.state.mode === "off") {
    return;
  }

  instance.overlay.draw(deriveView(instance));
  scheduleFrame(instance);
}

function deriveView(instance: Instance): View {
  const { state, pointer, overlay } = instance;
  const scope = createScope(overlay.host);
  const hover = pointer ? pickTarget(scope, pointer, overlay.host) : null;

  switch (state.mode) {
    case "off":
      return NONE;
    case "live":
      return hover ? elementView(readFacts(hover, scope)) : NONE;
    case "pinned":
      return hover && hover !== state.reference
        ? betweenView(readBox(state.reference), readBox(hover))
        : elementView(readFacts(state.reference, scope));
  }
}
