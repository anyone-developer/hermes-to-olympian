"use client";
import { CategoryPage } from "../components";
import { useI18n } from "@/i18n";

export default function Page() {
  const { t } = useI18n();

  const achievements = [
    { name: "Marathon Operator", desc: "Accumulate a serious number of Hermes sessions", metric: "total session count", tiers: ["Copper: 75", "Silver: 200", "Gold: 500", "Diamond: 1500", "Olympian: 5000"], tips: t.achievementTips.marathonOperator },
    { name: "Weekend Warrior", desc: "Run Hermes on weekends enough times to make it a lifestyle", metric: "weekend sessions", tiers: ["Copper: 25", "Silver: 75", "Gold: 200", "Diamond: 600", "Olympian: 1500"], tips: t.achievementTips.weekendWarrior },
    { name: "Night Shift Operator", desc: "Run sessions during gremlin hours repeatedly", metric: "night sessions (23:00-06:00)", tiers: ["Copper: 25", "Silver: 75", "Gold: 200", "Diamond: 600", "Olympian: 1500"], tips: t.achievementTips.nightShiftOperator },
    { name: "Cache Hit Appreciator", desc: "Notice or benefit from prompt/cache behavior", metric: "cache hit/caching events", tiers: ["Copper: 100", "Silver: 300", "Gold: 1000", "Diamond: 3000", "Olympian: 8000"], tips: t.achievementTips.cacheHitAppreciator, secret: true },
  ];

  return <CategoryPage title={t.catNames.lifestyle} kicker={t.catKickers.lifestyle} desc={t.catDescs.lifestyle} tipText={t.catTipTexts.lifestyle} tipColor={t.catTipColors.lifestyle} achievements={achievements} />;
}
