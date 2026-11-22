export type Command = "toggle" | "escape";

/** Plain key data. The shell fills `editable` from the event's composedPath. */
export type KeyInput = {
  readonly code: string;
  readonly ctrl: boolean;
  readonly shift: boolean;
  readonly alt: boolean;
  readonly meta: boolean;
  readonly repeat: boolean;
  readonly editable: boolean;
};

/** A chord needs Ctrl or Meta, so a bare key or Shift+key can never toggle. */
type Chord = {
  readonly code: string;
  readonly shift: boolean;
  readonly alt: boolean;
} & (
  | { readonly ctrl: true; readonly meta: boolean }
  | { readonly ctrl: boolean; readonly meta: true }
);

/**
 * Matched on `code`, so the chord stays on the same physical key on every
 * layout. Ctrl means Control on macOS too. Cmd+Shift+Backquote and
 * Ctrl+Alt+Backquote are avoided on purpose, because the OS or AltGr owns them.
 */
const TOGGLE_CHORD = {
  code: "Backquote",
  ctrl: true,
  shift: true,
  alt: false,
  meta: false,
} as const satisfies Chord;

export function commandFromKey(input: KeyInput): Command | null {
  if (input.repeat || input.editable) {
    return null;
  }
  if (
    input.code === TOGGLE_CHORD.code &&
    input.ctrl === TOGGLE_CHORD.ctrl &&
    input.shift === TOGGLE_CHORD.shift &&
    input.alt === TOGGLE_CHORD.alt &&
    input.meta === TOGGLE_CHORD.meta
  ) {
    return "toggle";
  }
  if (input.code === "Escape" && !input.ctrl && !input.alt && !input.meta) {
    return "escape";
  }
  return null;
}
