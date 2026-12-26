import { useLanguage } from "../../i18n/LanguageContext";

export default function Brand() {
  const { isArabic } = useLanguage();
  return <a href="#home" className="brand">
    <img src="/favicon.svg" width="44" height="44" alt="" />
    <span><strong>{isArabic ? "بلال أحمد خان" : "Bilal Ahmad Khan"}</strong>
      <small>{isArabic ? "خدمات الدعم الميداني" : "FIELD SUPPORT SERVICES"}</small></span>
  </a>;
}
