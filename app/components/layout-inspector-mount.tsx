"use client";

import { useEffect } from "react";

/**
 * Mounts the spacing inspector while the app is running in development.
 * The library itself does not look at NODE_ENV.
 */
export function LayoutInspectorMount() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "development") {
      return;
    }

    let cancelled = false;
    let dispose: (() => void) | undefined;

    void import("@/layout-inspector").then((mod) => {
      if (cancelled) {
        return;
      }
      dispose = mod.mountLayoutInspector();
    });

    return () => {
      cancelled = true;
      dispose?.();
    };
  }, []);

  return null;
}
