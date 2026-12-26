import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

type Language = "en" | "ar";

type LanguageContextType = {
  language: Language;
  isArabic: boolean;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    try { return localStorage.getItem("bilal-language") === "ar" ? "ar" : "en"; }
    catch { return "en"; }
  });

  const isArabic = language === "ar";

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
    try { localStorage.setItem("bilal-language", language); } catch { /* Language switching also works when storage is unavailable. */ }
    document.title = isArabic ? "بلال أحمد خان | خدمات الدعم الميداني في السعودية" : "Bilal Ahmad Khan | Field Support Services Saudi Arabia";
    const description = isArabic
      ? "خدمات الدعم الميداني والقوى العاملة في المملكة العربية السعودية. التحميل والتفريغ وترتيب المواقع ومناولة المواد ودعم فرق المشاريع. تواصل مع بلال أحمد خان."
      : "Field support and manpower services in Saudi Arabia. Loading, unloading, site tidying, material handling and support for project teams. Contact Bilal Ahmad Khan.";
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [language, isArabic]);

  function toggleLanguage() {
    setLanguage((current) => (current === "en" ? "ar" : "en"));
  }

  return (
    <LanguageContext.Provider
      value={{
        language,
        isArabic,
        setLanguage,
        toggleLanguage,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

// Keep the existing public context hook alongside its provider.
// oxlint-disable-next-line react/only-export-components
export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return context;
}
