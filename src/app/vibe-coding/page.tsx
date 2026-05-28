"use client";
import { CategoryPage } from "../components";
import { useI18n } from "@/i18n";

export default function Page() {
  const { t } = useI18n();

  const achievements = [
    { name: "This Was Supposed To Be Quick", desc: "A tiny ask becomes an entire expedition", metric: "max messages in a single session", tiers: ["Copper: 300", "Silver: 600", "Gold: 1200", "Diamond: 2500", "Olympian: 6000"], tips: t.achievementTips.supposedToBeQuick },
    { name: "One More Small Change", desc: "Make enough file edits in one session to invalidate 'small change'", metric: "max file tool calls in a single session", tiers: ["Copper: 150", "Silver: 400", "Gold: 1000", "Diamond: 3000", "Olympian: 8000"], tips: t.achievementTips.oneMoreSmallChange },
    { name: "Vibe Architect", desc: "Touch a broad surface area in one project session", metric: "max files touched in a single session", tiers: ["Copper: 300", "Silver: 700", "Gold: 1500", "Diamond: 4000", "Olympian: 10000"], tips: t.achievementTips.vibeArchitect },
    { name: "Pixel Goblin", desc: "Sustained frontend, CSS, SVG, or visual tuning", metric: "frontend activity events", tiers: ["Copper: 20000", "Silver: 50000", "Gold: 120000", "Diamond: 300000", "Olympian: 800000"], tips: t.achievementTips.pixelGoblin },
    { name: "Ship First, Ask Later", desc: "Git activity after a serious tool chain", metric: "git_events≥50 + tool_calls≥500", tiers: ["Condition: both thresholds met"], tips: t.achievementTips.shipFirstAskLater, kind: "multi", requirements: "git_events≥50 + max_tool_calls≥500" },
    { name: "CSS Exorcist", desc: "Cast repeated styling demons out of the interface", metric: "CSS/styling activity events", tiers: ["Copper: 10000", "Silver: 30000", "Gold: 80000", "Diamond: 200000", "Olympian: 500000"], tips: t.achievementTips.cssExorcist },
    { name: "One Character Fix", desc: "A tiny edit after a pile of errors. Painful. Beautiful.", metric: "tiny_patch≥5 + total_errors≥4000", tiers: ["Condition: both thresholds met"], tips: t.achievementTips.oneCharacterFix, kind: "multi", requirements: "tiny_patch_after_errors≥5 + total_errors≥4000", secret: true },
    { name: "Rebase Acrobat", desc: "Handle real git history surgery: rebase, conflict, merge", metric: "git history operations", tiers: ["Copper: 10", "Silver: 30", "Gold: 100", "Diamond: 300", "Olympian: 800"], tips: t.achievementTips.rebaseAcrobat },
  ];

  return <CategoryPage title={t.catNames.vibeCoding} kicker={t.catKickers.vibeCoding} desc={t.catDescs.vibeCoding} achievements={achievements} />;
}
