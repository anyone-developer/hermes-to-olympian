"use client";
import { CategoryPage } from "../components";
import { useI18n } from "@/i18n";

export default function Page() {
  const { t } = useI18n();

  const achievements = [
    { name: "Rabbit Hole Certified", desc: "Search or extract enough web content to qualify as a research spiral", metric: "lifetime web_search/web_extract calls", tiers: ["Copper: 400", "Silver: 1200", "Gold: 3000", "Diamond: 8000", "Olympian: 20000"], tips: t.achievementTips.rabbitHole },
    { name: "Citation Goblin", desc: "Extract enough web pages to become a tiny librarian", metric: "lifetime web_extract calls", tiers: ["Copper: 100", "Silver: 300", "Gold: 1000", "Diamond: 3000", "Olympian: 8000"], tips: t.achievementTips.citationGoblin },
    { name: "Docs Archaeologist", desc: "Dig through documentation sources over and over", metric: "docs/README/documentation events", tiers: ["Copper: 5000", "Silver: 15000", "Gold: 40000", "Diamond: 100000", "Olympian: 250000"], tips: t.achievementTips.docsArchaeologist },
    { name: "Browser Possession", desc: "Possess a browser through automation repeatedly", metric: "browser automation calls", tiers: ["Copper: 75", "Silver: 200", "Gold: 600", "Diamond: 1500", "Olympian: 4000"], tips: t.achievementTips.browserPossession },
  ];

  return <CategoryPage title={t.catNames.research} kicker={t.catKickers.research} desc={t.catDescs.research} achievements={achievements} />;
}
