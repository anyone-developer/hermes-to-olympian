"use client";
import { useState } from "react";
import { useI18n } from "@/i18n";

export interface Achievement {
  name: string;
  desc: string;
  metric: string;
  tiers: string[];
  tips: string[];
  secret?: boolean;
  kind?: string;
  requirements?: string;
}

function tierClass(name: string): string {
  const map: Record<string, string> = { "Copper": "tier-copper", "Silver": "tier-silver", "Gold": "tier-gold", "Diamond": "tier-diamond", "Olympian": "tier-olympian" };
  return map[name] || "";
}

function firstTier(tiers: string[]): string {
  if (!tiers.length) return "tier-copper";
  return tierClass(tiers[0].split(": ")[0].trim()) || "tier-copper";
}

export function AchievementCard({ a }: { a: Achievement }) {
  const [open, setOpen] = useState(false);
  const { t } = useI18n();
  const isMulti = a.kind === "multi" || a.kind === "multi_condition";

  return (
    <div className={`ha-card ${firstTier(a.tiers)}`}>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <div className="min-w-0">
            <h2 className="text-sm sm:text-base font-bold tracking-tight" style={{ color: "var(--foreground)" }}>
              {a.name}
              {a.secret && <span style={{ opacity: 0.5, fontSize: ".7rem", marginLeft: ".4rem", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: ".08em" }}>{t.common.secret}</span>}
            </h2>
            <p className="text-xs mt-1" style={{ color: "var(--text-secondary)", lineHeight: "1.45" }}>{a.desc}</p>
          </div>
        </div>
        <div className="ha-kicker mb-3" style={{ fontSize: ".62rem" }}>
          {t.common.metric}: {a.metric}
        </div>
        {!isMulti && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {a.tiers.map((t2) => {
              const parts = t2.split(": ");
              return <span key={t2} className={`ha-tier-badge ${tierClass(parts[0])}`}>{t2.replace("Copper", t.tiers.copper).replace("Silver", t.tiers.silver).replace("Gold", t.tiers.gold).replace("Diamond", t.tiers.diamond).replace("Olympian", t.tiers.olympian)}</span>;
            })}
          </div>
        )}
        {isMulti && <div className="mb-3"><span className="ha-tier-badge tier-diamond">{a.requirements || t.common.condition}</span></div>}
        <div className="cursor-pointer select-none" style={{ border: "1px solid color-mix(in srgb, var(--card-border) 60%, transparent)", background: "rgba(0,0,0,.15)" }} onClick={() => setOpen(!open)}>
          <div className="px-3 py-2 flex items-center justify-between" style={{ color: "var(--tier-diamond)", textTransform: "uppercase", letterSpacing: ".1em", fontSize: ".62rem", fontFamily: "var(--font-mono)" }}>
            <span>{t.common.unlockTips}</span>
            <span style={{ transform: open ? "rotate(180deg)" : "rotate(0)", transition: "transform .15s" }}>▾</span>
          </div>
          {open && (
            <div className="px-3 pb-3" style={{ borderTop: "1px solid var(--card-border)" }}>
              <ul className="text-xs space-y-1 pt-2" style={{ color: "color-mix(in srgb, var(--foreground) 78%, var(--text-secondary))", lineHeight: "1.5" }}>
                {a.tips.map((tip, i) => <li key={i}>· {tip}</li>)}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function CategoryPage({ title, kicker, desc, tipText, tipColor, achievements }: {
  title: string; kicker: string; desc: string; tipText?: string; tipColor?: string; achievements: Achievement[];
}) {
  return (
    <div className="animate-fade-in">
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-12">
        <div className="ha-hero p-5 sm:p-6 mb-6">
          <div className="relative">
            <p className="ha-kicker mb-1">{kicker}</p>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight" style={{ letterSpacing: "-0.04em" }}>{title}</h1>
            <p className="mt-2" style={{ color: "var(--text-secondary)", fontSize: ".86rem", lineHeight: "1.5" }}>{desc}</p>
          </div>
        </div>
        {tipText && tipColor && (
          <div className=" p-4 mb-6" style={{ border: `1px solid color-mix(in srgb, var(--tier-${tipColor}) 35%, var(--card-border))`, background: `color-mix(in srgb, var(--tier-${tipColor}) 5%, transparent)` }}>
            <p style={{ color: `var(--tier-${tipColor})`, fontSize: ".82rem" }}>{tipText}</p>
          </div>
        )}
        <div className="space-y-3">
          {achievements.map((a) => <AchievementCard key={a.name} a={a} />)}
        </div>
      </section>
    </div>
  );
}
