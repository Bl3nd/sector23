"use client";

import { ThemeProvider as NextThemeProvider, useTheme } from "next-themes";
import { useEffect, useEffectEvent, type ComponentProps } from "react";

function isTypingTarget(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      target.tagName === "INPUT" ||
      target.tagName === "TEXTAREA" ||
      target.tagName === "SELECT")
  );
}

function SystemThemeSync() {
  const { setTheme } = useTheme();

  const followSystem = useEffectEvent(() => {
    setTheme("system");
  });

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => followSystem();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return null;
}

function ThemeHotkey() {
  const { resolvedTheme, setTheme } = useTheme();

  const toggleTheme = useEffectEvent(() => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  });

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key !== "d" && event.key !== "D") return;
      if (isTypingTarget(event.target)) return;

      event.preventDefault();
      toggleTheme();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return null;
}

export default function ThemeProvider({
  children,
  ...props
}: ComponentProps<typeof NextThemeProvider>) {
  return (
    <NextThemeProvider {...props}>
      <SystemThemeSync />
      <ThemeHotkey />
      {children}
    </NextThemeProvider>
  );
}
