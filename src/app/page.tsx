"use client";
import { useI18n, LOCALE_META, type Locale } from "@/i18n";
import { useTheme } from "./theme-context";
import { ThemeSwitcher } from "./theme-switcher";
import { useState, useRef, useEffect } from "react";
import { Trophy3D } from "./trophy3d-v2";

function ClientTrophy() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  if (!mounted) {
    return (
      <div style={{ width: 280, height: 340, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: 48, height: 48, borderRadius: "50%", border: "2px solid var(--tier-gold, #f2c94c)", borderTopColor: "transparent", animation: "spin 1s linear infinite" }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
      </div>
    );
  }
  return <Trophy3D />;
}

const CAT_KEYS = ["autonomy", "debugging", "vibeCoding", "native", "research", "tools", "models", "lifestyle"] as const;
const CAT_HREFS = ["/agent-autonomy", "/debugging", "/vibe-coding", "/hermes-native", "/research", "/tool-mastery", "/model-lore", "/lifestyle"];
const CAT_COUNTS = [7, 10, 7, 9, 4, 6, 10, 4];
const CAT_TIERS_CLS = ["tier-diamond", "tier-copper", "tier-gold", "tier-olympian", "tier-silver", "tier-diamond", "tier-gold", "tier-copper"];
const TIER_KEYS = ["copper", "silver", "gold", "diamond", "olympian"] as const;
const TIER_CLASSES = ["tier-copper", "tier-silver", "tier-gold", "tier-diamond", "tier-olympian"];

