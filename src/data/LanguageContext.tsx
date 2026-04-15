import { createContext, useContext, useState, type ReactNode } from "react";

export type Lang = "pt" | "en";

const translations = {
  // Login
  "login.prompt": { pt: "Digite a senha:", en: "Please enter the password:" },
  "login.error": { pt: "Senha incorreta", en: "Incorrect password" },
  "login.button": { pt: "Entrar", en: "Log In" },

  // Common UI
  "ui.plan": { pt: "Plan", en: "Plan" },
  "ui.real": { pt: "Real", en: "Real" },
  "ui.total": { pt: "TOTAL", en: "TOTAL" },
  "ui.brand": { pt: "Marca", en: "Brand" },
  "ui.all_brands": { pt: "Todas as marcas", en: "All Brands" },
  "ui.investment": { pt: "Investimento", en: "Investment" },
  "ui.impressions": { pt: "Impressões", en: "Impressions" },
  "ui.clicks": { pt: "Cliques", en: "Clicks" },
  "ui.spend": { pt: "Gasto", en: "Spend" },

  // Co-Branding page
  "cb.plan_vs_real": { pt: "Plan vs Real por Marca", en: "Plan vs Real by Brand" },
  "cb.invest_plan": { pt: "Invest Plan", en: "Invest Plan" },
  "cb.invest_real": { pt: "Invest Real", en: "Invest Real" },
  "cb.pct_del": { pt: "% Ent", en: "% Del" },
  "cb.impr_plan": { pt: "Impr Plan", en: "Impr Plan" },
  "cb.impr_real": { pt: "Impr Real", en: "Impr Real" },
  "cb.cpm_plan": { pt: "CPM Plan", en: "CPM Plan" },
  "cb.cpm_real": { pt: "CPM Real", en: "CPM Real" },
  "cb.clicks_plan": { pt: "Clicks Plan", en: "Clicks Plan" },
  "cb.clicks_real": { pt: "Clicks Real", en: "Clicks Real" },
  "cb.views3s_plan": { pt: "Views 3s Plan", en: "Views 3s Plan" },
  "cb.views3s_real": { pt: "Views 3s Real", en: "Views 3s Real" },
  "cb.daily_trend": { pt: "Tendência Diária", en: "Daily Trend" },
  "cb.delivery_by_brand": { pt: "Delivery % de Impressões por Marca", en: "Impressions Delivery % by Brand" },
  "cb.target_100": { pt: "Meta 100%", en: "Target 100%" },
  "cb.start_date": { pt: "Início", en: "Start Date" },
  "cb.end_date": { pt: "Fim", en: "End Date" },
} as const;

export type TranslationKey = keyof typeof translations;

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>(() => {
    return (localStorage.getItem("dash_lang") as Lang) || "en";
  });

  const changeLang = (newLang: Lang) => {
    setLang(newLang);
    localStorage.setItem("dash_lang", newLang);
  };

  const t = (key: TranslationKey): string => {
    return (translations[key] as any)?.[lang] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang: changeLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be inside LanguageProvider");
  return ctx;
};
