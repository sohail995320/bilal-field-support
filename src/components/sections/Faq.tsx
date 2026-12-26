import { useLanguage } from "../../i18n/LanguageContext";
import { faqs } from "../../data/business";

export default function Faq() {
  const { isArabic } = useLanguage();
  return <section id="faq" className="section faq-section" aria-labelledby="faq-heading"><div className="container">
    <div className="section-heading"><p className="eyebrow">{isArabic ? "الأسئلة الشائعة" : "FREQUENTLY ASKED QUESTIONS"}</p>
    <h2 id="faq-heading">{isArabic ? <>أسئلة شائعة عن <span>الدعم الميداني.</span></> : <>Questions about <span>field support.</span></>}</h2></div>
    <div className="faq-list">{faqs.map(item => <details key={item.en} className="faq-item">
      <summary><h3>{isArabic ? item.ar : item.en}</h3></summary>
      <p>{isArabic ? item.bodyAr : item.bodyEn}</p>
    </details>)}</div>
  </div></section>;
}
