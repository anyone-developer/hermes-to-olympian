"use client";
import { I18nProvider } from "@/i18n";
import { useState, useEffect, type ReactNode } from "react";
import { getInitialTheme, applyTheme, saveTheme, THEMES } from "@/themes";
import { ThemeSwitcher } from "./theme-switcher";
import { ThemeCtx, type ThemeContextValue } from "./theme-context";

export function Providers({ children }: { children: ReactNode }) {
  const [themeName, setThemeName] = useState("default");

  useEffect(() => {
    const initial = getInitialTheme();
    setThemeName(initial);
    const theme = THEMES.find((t) => t.name === initial);
    if (theme) applyTheme(theme);
  }, []);

  const handleThemeChange = (name: string) => {
    setThemeName(name);
    saveTheme(name);
    const theme = THEMES.find((t) => t.name === name);
    if (theme) applyTheme(theme);
  };

  return (
    <ThemeCtx.Provider value={{ themeName, setTheme: handleThemeChange }}>
      <I18nProvider>{children}</I18nProvider>
    </ThemeCtx.Provider>
  );
}
