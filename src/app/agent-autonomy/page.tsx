"use client";
import { CategoryPage } from "../components";
import { useI18n } from "@/i18n";

export default function Page() {
  const { t } = useI18n();

  const achievements = [
    { name: "Let Him Cook", desc: "Let Hermes run a serious autonomous tool chain in one session", metric: "max tool calls in a single session", tiers: ["Copper: 200", "Silver: 500", "Gold: 1200", "Diamond: 3000", "Olympian: 8000"], tips: t.achievementTips.letHimCook },
    { name: "Autonomous Avalanche", desc: "Accumulate a lifetime avalanche of tool calls across sessions", metric: "lifetime total tool calls", tiers: ["Copper: 1000", "Silver: 3000", "Gold: 8000", "Diamond: 20000", "Olympian: 50000"], tips: t.achievementTips.autonomousAvalanche },
    { name: "Toolchain Maxxer", desc: "Use a wide spread of distinct Hermes tools in one session", metric: "max distinct tools in a single session", tiers: ["Copper: 18", "Silver: 28", "Gold: 45", "Diamond: 70", "Olympian: 100"], tips: t.achievementTips.toolchainMaxxer },
    { name: "Full Send", desc: "Terminal, files, and web/browser all get involved in one run", metric: "terminal≥180 + file≥120 + web/browser≥60 (single session)", tiers: ["Condition: all three thresholds met"], tips: t.achievementTips.fullSend, kind: "multi", requirements: "terminal≥180 + file≥120 + web≥60" },
    { name: "Subagent Commander", desc: "Coordinate delegated agent work", metric: "lifetime delegate_task calls", tiers: ["Copper: 5", "Silver: 40", "Gold: 100", "Diamond: 1000", "Olympian: 5000"], tips: t.achievementTips.subagentCommander },
    { name: "Background Process Enjoyer", desc: "Start or control enough long-running processes", metric: "lifetime process operations", tiers: ["Copper: 300", "Silver: 800", "Gold: 2000", "Diamond: 6000", "Olympian: 15000"], tips: t.achievementTips.backgroundProcess },
    { name: "Cron Necromancer", desc: "Raise scheduled autonomous jobs from the dead", metric: "lifetime cron operations", tiers: ["Copper: 1000", "Silver: 3000", "Gold: 8000", "Diamond: 20000", "Olympian: 50000"], tips: t.achievementTips.cronNecromancer },
  ];

  return <CategoryPage title={t.catNames.autonomy} kicker={t.catKickers.autonomy} desc={t.catDescs.autonomy} achievements={achievements} />;
}
