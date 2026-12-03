import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "fa";

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  localize: (value: string | number) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function localizeDigits(value: string | number, lang: Lang) {
  const text = String(value);
  if (lang === "en") return text;
  return text
    .replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)] ?? digit)
    .replace(/(?<=[۰-۹]),(?=[۰-۹])/g, "٬");
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
  }, [lang]);
  const localize = (value: string | number) => localizeDigits(value, lang);

  return <LanguageContext.Provider value={{ lang, setLang, localize }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}
