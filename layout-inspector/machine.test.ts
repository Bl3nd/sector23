import { describe, expect, test } from "bun:test";

import type { InspectorEvent, InspectorState } from "./machine";

import { transition } from "./machine";

type Ref = "a" | "b";

const off: InspectorState<Ref> = { mode: "off" };
const live: InspectorState<Ref> = { mode: "live" };
const pinnedA: InspectorState<Ref> = { mode: "pinned", reference: "a" };

function run(start: InspectorState<Ref>, ...events: InspectorEvent<Ref>[]): InspectorState<Ref> {
  return events.reduce(transition, start);
}

describe("transition", () => {
  test("toggle turns the inspector on, then off", () => {
    expect(run(off, { type: "toggle" })).toEqual({ mode: "live" });
    expect(run(off, { type: "toggle" }, { type: "toggle" })).toEqual({
      mode: "off",
    });
  });

  test("escape turns a live inspector off", () => {
    expect(run(live, { type: "escape" })).toEqual({ mode: "off" });
  });

  test("a click pins, and escape steps back to live, then off", () => {
    const pinned = run(live, { type: "pin", target: "a" });
    expect(pinned).toEqual({ mode: "pinned", reference: "a" });
    expect(run(pinned, { type: "escape" })).toEqual({ mode: "live" });
    expect(run(pinned, { type: "escape" }, { type: "escape" })).toEqual({
      mode: "off",
    });
  });

  test("toggle from pinned turns the inspector off", () => {
    expect(run(pinnedA, { type: "toggle" })).toEqual({ mode: "off" });
  });

  test("pinning the reference again unpins it", () => {
    expect(run(pinnedA, { type: "pin", target: "a" })).toEqual({
      mode: "live",
    });
  });

  test("pinning another element moves the reference", () => {
    expect(run(pinnedA, { type: "pin", target: "b" })).toEqual({
      mode: "pinned",
      reference: "b",
    });
  });

  test("losing the reference returns to live", () => {
    expect(run(pinnedA, { type: "reference-lost" })).toEqual({ mode: "live" });
  });

  test("an event that does not apply returns the same state object", () => {
    const ignored: [InspectorState<Ref>, InspectorEvent<Ref>][] = [
      [off, { type: "escape" }],
      [off, { type: "pin", target: "a" }],
      [off, { type: "reference-lost" }],
      [live, { type: "reference-lost" }],
    ];
    for (const [state, event] of ignored) {
      expect(transition(state, event)).toBe(state);
    }
  });

  test("an event that applies returns a new state object", () => {
    expect(transition(live, { type: "toggle" })).not.toBe(live);
    expect(transition(pinnedA, { type: "escape" })).not.toBe(pinnedA);
  });
});
