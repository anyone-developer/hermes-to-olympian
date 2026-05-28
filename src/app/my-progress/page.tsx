"use client";

import { useState, useEffect, useCallback } from "react";
import { useI18n } from "@/i18n";

/* ── types ── */
interface Tier {
  name: string;
  threshold: number;
}
interface Achievement {
  id: string;
  name: string;
  description: string;
  category: string;
  kind: string;
  icon: string;
  secret?: boolean;
  tiers?: Tier[];
  requirements?: { metric: string; gte: number }[];
  threshold_metric?: string;
  unlocked: boolean;
  discovered: boolean;
  state: "unlocked" | "discovered" | "secret";
  tier: string | null;
  progress: number;
  next_tier: string | null;
  next_threshold: number;
  progress_pct: number;
  criteria: string;
  unlocked_at?: number;
  evidence?: { session_id?: string; title?: string; value?: number } | null;
}
interface ApiPayload {
  achievements: Achievement[];
  unlocked_count: number;
  discovered_count: number;
  secret_count: number;
  total_count: number;
  error: string | null;
  generated_at: number;
  is_stale: boolean;
}

const TIER_ORDER = ["Copper", "Silver", "Gold", "Diamond", "Olympian"];
const TIER_CLS: Record<string, string> = {
  Copper: "tier-copper",
  Silver: "tier-silver",
  Gold: "tier-gold",
  Diamond: "tier-diamond",
  Olympian: "tier-olympian",
};

function tierRank(name: string | null): number {
  if (!name) return -1;
  return TIER_ORDER.indexOf(name);
}

