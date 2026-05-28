export interface ThemePalette {
  background: string;
  midground: string;
  foreground: string;
  warmGlow: string;
}

export interface ThemeDef {
  name: string;
  label: string;
  description: string;
  palette: ThemePalette;
}

export const THEMES: ThemeDef[] = [
  {
    name: "default", label: "Hermes Teal", description: "Classic dark teal — the canonical Hermes look",
    palette: { background: "#041c1c", midground: "#ffe6cb", foreground: "#ffffff", warmGlow: "rgba(255, 189, 56, 0.35)" },
  },
  {
    name: "midnight", label: "Midnight", description: "Deep blue-violet with cool accents",
    palette: { background: "#0a0a1f", midground: "#d4c8ff", foreground: "#ffffff", warmGlow: "rgba(167, 139, 250, 0.32)" },
  },
  {
    name: "ember", label: "Ember", description: "Warm crimson and bronze — forge vibes",
    palette: { background: "#1a0a06", midground: "#ffd8b0", foreground: "#ffffff", warmGlow: "rgba(249, 115, 22, 0.38)" },
  },
  {
    name: "mono", label: "Mono", description: "Clean grayscale — minimal and focused",
    palette: { background: "#0e0e0e", midground: "#eaeaea", foreground: "#ffffff", warmGlow: "rgba(255, 255, 255, 0.1)" },
  },
  {
    name: "cyberpunk", label: "Cyberpunk", description: "Neon green on black — matrix terminal",
    palette: { background: "#040608", midground: "#9bffcf", foreground: "#ffffff", warmGlow: "rgba(0, 255, 136, 0.22)" },
  },
  {
    name: "rose", label: "Rosé", description: "Soft pink and warm ivory — easy on the eyes",
    palette: { background: "#1a0f15", midground: "#ffd4e1", foreground: "#ffffff", warmGlow: "rgba(249, 168, 212, 0.3)" },
  },
];

const STORAGE_KEY = "hermes-theme";

export function getInitialTheme(): string {
  try { return localStorage.getItem(STORAGE_KEY) || "default"; } catch { return "default"; }
}

export function saveTheme(name: string) {
  try { localStorage.setItem(STORAGE_KEY, name); } catch {}
}

export function applyTheme(theme: ThemeDef) {
  const r = document.documentElement.style;
  r.setProperty("--background", theme.palette.background);
  r.setProperty("--background-base", theme.palette.background);
  r.setProperty("--midground", theme.palette.midground);
  r.setProperty("--midground-base", theme.palette.midground);
  r.setProperty("--warm-glow", theme.palette.warmGlow);
  r.setProperty("--foreground", theme.palette.foreground);
  // Recompute derived colors
  r.setProperty("--card-bg", `color-mix(in srgb, ${theme.palette.midground} 4%, ${theme.palette.background})`);
  r.setProperty("--card-border", `color-mix(in srgb, ${theme.palette.midground} 15%, transparent)`);
  r.setProperty("--muted", `color-mix(in srgb, ${theme.palette.midground} 55%, ${theme.palette.background})`);
  r.setProperty("--text-secondary", `color-mix(in srgb, ${theme.palette.midground} 80%, ${theme.palette.background})`);
  r.setProperty("--accent-surface", `color-mix(in srgb, ${theme.palette.midground} 8%, ${theme.palette.background})`);
}
