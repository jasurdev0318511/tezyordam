import { createContext, useContext, useEffect, useState } from "react";
import { LANGUAGES, DEFAULT_LANG } from "../i18n/index.js";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [langCode, setLangCode] = useState(() => {
    try {
      return localStorage.getItem("tezyordam_lang") || DEFAULT_LANG;
    } catch {
      return DEFAULT_LANG;
    }
  });
  const [dark, setDark] = useState(() => {
    try {
      const saved = localStorage.getItem("tezyordam_theme");
      if (saved) return saved === "dark";
      return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    } catch {
      return true;
    }
  });

  const t = LANGUAGES[langCode] || LANGUAGES[DEFAULT_LANG];

  useEffect(() => {
    try {
      localStorage.setItem("tezyordam_lang", langCode);
    } catch {
      /* ignore */
    }
    document.documentElement.setAttribute("lang", langCode);
    document.documentElement.setAttribute("dir", t.dir || "ltr");
  }, [langCode, t.dir]);

  useEffect(() => {
    try {
      localStorage.setItem("tezyordam_theme", dark ? "dark" : "light");
    } catch {
      /* ignore */
    }
  }, [dark]);

  const value = {
    langCode,
    setLangCode,
    dark,
    setDark,
    t,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
