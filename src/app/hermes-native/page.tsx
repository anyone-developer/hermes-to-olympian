"use client";
import { CategoryPage } from "../components";
import { useI18n } from "@/i18n";

export default function Page() {
  const { t } = useI18n();

  const achievements = [
    { name: "Skillsmith", desc: "Work with Hermes skills enough to leave fingerprints", metric: "skill-related events (tool + text mentions)", tiers: ["Copper: 5000", "Silver: 15000", "Gold: 40000", "Diamond: 100000", "Olympian: 250000"], tips: t.achievementTips.skillsmith },
    { name: "Skill Issue? Skill Created.", desc: "Create or patch durable procedures instead of repeating yourself", metric: "skill_manage operations", tiers: ["Copper: 25", "Silver: 75", "Gold: 200", "Diamond: 600", "Olympian: 1500"], tips: t.achievementTips.skillIssueCreated },
    { name: "Memory Keeper", desc: "Persist durable knowledge with memory", metric: "memory tool events", tiers: ["Copper: 100", "Silver: 300", "Gold: 1000", "Diamond: 3000", "Olympian: 8000"], tips: t.achievementTips.memoryKeeper },
    { name: "Memory Palace", desc: "Build a serious durable-memory trail", metric: "memory write events", tiers: ["Copper: 100", "Silver: 300", "Gold: 1000", "Diamond: 3000", "Olympian: 8000"], tips: t.achievementTips.memoryPalace },
    { name: "Context Dragon", desc: "Brush against compression, huge context, or token pressure repeatedly", metric: "context/compression/token events", tiers: ["Copper: 5000", "Silver: 15000", "Gold: 40000", "Diamond: 100000", "Olympian: 250000"], tips: t.achievementTips.contextDragon },
    { name: "Gateway Dweller", desc: "Live through gateway-connected Hermes workflows", metric: "gateway/platform activity events", tiers: ["Copper: 5000", "Silver: 15000", "Gold: 40000", "Diamond: 100000", "Olympian: 250000"], tips: t.achievementTips.gatewayDweller },
    { name: "Plugin Goblin", desc: "Use or develop plugins enough that the dashboard notices", metric: "plugin activity events", tiers: ["Copper: 1000", "Silver: 3000", "Gold: 8000", "Diamond: 20000", "Olympian: 50000"], tips: t.achievementTips.pluginGoblin },
    { name: "Rollback Wizard", desc: "Invoke rollback/checkpoint recovery magic", metric: "rollback/checkpoint events", tiers: ["Copper: 500", "Silver: 1500", "Gold: 4000", "Diamond: 10000", "Olympian: 25000"], tips: t.achievementTips.rollbackWizard, secret: true },
    { name: "Toolset Cartographer", desc: "Navigate Hermes toolsets deliberately", metric: "toolset events", tiers: ["Copper: 20", "Silver: 60", "Gold: 200", "Diamond: 600", "Olympian: 1500"], tips: t.achievementTips.toolsetCartographer },
    { name: "Config Surgeon", desc: "Operate on real config files, manifests, env files", metric: "config/env/manifest activity", tiers: ["Copper: 100", "Silver: 300", "Gold: 1000", "Diamond: 3000", "Olympian: 10000"], tips: t.achievementTips.configSurgeon },
  ];

  return <CategoryPage title={t.catNames.native} kicker={t.catKickers.native} desc={t.catDescs.native} tipText={t.catTipTexts.native} tipColor={t.catTipColors.native} achievements={achievements} />;
}
