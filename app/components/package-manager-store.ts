"use client";

import { useSyncExternalStore } from "react";

import type { PackageManager } from "@/app/lib/package-manager";

import { DEFAULT_PACKAGE_MANAGER, isPackageManager } from "@/app/lib/package-manager";

const STORAGE_KEY = "sector23:package-manager";

const listeners = new Set<() => void>();
let currentPackageManager: PackageManager = DEFAULT_PACKAGE_MANAGER;
let hasInitialized = false;

function readStoredPackageManager(): PackageManager {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isPackageManager(stored)) {
      return stored;
    }
  } catch {
    // Storage may be unavailable in restricted contexts
  }

  return DEFAULT_PACKAGE_MANAGER;
}

function getSnapshot(): PackageManager {
  if (!hasInitialized && typeof window !== "undefined") {
    hasInitialized = true;
    currentPackageManager = readStoredPackageManager();
  }

  return currentPackageManager;
}

function getServerSnapshot(): PackageManager {
  return DEFAULT_PACKAGE_MANAGER;
}

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

function handleStorage(event: StorageEvent) {
  if (event.key !== STORAGE_KEY) {
    return;
  }

  const next = isPackageManager(event.newValue) ? event.newValue : DEFAULT_PACKAGE_MANAGER;
  if (next !== currentPackageManager) {
    currentPackageManager = next;
    emitChange();
  }
}

function subscribe(listener: () => void) {
  if (listeners.size === 0 && typeof window !== "undefined") {
    window.addEventListener("storage", handleStorage);
  }

  listeners.add(listener);

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorage);
    }
  };
}

export function setPackageManager(next: PackageManager) {
  if (next === currentPackageManager) {
    return;
  }

  hasInitialized = true;
  currentPackageManager = next;

  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Storage may be unavailable in restricted contexts
  }

  emitChange();
}

export function usePackageManager() {
  const packageManager = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return { packageManager, setPackageManager };
}
