import type { Translations } from "../types";
import { en } from "./en";

export const fr: Translations = {
  ...en,
  lang: { switchTo: "Changer de langue" },
  nav: { overview: "Aperçu", myProgress: "Mon Progrès", speedrun: "Speedrun", autonomy: "Autonomie", debugging: "Débogage", vibeCoding: "Vibe Coding", native: "Hermes Natif", tools: "Outils", models: "Modèles", research: "Recherche", lifestyle: "Style de vie" },
};