export default function Home() {
  const { t, locale, setLocale, locales } = useI18n();
  const { themeName, setTheme } = useTheme();
  const [highestTier, setHighestTier] = useState(-1);

  useEffect(() => {
    const saved = localStorage.getItem("hermes-highest-tier");
    if (saved) setHighestTier(Number(saved));
  }, []);

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-6">
        {/* Controls bar — outside ha-hero to avoid overflow: hidden clipping dropdowns */}
        <div className="flex items-center gap-2 mb-3 flex-wrap justify-end">
          <ThemeSwitcher currentTheme={themeName} onThemeChange={setTheme} />
          <LanguageSwitcher locale={locale} setLocale={setLocale} locales={locales} />
        </div>
        <div className="relative">
          <div className="ha-hero p-6 sm:p-8">
            <div className="flex items-start justify-between gap-6">
              {/* Left: text */}
              <div className="relative flex-1 min-w-0">
                <p className="ha-kicker mb-2">{t.hero.kicker}</p>
                <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-none" style={{ letterSpacing: "-0.06em" }}>
                  {t.hero.title} <span style={{ color: "var(--tier-olympian)" }}>{t.hero.titleHighlight}</span>
                </h1>
                <p className="mt-3 max-w-xl" style={{ color: "var(--text-secondary)", fontSize: ".9rem", lineHeight: "1.5" }}>
                  {t.hero.subtitle}
                </p>
                <div className="flex flex-wrap gap-3 mt-5">
                  <a href="/my-progress" className="ha-tier-badge tier-olympian px-4 py-2 text-xs cursor-pointer" style={{ fontSize: ".78rem" }}>
                    {t.hero.myProgress}
                  </a>
                  <a href="/speedrun" className="ha-tier-badge tier-gold px-4 py-2 text-xs cursor-pointer" style={{ fontSize: ".78rem" }}>
                    {t.hero.startSpeedrun}
                  </a>
                  <a href="#tiers" className="ha-tier-badge tier-diamond px-4 py-2 text-xs cursor-pointer" style={{ fontSize: ".78rem" }}>
                    {t.hero.viewTiers}
                  </a>
                </div>
              </div>
              {/* Spacer for the trophy overflow area */}
              <div className="hidden sm:block shrink-0" style={{ width: 160 }} />
            </div>
          </div>
          {/* Right: 3D trophy — positioned absolutely so it overflows hero bottom */}
          <div className="hidden sm:block absolute" style={{ right: 0, top: 0, zIndex: 10 }}>
            {/* Olympian glow — preview (normally gated to Olympian tier) */}
            <style>{`
              @keyframes olympian-pulse {
                0%, 100% { opacity: 0.7; transform: translate(-50%, -50%) scale(1); }
                50% { opacity: 1; transform: translate(-50%, -50%) scale(1.1); }
              }
            `}</style>
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: 280,
                height: 340,
                borderRadius: "50%",
                background: "radial-gradient(ellipse, rgba(192,132,252,0.4) 0%, rgba(192,132,252,0.15) 35%, rgba(192,132,252,0.05) 55%, transparent 70%)",
                filter: "blur(25px)",
                pointerEvents: "none",
                zIndex: -1,
                animation: "olympian-pulse 3s ease-in-out infinite",
              }}
            />
            <ClientTrophy />
          </div>
        </div>
      </section>

      {/* Tier Legend */}
      <section id="tiers" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <p className="ha-kicker mb-4">{t.tiers.title}</p>
        <div className="flex flex-wrap items-center gap-2">
          {TIER_KEYS.map((key, i) => (
            <span key={key} className="flex items-center gap-2">
              <span
                className={`ha-tier-step ${TIER_CLASSES[i]}`}
                style={{ opacity: highestTier >= 0 ? (i <= highestTier ? 1 : 0.4) : 1 }}
              >
                <i></i> {t.tiers[key]}
              </span>
              {i < TIER_KEYS.length - 1 && <span style={{ color: "var(--muted)", fontSize: ".7rem" }}>→</span>}
            </span>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <p className="ha-kicker mb-4">{t.categories.title}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {CAT_KEYS.map((key, i) => (
            <a key={key} href={CAT_HREFS[i]} className={`ha-card ${CAT_TIERS_CLS[i]} p-4 block`}>
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-sm font-bold tracking-tight" style={{ color: "var(--foreground)" }}>{t.catNames[key]}</h3>
                <span className="ha-tier-badge" style={{ fontSize: ".6rem" }}>{CAT_COUNTS[i]}</span>
              </div>
              <p className="text-xs" style={{ color: "var(--text-secondary)", lineHeight: "1.4" }}>{t.catDescs[key]}</p>
              <div className="mt-3 ha-kicker" style={{ fontSize: ".65rem" }}>{t.categories.viewDetails}</div>
            </a>
          ))}
        </div>
      </section>

      {/* Quick Start */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 pb-12">
        <p className="ha-kicker mb-4">{t.quickStart.title}</p>
        <div className="ha-guide">
          <div>
            <strong style={{ color: "var(--tier-diamond)" }}>{t.quickStart.step1Title}</strong>
            <p style={{ color: "var(--text-secondary)" }}>{t.quickStart.step1Desc}</p>
            <pre className="mt-3 p-3 text-xs" style={{ background: "rgba(0,0,0,.3)", border: "1px solid var(--card-border)", color: "var(--text-secondary)" }}>
{`hermes dashboard
# → http://127.0.0.1:9119
# → Achievements tab`}
            </pre>
          </div>
          <div>
            <strong style={{ color: "var(--tier-gold)" }}>{t.quickStart.step2Title}</strong>
            <p style={{ color: "var(--text-secondary)" }}>{t.quickStart.step2Desc} <code style={{ color: "var(--tier-diamond)", fontSize: ".78rem" }}>~/.hermes/plugins/hermes-achievements/state.json</code></p>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[{ label: t.stats.totalBadges, value: "57+" }, { label: t.stats.categories, value: "8" }, { label: t.stats.tierLevels, value: "5" }, { label: t.stats.secretBadges, value: "7" }].map((s) => (
            <div key={s.label} className=" p-4" style={{ border: "1px solid var(--card-border)", background: "var(--card-bg)" }}>
              <div className="ha-stat-label">{s.label}</div>
              <div className="ha-stat-value">{s.value}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ── Language Switcher (inline, for hero) ── */
function LanguageSwitcher({ locale, setLocale, locales }: { locale: Locale; setLocale: (l: Locale) => void; locales: Locale[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = LOCALE_META[locale];

  useEffect(() => {
    const onClick = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen(!open)}
        className="px-2 py-1.5 text-xs cursor-pointer flex items-center gap-1"
        style={{ color: "var(--text-secondary)", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: ".08em" }}>
        {current.name}
        <span style={{ fontSize: ".6rem", transform: open ? "rotate(180deg)" : "none", transition: "transform .15s" }}>▾</span>
      </button>
      {open && (
        <div className="ha-dropdown absolute left-0 z-50 mt-1 border py-1 max-h-72 overflow-y-auto"
          style={{ borderColor: "var(--card-border)", background: "color-mix(in srgb, var(--card-bg) 96%, #000)", minWidth: "10rem", boxShadow: "0 8px 30px rgba(0,0,0,.5)" }}>
          {locales.map((code) => {
            const meta = LOCALE_META[code];
            const selected = code === locale;
            return (
              <button key={code} onClick={() => { setLocale(code); setOpen(false); }}
                className="w-full text-left px-3 py-1.5 text-xs flex items-center gap-2 transition-colors"
                style={{ color: selected ? "var(--foreground)" : "var(--text-secondary)", background: selected ? "var(--accent-surface)" : "transparent", fontFamily: "var(--font-mono)" }}
                onMouseEnter={(e) => { if (!selected) e.currentTarget.style.background = "var(--accent-surface)"; }}
                onMouseLeave={(e) => { if (!selected) e.currentTarget.style.background = "transparent"; }}>
                <span className="truncate">{meta.name}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
