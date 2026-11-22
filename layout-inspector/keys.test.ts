import { describe, expect, test } from "bun:test";

import type { KeyInput } from "./keys";

import { commandFromKey } from "./keys";

const none: KeyInput = {
  code: "",
  ctrl: false,
  shift: false,
  alt: false,
  meta: false,
  repeat: false,
  editable: false,
};

const chord: KeyInput = {
  ...none,
  code: "Backquote",
  ctrl: true,
  shift: true,
};

describe("commandFromKey", () => {
  test("Ctrl+Shift+Backquote toggles", () => {
    expect(commandFromKey(chord)).toBe("toggle");
  });

  test("Escape escapes", () => {
    expect(commandFromKey({ ...none, code: "Escape" })).toBe("escape");
  });

  test("near misses on the chord do nothing", () => {
    const misses: Partial<KeyInput>[] = [
      { ctrl: false },
      { shift: false },
      { alt: true },
      { meta: true },
      { ctrl: false, meta: true },
      { code: "Digit1" },
    ];
    for (const miss of misses) {
      expect(commandFromKey({ ...chord, ...miss })).toBeNull();
    }
  });

  test("a held key does not repeat the command", () => {
    expect(commandFromKey({ ...chord, repeat: true })).toBeNull();
    expect(commandFromKey({ ...none, code: "Escape", repeat: true })).toBeNull();
  });

  test("keys typed into an editable target are ignored", () => {
    expect(commandFromKey({ ...chord, editable: true })).toBeNull();
    expect(commandFromKey({ ...none, code: "Escape", editable: true })).toBeNull();
  });

  test("Escape with Ctrl, Alt, or Meta held is left to the page", () => {
    for (const held of [{ ctrl: true }, { alt: true }, { meta: true }]) {
      expect(commandFromKey({ ...none, code: "Escape", ...held })).toBeNull();
    }
  });

  test("unrelated keys do nothing", () => {
    expect(commandFromKey({ ...none, code: "KeyA" })).toBeNull();
  });
});
