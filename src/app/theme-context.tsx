"use client";
import { createContext, useContext } from "react";

export interface ThemeContextValue {
  themeName: string;
  setTheme: (name: string) => void;
}

export const ThemeCtx = createContext<ThemeContextValue>({ themeName: "default", setTheme: () => {} });
export function useTheme() { return useContext(ThemeCtx); }
