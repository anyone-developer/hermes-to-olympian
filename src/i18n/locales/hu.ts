import type { Translations } from "../types";
import { en } from "./en";

export const hu: Translations = {
  ...en,
  lang: { switchTo: "Nyelv váltás" },
  nav: { overview: "Áttekintés", myProgress: "Haladásom", speedrun: "Speedrun", autonomy: "Autonómia", debugging: "Hibakeresés", vibeCoding: "Vibe Kódolás", native: "Hermes Natív", tools: "Eszközök", models: "Modellek", research: "Kutatás", lifestyle: "Életmód" },
};
