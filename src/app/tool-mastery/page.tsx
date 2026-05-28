"use client";
import { CategoryPage } from "../components";
import { useI18n } from "@/i18n";

export default function Page() {
  const { t } = useI18n();

  const achievements = [
    { name: "Terminal Goblin", desc: "Spend serious time in shell-land", metric: "lifetime terminal calls", tiers: ["Copper: 750", "Silver: 2000", "Gold: 6000", "Diamond: 15000", "Olympian: 50000"], tips: t.achievementTips.terminalGoblin },
    { name: "Patch Wizard", desc: "Bend files to your will with targeted patches", metric: "lifetime patch calls", tiers: ["Copper: 250", "Silver: 750", "Gold: 2000", "Diamond: 6000", "Olympian: 15000"], tips: t.achievementTips.patchWizard },
    { name: "File Archaeologist", desc: "Dig through the filesystem with reads and searches", metric: "lifetime read_file/search_files calls", tiers: ["Copper: 750", "Silver: 2000", "Gold: 6000", "Diamond: 15000", "Olympian: 50000"], tips: t.achievementTips.fileArchaeologist },
    { name: "Image Whisperer", desc: "Use image generation or vision tools enough for visual work", metric: "image/vision tool calls", tiers: ["Copper: 100", "Silver: 300", "Gold: 1000", "Diamond: 3000", "Olympian: 8000"], tips: t.achievementTips.imageWhisperer },
    { name: "Voice Of The Machine", desc: "Use text-to-speech or voice tooling repeatedly", metric: "TTS/voice tool calls", tiers: ["Copper: 10", "Silver: 30", "Gold: 100", "Diamond: 300", "Olympian: 800"], tips: t.achievementTips.voiceOfTheMachine },
    { name: "Test Suite Tamer", desc: "Run enough verification commands that green text becomes ritual", metric: "test/verification events", tiers: ["Copper: 100", "Silver: 300", "Gold: 800", "Diamond: 2400", "Olympian: 6000"], tips: t.achievementTips.testSuiteTamer },
    { name: "Screenshot Hunter", desc: "Capture, inspect, and polish visual proof", metric: "screenshot/vision-inspection events", tiers: ["Copper: 50", "Silver: 150", "Gold: 500", "Diamond: 1500", "Olympian: 5000"], tips: t.achievementTips.screenshotHunter },
  ];

  return <CategoryPage title={t.catNames.tools} kicker={t.catKickers.tools} desc={t.catDescs.tools} achievements={achievements} />;
}
