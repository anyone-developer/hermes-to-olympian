import type { Translations } from "../types";
import { en } from "./en";

export const ru: Translations = {
  ...en,
  lang: { switchTo: "Сменить язык" },
  nav: { overview: "Обзор", myProgress: "Мой прогресс", speedrun: "Спидран", autonomy: "Автономность", debugging: "Отладка", vibeCoding: "Вайб-кодинг", native: "Hermes Нативный", tools: "Инструменты", models: "Модели", research: "Исследования", lifestyle: "Образ жизни" },
};
