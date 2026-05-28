export type Locale =
  | "en" | "zh" | "zh-hant" | "ja" | "de" | "es" | "fr" | "tr"
  | "uk" | "af" | "ko" | "it" | "ga" | "pt" | "ru" | "hu";

export interface Translations {
  lang: { switchTo: string };
  nav: Record<string, string>;
  hero: { kicker: string; title: string; titleHighlight: string; subtitle: string; startSpeedrun: string; viewTiers: string; myProgress: string };
  tiers: { title: string; copper: string; silver: string; gold: string; diamond: string; olympian: string };
  categories: { title: string; viewDetails: string };
  catNames: Record<string, string>;
  catDescs: Record<string, string>;
  catKickers: Record<string, string>;
  catTipTexts: Record<string, string>;
  catTipColors: Record<string, string>;
  quickStart: { title: string; step1Title: string; step1Desc: string; step2Title: string; step2Desc: string };
  stats: { totalBadges: string; categories: string; tierLevels: string; secretBadges: string; unlocked: string; discovered: string; secret: string; total: string };
  footer: { guide: string; basedOn: string };
  common: { metric: string; unlockTips: string; remaining: string; howToAdvance: string; condition: string; secret: string };
  speedrun: Record<string, string>;
  progress: { kicker: string; title: string; desc: string; connect: string; connecting: string; connected: string; achievements: string; updated: string; stale: string; authError: string; overallCompletion: string; recentlyUnlocked: string; almostThere: string; recommended: string; allAchievements: string; close: string; inProgress: string; all: string; noMatch: string; notConnected: string; notConnectedDesc: string; tierProgression: string; currentTier: string; dashboardConnection: string; corsNote: string; adviceMap: Record<string, string>; };
  achievementTips: Record<string, string[]>;
}
