"use client";
import { useI18n } from "@/i18n";

const PRIO_ROWS = [
  { stars: "★★★", key: "letHimCook", reasonKey: "prioReason1" },
  { stars: "★★★", key: "toolchainMaxxer", reasonKey: "prioReason2" },
  { stars: "★★★", key: "memoryKeeper", reasonKey: "prioReason3" },
  { stars: "★★★", key: "skillsmith", reasonKey: "prioReason4" },
  { stars: "★★", key: "marathonOperator", reasonKey: "prioReason5" },
  { stars: "★★", key: "fiveModelFlight", reasonKey: "prioReason6" },
  { stars: "★★", key: "providerPolyglot", reasonKey: "prioReason7" },
  { stars: "★", key: "openWeightsPilgrim", reasonKey: "prioReason8" },
  { stars: "★", key: "port3000Taken", reasonKey: "prioReason9" },
];

const ACHIEVEMENT_NAMES: Record<string, Record<string, string>> = {
  en: {
    letHimCook: "Let Him Cook", toolchainMaxxer: "Toolchain Maxxer", memoryKeeper: "Memory Keeper",
    skillsmith: "Skillsmith", marathonOperator: "Marathon Operator", fiveModelFlight: "Five-Model Flight",
    providerPolyglot: "Provider Polyglot", openWeightsPilgrim: "Open Weights Pilgrim", port3000Taken: "Port 3000 Is Taken",
  },
  zh: {
    letHimCook: "Let Him Cook", toolchainMaxxer: "Toolchain Maxxer", memoryKeeper: "Memory Keeper",
    skillsmith: "Skillsmith", marathonOperator: "Marathon Operator", fiveModelFlight: "Five-Model Flight",
    providerPolyglot: "Provider Polyglot", openWeightsPilgrim: "Open Weights Pilgrim", port3000Taken: "Port 3000 Is Taken",
  },
};

export default function Speedrun() {
  const { t, locale } = useI18n();
  const names = ACHIEVEMENT_NAMES[locale] || ACHIEVEMENT_NAMES.en;
  const reasons = t.speedrun as Record<string, string>;

  return (
    <div className="animate-fade-in">
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-12">
        <div className="ha-hero p-5 sm:p-6 mb-6">
          <div className="relative">
            <p className="ha-kicker mb-1">{t.speedrun.kicker}</p>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight" style={{ letterSpacing: "-0.04em" }}>{t.speedrun.title}</h1>
            <p className="mt-2" style={{ color: "var(--text-secondary)", fontSize: ".86rem", lineHeight: "1.5" }}>{t.speedrun.desc}</p>
          </div>
        </div>

        {/* Step 1 */}
        <p className="ha-kicker mb-3">{t.speedrun.step1Label}</p>
        <div className="p-5 mb-4" style={{ border: "1px solid var(--card-border)", background: "var(--card-bg)" }}>
          <h3 className="text-sm font-bold mb-3" style={{ color: "var(--tier-diamond)" }}>{t.speedrun.step1}</h3>
          <p className="text-xs mb-3" style={{ color: "var(--text-secondary)" }}>{t.speedrun.step1Desc}</p>
          <pre className="p-3 text-xs" style={{ background: "rgba(0,0,0,.3)", border: "1px solid var(--card-border)", color: "var(--text-secondary)", overflow: "auto", whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
{`hermes tools
# or enable one by one:
hermes tools enable web
hermes tools enable browser
hermes tools enable terminal
hermes tools enable file
hermes tools enable vision
hermes tools enable tts
hermes tools enable skills
hermes tools enable memory
hermes tools enable delegation
hermes tools enable cronjob`}
          </pre>
        </div>

        {/* Step 2 */}
        <p className="ha-kicker mb-3">{t.speedrun.step2Label}</p>
        <div className="p-5 mb-4" style={{ border: "1px solid var(--card-border)", background: "var(--card-bg)" }}>
          <h3 className="text-sm font-bold mb-3" style={{ color: "var(--tier-gold)" }}>{t.speedrun.step2}</h3>
          <p className="text-xs mb-3" style={{ color: "var(--text-secondary)" }}>{t.speedrun.step2Desc}</p>
          <pre className="p-3 text-xs" style={{ background: "rgba(0,0,0,.3)", border: "1px solid var(--card-border)", color: "var(--text-secondary)", overflow: "auto", whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
{`# ~/.hermes/.env
OPENROUTER_API_KEY=sk-or-...
ANTHROPIC_API_KEY=sk-ant-...
GOOGLE_API_KEY=AIza...
DEEPSEEK_API_KEY=sk-...

hermes chat -m anthropic/claude-sonnet-4 "hello"
hermes chat -m google/gemini-2.5-pro "hello"`}
          </pre>
        </div>

        {/* Step 3 */}
        <p className="ha-kicker mb-3">{t.speedrun.step3Label}</p>
        <div className="ha-card tier-gold p-5 mb-6">
          <h3 className="text-sm font-bold mb-2" style={{ color: "var(--tier-gold)" }}>{t.speedrun.step3}</h3>
          <p className="text-xs mb-3" style={{ color: "var(--text-secondary)", lineHeight: "1.5" }}>{t.speedrun.step3Desc}</p>
          <pre className="p-3 text-xs" style={{ background: "rgba(0,0,0,.3)", border: "1px solid var(--card-border)", color: "var(--text-secondary)", overflow: "auto", whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
            {t.speedrun.promptExample}
          </pre>
        </div>

        {/* Priority Table */}
        <p className="ha-kicker mb-3">{t.speedrun.priorityRanking}</p>
        <div style={{ border: "1px solid var(--card-border)", overflow: "hidden" }}>
          <div className="table-wrap">
            <table className="w-full text-xs" style={{ borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid var(--card-border)", background: "var(--card-bg)" }}>
                  <th className="text-left p-3 ha-kicker">{t.speedrun.prio}</th>
                  <th className="text-left p-3 ha-kicker">{t.speedrun.achievement}</th>
                  <th className="text-left p-3 ha-kicker">{t.speedrun.why}</th>
                </tr>
              </thead>
              <tbody>
                {PRIO_ROWS.map((row, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid var(--card-border)" }}>
                    <td className="p-3" style={{ color: "var(--tier-gold)" }}>{row.stars}</td>
                    <td className="p-3 font-medium" style={{ color: "var(--foreground)" }}>{names[row.key] || row.key}</td>
                    <td className="p-3" style={{ color: "var(--text-secondary)" }}>{reasons[row.reasonKey] || row.reasonKey}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
