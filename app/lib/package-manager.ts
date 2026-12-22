export const PACKAGE_MANAGERS = ["npm", "pnpm", "yarn", "bun"] as const;

export type PackageManager = (typeof PACKAGE_MANAGERS)[number];

export type PackageManagerCommands = Record<PackageManager, string>;

export const DEFAULT_PACKAGE_MANAGER: PackageManager = "npm";

export function isPackageManager(value: unknown): value is PackageManager {
  return typeof value === "string" && PACKAGE_MANAGERS.includes(value as PackageManager);
}

/**
 * Expands a single npm/npx command into equivalent commands for npm, pnpm, yarn, and bun.
 * Any explicit per-manager overrides take precedence over the derived command.
 */
export function resolvePackageManagerCommands(
  command: string,
  overrides?: Partial<PackageManagerCommands>,
): PackageManagerCommands {
  const trimmed = command.trim();
  let derived: PackageManagerCommands;

  if (trimmed.startsWith("npx ")) {
    const rest = trimmed.slice(4).trim();
    derived = {
      npm: `npx ${rest}`,
      pnpm: `pnpm dlx ${rest}`,
      yarn: `yarn dlx ${rest}`,
      bun: `bunx --bun ${rest}`,
    };
  } else if (/^npm (?:install|i)\s+/.test(trimmed)) {
    const rest = trimmed.replace(/^npm (?:install|i)\s+/, "").trim();
    derived = {
      npm: `npm install ${rest}`,
      pnpm: `pnpm add ${rest}`,
      yarn: `yarn add ${rest}`,
      bun: `bun add ${rest}`,
    };
  } else if (trimmed.startsWith("npm run ")) {
    const rest = trimmed.slice(8).trim();
    derived = {
      npm: `npm run ${rest}`,
      pnpm: `pnpm ${rest}`,
      yarn: `yarn ${rest}`,
      bun: `bun run ${rest}`,
    };
  } else if (trimmed.startsWith("npm create ")) {
    const rest = trimmed.slice(11).trim();
    derived = {
      npm: `npm create ${rest}`,
      pnpm: `pnpm create ${rest}`,
      yarn: `yarn create ${rest}`,
      bun: `bun create ${rest}`,
    };
  } else {
    derived = {
      npm: trimmed,
      pnpm: trimmed,
      yarn: trimmed,
      bun: trimmed,
    };
  }

  return {
    npm: overrides?.npm ?? derived.npm,
    pnpm: overrides?.pnpm ?? derived.pnpm,
    yarn: overrides?.yarn ?? derived.yarn,
    bun: overrides?.bun ?? derived.bun,
  };
}