/* ── main page ── */
export default function MyProgress() {
  const { t } = useI18n();
  const [baseUrl, setBaseUrl] = useState("");
  const [inputVal, setInputVal] = useState("http://127.0.0.1:9119");
  const [data, setData] = useState<ApiPayload | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<"all" | "close" | "unlocked" | "locked">("close");

  /* restore saved url */
  useEffect(() => {
    const saved = localStorage.getItem("hermes-dashboard-url");
    if (saved) {
      setInputVal(saved);
      setBaseUrl(saved);
    }
  }, []);

  /* auto-fetch when baseUrl is set */
  useEffect(() => {
    if (!baseUrl) return;
    fetchAchievements(baseUrl);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [baseUrl]);

  const fetchAchievements = useCallback(async (url: string) => {
    setLoading(true);
    setError("");
    try {
      // Step 1: extract session token from dashboard HTML
      let token = "";
      try {
        const htmlRes = await fetch(url, { signal: AbortSignal.timeout(5000) });
        if (htmlRes.ok) {
          const html = await htmlRes.text();
          const m = html.match(/__HERMES_SESSION_TOKEN__="([^"]+)"/);
          if (m) token = m[1];
        }
      } catch {
        // ignore — dashboard not reachable from browser
      }

      // Step 2: fetch achievements with token
      const headers: Record<string, string> = {};
      if (token) headers["Authorization"] = `Bearer ${token}`;

      let res: Response;
      try {
        res = await fetch(`${url}/api/plugins/hermes-achievements/achievements`, { headers, signal: AbortSignal.timeout(8000) });
      } catch {
        // CORS blocked — use server-side proxy (token forwarded as header)
        if (token) headers["X-Hermes-Session-Token"] = token;
        delete headers["Authorization"];
        res = await fetch(`/api/plugins/hermes-achievements/achievements?url=${encodeURIComponent(url)}`, { headers });
      }
      if (!res.ok) {
        if (res.status === 401) {
          throw new Error("{t.progress.authError}");
        }
        throw new Error(`HTTP ${res.status} — Confirm Dashboard is running and achievements plugin is enabled`);
      }
      const json: ApiPayload = await res.json();
      setData(json);
      localStorage.setItem("hermes-dashboard-url", url);
      // Save highest tier for homepage highlight
      let highest = -1;
      json.achievements.forEach((a) => {
        const r = tierRank(a.tier);
        if (r > highest) highest = r;
      });
      if (highest >= 0) localStorage.setItem("hermes-highest-tier", String(highest));
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : String(e));
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleConnect = () => {
    setBaseUrl(inputVal.trim());
  };

  /* ── compute recommendations ── */
  const recommendations = data
    ? data.achievements
        .filter((a) => a.state !== "secret" && !a.unlocked && a.progress > 0)
        .map((a) => {
          const remaining = a.next_threshold - a.progress;
          const pct = a.progress_pct;
          return { ...a, remaining, closeness: pct };
        })
        .sort((a, b) => b.closeness - a.closeness)
        .slice(0, 10)
    : [];

  /* recently unlocked */
  const recentlyUnlocked = data
    ? data.achievements
        .filter((a) => a.unlocked && a.unlocked_at)
        .sort((a, b) => (b.unlocked_at || 0) - (a.unlocked_at || 0))
        .slice(0, 5)
    : [];

  /* next tier targets */
  const nextTierTargets = data
    ? (() => {
        // group by current highest tier, find ones close to next
        const byCategory: Record<string, Achievement[]> = {};
        data.achievements
          .filter((a) => a.state !== "secret" && a.tier)
          .forEach((a) => {
            if (!byCategory[a.category]) byCategory[a.category] = [];
            byCategory[a.category].push(a);
          });

        // find achievements where user is at a tier but not maxed
        return data.achievements
          .filter((a) => a.unlocked && a.next_tier && a.progress_pct >= 50)
          .sort((a, b) => b.progress_pct - a.progress_pct)
          .slice(0, 5);
      })()
    : [];

  /* filtered achievements for the full list */
  const filteredAchievements = data
    ? data.achievements
        .filter((a) => {
          if (filter === "unlocked") return a.unlocked;
          if (filter === "locked") return !a.unlocked && a.state !== "secret";
          if (filter === "close") return !a.unlocked && a.state !== "secret" && a.progress_pct >= 20;
          return a.state !== "secret";
        })
        .sort((a, b) => {
          if (filter === "close") return b.progress_pct - a.progress_pct;
          return tierRank(b.tier) - tierRank(a.tier) || b.progress_pct - a.progress_pct;
        })
    : [];

  /* ── render ── */
  return (
    <div className="animate-fade-in">
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-12">
        {/* Hero */}
        <div className="ha-hero p-5 sm:p-6 mb-6">
          <div className="relative">
            <p className="ha-kicker mb-1">{t.progress.kicker}</p>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight" style={{ letterSpacing: "-0.04em" }}>
              {t.progress.title}
            </h1>
            <p className="mt-2" style={{ color: "var(--text-secondary)", fontSize: ".86rem" }}>
              {t.progress.desc}
            </p>
          </div>
        </div>

        {/* Connect */}
        <div className=" p-5 mb-6" style={{ border: "1px solid var(--card-border)", background: "var(--card-bg)" }}>
          <p className="ha-kicker mb-3">{t.progress.dashboardConnection}</p>
          <div className="flex gap-2 flex-col sm:flex-row">
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleConnect()}
              placeholder="http://127.0.0.1:9119"
              className="flex-1 px-3 py-2 text-sm outline-none"
              style={{
                background: "rgba(0,0,0,.3)",
                border: "1px solid var(--card-border)",
                color: "var(--foreground)",
                fontFamily: "var(--font-mono)",
              }}
            />
            <button
              onClick={handleConnect}
              disabled={loading}
              className="ha-tier-badge tier-diamond px-5 py-2 cursor-pointer disabled:opacity-50"
              style={{ fontSize: ".78rem" }}
            >
              {loading ? t.progress.connecting : t.progress.connect}
            </button>
          </div>
          <p className="mt-3 text-xs" style={{ color: "var(--muted)", lineHeight: "1.6" }}>
            ⚠ 支持两种连接方式：<br/>
            ① 将<a href="https://github.com/anyone-developer/hermes-to-olympian" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-secondary)", textDecoration: "underline" }}>本项目</a>与 Hermes Dashboard 部署在同一服务器，通过服务端代理访问；<br/>
            ② 将 Dashboard 暴露到公网（ngrok / Cloudflare Tunnel），浏览器直连。公网托管页面无法直接访问 localhost。
          </p>
          {error && (
            <div className="mt-3 p-3 text-xs" style={{ border: "1px solid #fb2c36", background: "color-mix(in srgb, #fb2c36 8%, transparent)", color: "#fecaca" }}>
              {error}
            </div>
          )}
          {data && (
            <div className="mt-3 flex items-center gap-2">
              <span className="ha-scan-pulse" style={{ width: ".5rem", height: ".5rem" }}></span>
              <span className="text-xs" style={{ color: "var(--tier-diamond)" }}>{t.progress.connected} · {data.total_count} {t.progress.achievements} · {t.progress.updated} {new Date(data.generated_at * 1000).toLocaleTimeString()}</span>
              {data.is_stale && <span className="text-xs" style={{ color: "var(--tier-gold)" }}>({t.progress.stale})</span>}
            </div>
          )}
        </div>

        {/* Stats */}
        {data && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {[
              { label: t.stats.unlocked, value: data.unlocked_count, color: "var(--tier-gold)" },
              { label: t.stats.discovered, value: data.discovered_count, color: "var(--tier-diamond)" },
              { label: t.stats.secret, value: data.secret_count, color: "var(--muted)" },
              { label: t.stats.total, value: data.total_count, color: "var(--foreground)" },
            ].map((s) => (
              <div key={s.label} className=" p-4" style={{ border: "1px solid var(--card-border)", background: "var(--card-bg)" }}>
                <div className="ha-stat-label">{s.label}</div>
                <div className="ha-stat-value" style={{ color: s.color }}>{s.value}</div>
              </div>
            ))}
          </div>
        )}

        {/* Completion bar */}
        {data && (
          <div className=" p-4 mb-6" style={{ border: "1px solid var(--card-border)", background: "var(--card-bg)" }}>
            <div className="flex items-center justify-between mb-2">
              <span className="ha-kicker">{t.progress.overallCompletion}</span>
              <span className="ha-kicker" style={{ color: "var(--tier-gold)" }}>
                {Math.round((data.unlocked_count / data.total_count) * 100)}%
              </span>
            </div>
            <div className="ha-progress-track" style={{ height: ".6rem" }}>
              <div
                className="ha-progress-fill"
                style={{
                  width: `${(data.unlocked_count / data.total_count) * 100}%`,
                  background: "linear-gradient(90deg, var(--tier-copper), var(--tier-silver), var(--tier-gold), var(--tier-diamond), var(--tier-olympian))",
                }}
              />
            </div>
            <div className="flex justify-between mt-2">
              {TIER_ORDER.map((tier, i) => {
                const count = data.achievements.filter((a) => a.tier === tier).length;
                // Checkpoint percentages: evenly spaced across the bar
                const checkpoints = [0, 20, 40, 60, 80];
                const pct = (data.unlocked_count / data.total_count) * 100;
                const isActive = pct >= checkpoints[i];
                return (
                  <span
                    key={tier}
                    className={`ha-tier-step ${TIER_CLS[tier]}`}
                    style={{
                      fontSize: ".6rem",
                      padding: ".2rem .35rem",
                      opacity: isActive ? 1 : 0.4,
                      ...(isActive ? {
                        border: "1px solid var(--ha-tier)",
                        background: "color-mix(in srgb, var(--ha-tier) 18%, transparent)",
                      } : {}),
                    }}
                  >
                    <i></i> {count}
                  </span>
                );
              })}
            </div>
          </div>
        )}

        {/* Tier Progression — current level */}
        {data && (
          <TierProgression achievements={data.achievements} tiers={t.tiers} currentTierLabel={t.progress.currentTier} tierProgressionLabel={t.progress.tierProgression} />
        )}

        {/* Recently Unlocked */}
        {data && recentlyUnlocked.length > 0 && (
          <div className="mb-6">
            <p className="ha-kicker mb-3">recently unlocked</p>
            <div className="flex flex-wrap gap-2">
              {recentlyUnlocked.map((a) => (
                <div
                  key={a.id}
                  className={`ha-tier-step ${TIER_CLS[a.tier || "Copper"]}`}
                  style={{
                    fontSize: ".7rem",
                    border: "1px solid var(--ha-tier)",
                    background: "color-mix(in srgb, var(--ha-tier) 18%, transparent)",
                    boxShadow: `0 0 12px color-mix(in srgb, var(--ha-tier) 35%, transparent)`,
                  }}
                >
                  <i></i> {a.name} · {a.tier}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Next Tier Targets — almost there! */}
        {data && nextTierTargets.length > 0 && (
          <div className="mb-6">
            <p className="ha-kicker mb-3">{t.progress.almostThere}</p>
            <div className="space-y-2">
              {nextTierTargets.map((a) => (
                <div key={a.id} className="ha-card" style={{ ["--ha-tier" as string]: "var(--tier-gold)" }}>
                  <div className="p-4 flex items-center gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-bold" style={{ color: "var(--foreground)" }}>{a.name}</span>
                        <span className={`ha-tier-badge ${TIER_CLS[a.tier || "Copper"]}`}>{a.tier}</span>
                        <span style={{ color: "var(--muted)", fontSize: ".7rem" }}>→</span>
                        <span className={`ha-tier-badge ${TIER_CLS[a.next_tier || "Silver"]}`}>{a.next_tier}</span>
                      </div>
                      <div className="ha-progress-track mt-2">
                        <div className="ha-progress-fill" style={{ width: `${a.progress_pct}%` }} />
                      </div>
                      <div className="flex justify-between mt-1">
                        <span className="text-xs" style={{ color: "var(--muted)", fontFamily: "var(--font-mono)" }}>{a.progress.toLocaleString()}</span>
                        <span className="text-xs" style={{ color: "var(--text-secondary)", fontFamily: "var(--font-mono)" }}>{a.next_threshold.toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold" style={{ color: "var(--tier-gold)" }}>{a.progress_pct}%</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recommendations — what to do next */}
        {data && recommendations.length > 0 && (
          <div className="mb-6">
            <p className="ha-kicker mb-3">{t.progress.recommended}</p>
            <div className="space-y-2">
              {recommendations.map((a, i) => (
                <div key={a.id} className="ha-card" style={{ ["--ha-tier" as string]: "var(--tier-diamond)" }}>
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span style={{ color: "var(--tier-diamond)", fontFamily: "var(--font-mono)", fontSize: ".65rem" }}>#{i + 1}</span>
                          <span className="text-sm font-bold" style={{ color: "var(--foreground)" }}>{a.name}</span>
                          {a.tier && <span className={`ha-tier-badge ${TIER_CLS[a.tier]}`}>{a.tier}</span>}
                          {a.next_tier && (
                            <>
                              <span style={{ color: "var(--muted)", fontSize: ".6rem" }}>→</span>
                              <span className={`ha-tier-badge ${TIER_CLS[a.next_tier]}`}>{a.next_tier}</span>
                            </>
                          )}
                        </div>
                        <p className="text-xs mb-2" style={{ color: "var(--text-secondary)" }}>{a.description}</p>
                        <div className="ha-progress-track">
                          <div className="ha-progress-fill" style={{ width: `${a.progress_pct}%` }} />
                        </div>
                        <div className="flex justify-between mt-1">
                          <span className="text-xs" style={{ color: "var(--muted)", fontFamily: "var(--font-mono)" }}>
                            {a.progress.toLocaleString()} / {a.next_threshold.toLocaleString()}
                          </span>
                          <span className="text-xs" style={{ color: "var(--text-secondary)", fontFamily: "var(--font-mono)" }}>
                            {a.remaining.toLocaleString()} {t.common.remaining}
                          </span>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-xl font-bold" style={{ color: "var(--tier-diamond)" }}>{a.progress_pct}%</div>
                      </div>
                    </div>
                    {/* Personalized tip based on the metric */}
                    <div className="mt-3 p-3" style={{ background: "rgba(0,0,0,.2)", border: "1px solid var(--card-border)" }}>
                      <p className="text-xs" style={{ color: "var(--tier-diamond)", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: ".08em", marginBottom: ".3rem" }}>
                        {t.common.howToAdvance}
                                      </p>
                      <p className="text-xs" style={{ color: "var(--text-secondary)", lineHeight: "1.5" }}>
                        {getAdvice(a, t.progress.adviceMap)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Full achievement list with filter */}
        {data && (
          <div>
            <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
              <p className="ha-kicker">{t.progress.allAchievements}</p>
              <div className="flex gap-1.5">
                {[
                  { key: "close" as const, label: t.progress.close },
                  { key: "unlocked" as const, label: t.stats.unlocked },
                  { key: "locked" as const, label: t.progress.inProgress },
                  { key: "all" as const, label: t.progress.all },
                ].map((f) => (
                  <button
                    key={f.key}
                    onClick={() => setFilter(f.key)}
                    className={`ha-tier-badge cursor-pointer ${filter === f.key ? "tier-diamond" : ""}`}
                    style={{ opacity: filter === f.key ? 1 : 0.6 }}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              {filteredAchievements.map((a) => (
                <div key={a.id} className={`ha-card ${a.unlocked ? TIER_CLS[a.tier || "Copper"] : ""}`} style={{ opacity: a.unlocked ? 1 : 0.85 }}>
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-bold" style={{ color: a.unlocked ? "var(--foreground)" : "var(--text-secondary)" }}>{a.name}</span>
                      {a.tier && <span className={`ha-tier-badge ${TIER_CLS[a.tier]}`}>{a.tier}</span>}
                      {!a.unlocked && a.state !== "secret" && a.next_tier && (
                        <>
                          <span style={{ color: "var(--muted)", fontSize: ".6rem" }}>→</span>
                          <span className={`ha-tier-badge ${TIER_CLS[a.next_tier]}`}>{a.next_tier}</span>
                        </>
                      )}
                      {a.unlocked && <span style={{ color: "var(--tier-gold)", fontSize: ".65rem" }}>✓</span>}
                    </div>
                    <p className="text-xs mb-2" style={{ color: "var(--text-secondary)" }}>{a.description}</p>
                    {!a.unlocked && (
                      <>
                        <div className="ha-progress-track">
                          <div className="ha-progress-fill" style={{ width: `${a.progress_pct}%` }} />
                        </div>
                        <div className="flex justify-between mt-1">
                          <span className="text-xs" style={{ color: "var(--muted)", fontFamily: "var(--font-mono)" }}>{a.progress.toLocaleString()}</span>
                          <span className="text-xs" style={{ color: "var(--text-secondary)", fontFamily: "var(--font-mono)" }}>{a.progress_pct}%</span>
                        </div>
                      </>
                    )}
                    {a.evidence?.title && (
                      <p className="text-xs mt-1" style={{ color: "var(--muted)", fontFamily: "var(--font-mono)" }}>
                        evidence: {a.evidence.title}
                      </p>
                    )}
                  </div>
                </div>
              ))}
              {filteredAchievements.length === 0 && (
                <div className=" p-6 text-center" style={{ border: "1px dashed var(--card-border)" }}>
                  <p style={{ color: "var(--muted)", fontSize: ".86rem" }}>{t.progress.noMatch}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Not connected state */}
        {!data && !loading && !error && (
          <div className=" p-8 text-center" style={{ border: "1px dashed var(--card-border)" }}>
            <div className="text-3xl mb-3">◈</div>
            <p className="text-sm mb-2" style={{ color: "var(--foreground)" }}>{t.progress.notConnected}</p>
            <p className="text-xs" style={{ color: "var(--text-secondary)", maxWidth: "28rem", margin: "0 auto", lineHeight: "1.5" }}>
              {t.progress.notConnectedDesc}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

/* ── Tier Progression component ── */
function TierProgression({ achievements, tiers, currentTierLabel, tierProgressionLabel }: { achievements: Achievement[]; tiers: { title: string; copper: string; silver: string; gold: string; diamond: string; olympian: string }; currentTierLabel: string; tierProgressionLabel: string }) {
  // Calculate highest tier achieved
  let highestRank = -1;
  achievements.forEach((a) => {
    const rank = tierRank(a.tier);
    if (rank > highestRank) highestRank = rank;
  });

  const tierNames = [tiers.copper, tiers.silver, tiers.gold, tiers.diamond, tiers.olympian];

  // Count achievements per tier
  const tierCounts: Record<string, number> = {};
  TIER_ORDER.forEach((t) => { tierCounts[t] = 0; });
  achievements.forEach((a) => {
    if (a.tier && tierCounts[a.tier] !== undefined) tierCounts[a.tier]++;
  });

  return (
    <div className="mb-6">
      <p className="ha-kicker mb-3">{tierProgressionLabel}</p>
      <div className="p-4" style={{ border: "1px solid var(--card-border)", background: "var(--card-bg)" }}>
        {/* Current tier label */}
        {highestRank >= 0 && (
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs" style={{ color: "var(--text-secondary)", fontFamily: "var(--font-mono)" }}>{currentTierLabel}</span>
            <span className={`ha-tier-badge ${TIER_CLS[TIER_ORDER[highestRank]]}`}>{tierNames[highestRank]}</span>
          </div>
        )}

        {/* Tier progression bar */}
        <div className="flex items-stretch gap-1.5">
          {TIER_ORDER.map((tier, i) => {
            const isActive = i <= highestRank;
            const isCurrent = i === highestRank;
            const cls = TIER_CLS[tier];
            return (
              <div
                key={tier}
                className={`flex-1 flex flex-col items-center gap-1.5 p-2.5 transition-all ${isActive ? cls : ""}`}
                style={{
                  border: `1px solid ${isActive ? `var(--${cls})` : "var(--card-border)"}`,
                  background: isActive
                    ? `color-mix(in srgb, var(--${cls}) 15%, transparent)`
                    : "rgba(0,0,0,.15)",
                  opacity: isActive ? 1 : 0.4,
                  boxShadow: isCurrent ? `0 0 12px color-mix(in srgb, var(--${cls}) 30%, transparent)` : "none",
                }}
              >
                <span
                  className="inline-block"
                  style={{
                    width: ".55rem",
                    height: ".55rem",
                    background: isActive ? `var(--${cls})` : "var(--muted)",
                  }}
                />
                <span
                  className="text-xs font-bold"
                  style={{
                    color: isActive ? `var(--${cls})` : "var(--muted)",
                    fontFamily: "var(--font-mono)",
                    textTransform: "uppercase",
                    letterSpacing: ".06em",
                    fontSize: ".65rem",
                  }}
                >
                  {tierNames[i]}
                </span>
                <span
                  className="text-xs"
                  style={{
                    color: isActive ? `var(--${cls})` : "var(--muted)",
                    fontFamily: "var(--font-mono)",
                    fontSize: ".6rem",
                  }}
                >
                  {tierCounts[tier]}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ── personalized advice generator ── */
function getAdvice(a: Achievement, adviceMap: Record<string, string>): string {
  const metric = a.threshold_metric || "";
  if (adviceMap[metric]) return adviceMap[metric];
  if (a.kind === "multi_condition" || a.kind === "multi") {
    return `Multi-condition achievement. Check each metric in requirements. Current progress: ${a.progress_pct}%.`;
  }
  return `Metric ${metric.replace(/_/g, " ")} needs ${a.next_threshold - a.progress} more to reach next tier. Keep using Hermes.`;
}
