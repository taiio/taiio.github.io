import type { AppManifest, AppRegistryEntry } from "@/types/app";

/**
 * Automatic application discovery.
 *
 * Vite statically analyzes this glob at build time and inlines every
 * matching app.json as an eagerly-imported module. Adding a new app under
 * apps/<slug>/app.json is picked up automatically — nothing here needs to
 * change, and nothing here hardcodes a project list.
 */
// Relative glob: apps/portfolio/src/lib -> apps/*/app.json (this file lives inside apps/portfolio).
const manifestModules = import.meta.glob<AppManifest>("../../../*/app.json", {
  eager: true,
  import: "default",
});

function toRegistryEntry(manifest: AppManifest): AppRegistryEntry {
  // Same rule as scripts/lib/apps.mjs: basePath defaults to "/<slug>/"; exposed without the trailing slash.
  const base = `/${manifest.basePath ?? manifest.slug}`.replace(/\/+/g, "/").replace(/\/$/, "");
  return {
    ...manifest,
    path: base,
  };
}

/** All discovered applications, sorted by priority then name. */
export const appRegistry: AppRegistryEntry[] = Object.values(manifestModules)
  .filter((manifest) => manifest.kind !== "shell") // the portfolio itself is not listed
  .map(toRegistryEntry)
  .sort((a, b) => {
    const pa = a.priority ?? 999;
    const pb = b.priority ?? 999;
    if (pa !== pb) return pa - pb;
    return a.name.localeCompare(b.name);
  });
