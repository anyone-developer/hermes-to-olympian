"use client";
import { CategoryPage } from "../components";
import { useI18n } from "@/i18n";

export default function Page() {
  const { t } = useI18n();

  const achievements = [
    { name: "Five-Model Flight", desc: "Try at least five distinct LLMs instead of marrying the first one", metric: "distinct model names in session metadata", tiers: ["Copper: 5", "Silver: 10", "Gold: 20", "Diamond: 40", "Olympian: 80"], tips: t.achievementTips.fiveModelFlight },
    { name: "Provider Polyglot", desc: "Use models from multiple providers across history", metric: "distinct model providers", tiers: ["Copper: 2", "Silver: 3", "Gold: 5", "Diamond: 8", "Olympian: 12"], tips: t.achievementTips.providerPolyglot },
    { name: "Open Weights Pilgrim", desc: "Chat with local/open-weight models through Hermes", metric: "sessions with local/open-weight model", tiers: ["Copper: 1", "Silver: 3", "Gold: 10", "Diamond: 30", "Olympian: 100"], tips: t.achievementTips.openWeightsPilgrim },
    { name: "Multi-Model Mage", desc: "Use a real spread of distinct model names", metric: "distinct model names total", tiers: ["Copper: 10", "Silver: 20", "Gold: 40", "Diamond: 80", "Olympian: 160"], tips: t.achievementTips.multiModelMage },
    { name: "Claude Confidant", desc: "Bring Claude-flavored reasoning into the workflow repeatedly", metric: "Claude/Anthropic model mentions", tiers: ["Copper: 50", "Silver: 150", "Gold: 500", "Diamond: 1500", "Olympian: 4000"], tips: t.achievementTips.claudeConfidant },
    { name: "Gemini Cartographer", desc: "Map enough Gemini-related workflows to know the terrain", metric: "Gemini/Google model mentions", tiers: ["Copper: 50", "Silver: 150", "Gold: 500", "Diamond: 1500", "Olympian: 4000"], tips: t.achievementTips.geminiCartographer },
    { name: "Model Hopper", desc: "Switch or inspect providers/models enough to count as a habit", metric: "model/provider activity events", tiers: ["Copper: 10000", "Silver: 30000", "Gold: 80000", "Diamond: 200000", "Olympian: 500000"], tips: t.achievementTips.modelHopper },
    { name: "OpenRouter Enjoyer", desc: "Route model work through OpenRouter repeatedly", metric: "OpenRouter mentions", tiers: ["Copper: 250", "Silver: 750", "Gold: 2000", "Diamond: 6000", "Olympian: 15000"], tips: t.achievementTips.openRouterEnjoyer },
    { name: "Codex Conjurer", desc: "Summon Codex-flavored assistance often enough for a ritual", metric: "Codex mentions", tiers: ["Copper: 500", "Silver: 1500", "Gold: 4000", "Diamond: 10000", "Olympian: 25000"], tips: t.achievementTips.codexConjurer },
    { name: "Model Sommelier", desc: "Taste enough model/provider conversations to develop preferences", metric: "model/provider events", tiers: ["Copper: 250", "Silver: 750", "Gold: 2000", "Diamond: 6000", "Olympian: 15000"], tips: t.achievementTips.modelSommelier },
  ];

  return <CategoryPage title={t.catNames.models} kicker={t.catKickers.models} desc={t.catDescs.models} tipText={t.catTipTexts.models} tipColor={t.catTipColors.models} achievements={achievements} />;
}
