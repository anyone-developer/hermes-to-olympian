"use client";
import { CategoryPage } from "../components";
import { useI18n } from "@/i18n";

export default function Page() {
  const { t } = useI18n();

  const achievements = [
    { name: "Red Text Connoisseur", desc: "Encounter enough errors to develop a palate for red text", metric: "error/failed/traceback messages", tiers: ["Copper: 1500", "Silver: 4000", "Gold: 10000", "Diamond: 25000", "Olympian: 75000"], tips: t.achievementTips.redTextConnoisseur },
    { name: "Stack Trace Sommelier", desc: "Taste tracebacks by the flight, not by the sip", metric: "traceback/exception mentions", tiers: ["Copper: 300", "Silver: 1000", "Gold: 3000", "Diamond: 8000", "Olympian: 20000"], tips: t.achievementTips.stackTraceSommelier },
    { name: "Actually Read The Logs", desc: "Inspect logs repeatedly instead of guessing", metric: "log inspection events", tiers: ["Copper: 1000", "Silver: 3000", "Gold: 8000", "Diamond: 20000", "Olympian: 50000"], tips: t.achievementTips.actuallyReadTheLogs },
    { name: "Port 3000 Is Taken", desc: "Discover dev-server port conflict patterns enough times", metric: "port conflict detections", tiers: ["Copper: 15", "Silver: 40", "Gold: 100", "Diamond: 300", "Olympian: 1000"], tips: t.achievementTips.port3000Taken, secret: true },
    { name: "Permission Denied Any%", desc: "Speedrun into permission walls", metric: "permission-denied errors", tiers: ["Copper: 25", "Silver: 75", "Gold: 200", "Diamond: 600", "Olympian: 1500"], tips: t.achievementTips.permissionDenied, secret: true },
    { name: "Dependency Hell Tourist", desc: "Package installs fail, then somehow life continues", metric: "install errors≥25 + install successes≥10", tiers: ["Condition: both thresholds met"], tips: t.achievementTips.dependencyHell, kind: "multi", requirements: "install_errors≥25 + install_successes≥10" },
    { name: "The Fix Was Restarting It", desc: "Restart after enough error clusters to call it a technique", metric: "restart_after_error≥50 + total_errors≥4000", tiers: ["Condition: both thresholds met"], tips: t.achievementTips.theFixWasRestarting, kind: "multi", requirements: "restart_after_error≥50 + total_errors≥4000" },
    { name: "Forgot The Env Var", desc: "Auth/config failed because an env var was missing", metric: "missing env/auth/config events", tiers: ["Copper: 5000", "Silver: 15000", "Gold: 40000", "Diamond: 100000", "Olympian: 250000"], tips: t.achievementTips.forgotTheEnvVar, secret: true },
    { name: "YAML Colon Incident", desc: "Configuration syntax bites back", metric: "YAML/config parse incidents", tiers: ["Copper: 1000", "Silver: 3000", "Gold: 8000", "Diamond: 20000", "Olympian: 50000"], tips: t.achievementTips.yamlColonIncident, secret: true },
    { name: "Docker Name Collision", desc: "A container name already exists. Of course it does.", metric: "Docker container name conflicts", tiers: ["Copper: 75", "Silver: 200", "Gold: 600", "Diamond: 1500", "Olympian: 4000"], tips: t.achievementTips.dockerNameCollision, secret: true },
  ];

  return <CategoryPage title={t.catNames.debugging} kicker={t.catKickers.debugging} desc={t.catDescs.debugging} tipText={t.catTipTexts.debugging} tipColor={t.catTipColors.debugging} achievements={achievements} />;
}
