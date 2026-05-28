"use client";
import { useState, useRef, useEffect } from "react";
import { THEMES, applyTheme, saveTheme, type ThemeDef } from "@/themes";

interface Props {
  currentTheme: string;
  onThemeChange: (name: string) => void;
}

export function ThemeSwitcher({ currentTheme, onThemeChange }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = THEMES.find((t) => t.name === currentTheme) || THEMES[0];

  useEffect(() => {
    const onClick = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen(!open)}
        className="px-2 py-1.5 text-xs cursor-pointer flex items-center gap-1.5"
        style={{ color: "var(--text-secondary)", fontFamily: "var(--font-mono)", letterSpacing: ".08em" }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="13.5" cy="6.5" r="0.5" fill="currentColor"/><circle cx="17.5" cy="10.5" r="0.5" fill="currentColor"/>
          <circle cx="8.5" cy="7.5" r="0.5" fill="currentColor"/><circle cx="6.5" cy="12" r="0.5" fill="currentColor"/>
          <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>
        </svg>
        <span className="hidden sm:inline">{current.label}</span>
        <span style={{ fontSize: ".6rem", transform: open ? "rotate(180deg)" : "none", transition: "transform .15s" }}>▾</span>
      </button>
      {open && (
        <div className="ha-dropdown absolute right-0 z-50 mt-1 border py-1 max-h-80 overflow-y-auto"
          style={{ borderColor: "var(--card-border)", background: "color-mix(in srgb, var(--card-bg) 96%, #000)", minWidth: "14rem", boxShadow: "0 8px 30px rgba(0,0,0,.4)" }}>
          {THEMES.map((th) => {
            const active = th.name === currentTheme;
            return (
              <button key={th.name}
                onClick={() => { onThemeChange(th.name); setOpen(false); }}
                className="w-full text-left px-3 py-2 flex items-center gap-3 transition-colors"
                style={{ background: active ? "var(--accent-surface)" : "transparent" }}
                onMouseEnter={(e) => { if (!active) e.currentTarget.style.background = "var(--accent-surface)"; }}
                onMouseLeave={(e) => { if (!active) e.currentTarget.style.background = "transparent"; }}>
                <ThemeSwatch palette={th.palette} />
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold" style={{ color: "var(--foreground)", fontFamily: "var(--font-mono)" }}>{th.label}</div>
                  <div className="text-xs truncate" style={{ color: "var(--muted)" }}>{th.description}</div>
                </div>
                {active && <span style={{ color: "var(--midground)", fontSize: ".8rem" }}>✓</span>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function ThemeSwatch({ palette }: { palette: ThemeDef["palette"] }) {
  return (
    <div className="flex h-4 w-9 shrink-0 overflow-hidden" style={{ border: "1px solid var(--card-border)" }}>
      <span className="flex-1" style={{ background: palette.background }} />
      <span className="flex-1" style={{ background: palette.midground }} />
      <span className="flex-1" style={{ background: palette.warmGlow }} />
    </div>
  );
}
