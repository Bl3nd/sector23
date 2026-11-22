/**
 * Generic over the element type so tests run on plain values with no DOM.
 * Hover is not state. The shell derives it from the pointer every frame, so it
 * cannot drift from what is under the cursor.
 */
export type InspectorState<E> =
  | { readonly mode: "off" }
  | { readonly mode: "live" }
  | { readonly mode: "pinned"; readonly reference: E };

export type InspectorEvent<E> =
  | { readonly type: "toggle" }
  | { readonly type: "escape" }
  | { readonly type: "pin"; readonly target: E }
  | { readonly type: "reference-lost" };

/**
 * Returns the same object when the event does not apply, so callers detect a
 * handled event with identity.
 *
 * off     toggle -> live. Everything else is a no-op.
 * live    toggle -> off. escape -> off. pin(t) -> pinned(t).
 * pinned  toggle -> off. escape -> live. pin(reference) -> live.
 *         pin(other) -> pinned(other). reference-lost -> live.
 */
export function transition<E>(
  state: InspectorState<E>,
  event: InspectorEvent<E>,
): InspectorState<E> {
  switch (state.mode) {
    case "off":
      return event.type === "toggle" ? { mode: "live" } : state;
    case "live":
      switch (event.type) {
        case "toggle":
        case "escape":
          return { mode: "off" };
        case "pin":
          return { mode: "pinned", reference: event.target };
        case "reference-lost":
          return state;
      }
    case "pinned":
      switch (event.type) {
        case "toggle":
          return { mode: "off" };
        case "escape":
        case "reference-lost":
          return { mode: "live" };
        case "pin":
          return event.target === state.reference
            ? { mode: "live" }
            : { mode: "pinned", reference: event.target };
      }
  }
}
