"use client";
import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { Locale, Translations } from "./types";
import { en } from "./locales/en";
import { zh } from "./locales/zh";
import { zhhant } from "./locales/zh-hant";
import { ja } from "./locales/ja";
import { de } from "./locales/de";
import { es } from "./locales/es";
import { fr } from "./locales/fr";
import { tr } from "./locales/tr";
import { uk } from "./locales/uk";
import { af } from "./locales/af";
import { ko } from "./locales/ko";
import { it } from "./locales/it";
import { ga } from "./locales/ga";
import { pt } from "./locales/pt";
import { ru } from "./locales/ru";
import { hu } from "./locales/hu";

const STORAGE_KEY = "hermes-locale";

const TRANSLATIONS: Record<Locale, Translations> = {
  en, zh, "zh-hant": zhhant, ja, de, es, fr, tr, uk, af, ko, it, ga, pt, ru, hu,
};

export const LOCALE_META: Record<Locale, { name: string }> = {
  en: { name: "English" }, zh: { name: "简体中文" }, "zh-hant": { name: "繁體中文" },
  ja: { name: "日本語" }, de: { name: "Deutsch" }, es: { name: "Español" },
  fr: { name: "Français" }, tr: { name: "Türkçe" }, uk: { name: "Українська" },
  af: { name: "Afrikaans" }, ko: { name: "한국어" }, it: { name: "Italiano" },
  ga: { name: "Gaeilge" }, pt: { name: "Português" }, ru: { name: "Русский" },
  hu: { name: "Magyar" },
};

const ALL_LOCALES = Object.keys(LOCALE_META) as Locale[];

function isLocale(v: string): v is Locale { return (ALL_LOCALES as string[]).includes(v); }

function readLocale(): Locale {
  try { const s = localStorage.getItem(STORAGE_KEY); if (s && isLocale(s)) return s; } catch {}
  if (typeof navigator !== "undefined") {
    const lang = navigator.language.toLowerCase();
    if (lang.startsWith("zh-tw") || lang.startsWith("zh-hant")) return "zh-hant";
    if (lang.startsWith("zh")) return "zh";
    for (const l of ALL_LOCALES) { if (lang.startsWith(l)) return l; }
  }
  return "en";
}

// Module-level cache — survives React re-mounts, HMR, strict mode double-fires
let _cached: Locale | null = null;
function getInitial(): Locale {
  if (_cached && isLocale(_cached)) return _cached;
  _cached = readLocale();
  return _cached;
}

interface CtxValue { locale: Locale; setLocale: (l: Locale) => void; t: Translations; locales: typeof ALL_LOCALES; }
const Ctx = createContext<CtxValue>({ locale: "en", setLocale: () => {}, t: en, locales: ALL_LOCALES });

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(getInitial);

  const setLocale = useCallback((l: Locale) => {
    _cached = l;
    setLocaleState(l);
    try { localStorage.setItem(STORAGE_KEY, l); } catch {}
  }, []);

  return <Ctx.Provider value={{ locale, setLocale, t: TRANSLATIONS[locale] || en, locales: ALL_LOCALES }}>{children}</Ctx.Provider>;
}

export function useI18n() { return useContext(Ctx); }
