import type { JSX } from "react";
import { useLanguage } from "../../i18n/LanguageContext";
import { services } from "../../data/business";
import DirectionArrow from "../shared/DirectionArrow";
import ServiceImage from "../shared/ServiceImage";


const sceneIcons: Record<string, JSX.Element> = {
  loading: <g className="si-lift"><rect x="14" y="26" width="20" height="16" rx="2"/><path d="M14 34h20M24 26v16"/><path className="si-arrow" d="M24 20V8M18 14l6-6 6 6"/></g>,
  cleaning: <g className="si-sweep"><path d="M32 6L20 26"/><path d="M14 26h14l4 12H10z"/><path className="si-spark" d="M38 14v6M35 17h6M10 10v5M7.5 12.5h5"/></g>,
  execution: <g className="si-team"><circle cx="17" cy="16" r="6"/><circle cx="33" cy="16" r="6"/><path d="M6 40c1-8 6-12 11-12s10 4 11 12M28 29c5-1 11 3 12 11"/></g>,
  materials: <g className="si-truck"><rect x="4" y="16" width="24" height="16" rx="2"/><path d="M28 22h8l6 6v4h-14z"/><circle className="si-wheel" cx="13" cy="36" r="4"/><circle className="si-wheel" cx="34" cy="36" r="4"/></g>,
  organization: <g className="si-shelf"><path d="M8 12h32M8 26h32M8 40h32"/><rect className="si-box1" x="12" y="4" width="9" height="8"/><rect x="27" y="18" width="9" height="8"/><rect className="si-box2" x="15" y="32" width="9" height="8"/></g>,
  assembly: <g className="si-gear"><circle cx="24" cy="24" r="7"/><path d="M24 6v7M24 35v7M6 24h7M35 24h7M11 11l5 5M32 32l5 5M37 11l-5 5M16 32l-5 5"/></g>,
  general: <g className="si-support"><path d="M24 5l14 5v12c0 10-6 17-14 21C16 39 10 32 10 22V10z"/><path className="si-check" d="M17 24l5 5 9-10"/></g>,
  waste: <g className="si-bin"><path d="M14 14h20l-2 28H16z"/><path className="si-lid" d="M11 14h26M19 14V9h10v5"/><path d="M20 21v14M28 21v14"/></g>,
};
function SceneIcon({ id }: { id: string }) {
  return <span className="service-scene-icon" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">{sceneIcons[id]}</svg></span>;
}

export default function Services({ onRequest }: { onRequest: (service: string) => void }) {
  const { isArabic } = useLanguage();
  return <section id="services" className="section services-section" aria-labelledby="services-heading"><div className="container">
    <div className="section-heading split-heading">
      <div><p className="eyebrow">{isArabic ? "خدماتنا" : "WHAT WE DO"}</p><h2 id="services-heading">{isArabic ? <>دعم عملي.<br /><span>لمختلف مهام العمل.</span></> : <>Practical support.<br /><span>Across your operation.</span></>}</h2></div>
      <div className="heading-aside"><p>{isArabic ? "من التحميل والتفريغ إلى ترتيب المواقع، نساند أعمالكم اليومية بخدمات دعم ميداني تناسب متطلباتكم." : "From loading and unloading to keeping a site organized, find the field support your everyday operations need."}</p><a className="text-link" href="#contact">{isArabic ? "ناقش متطلباتك معنا" : "Discuss your requirement"}<DirectionArrow /></a></div>
    </div>
    <div className="service-grid">
      {services.map((service, index) => <article className={`service-card scene-${service.id}`} key={service.id} id={`service-${service.id}`}>
        <div className={`service-photo kb-${index % 4} visual-${service.id}`}><ServiceImage scene={service.image} /><span className="service-scene-shade" aria-hidden="true" /><SceneIcon id={service.id} /><span className="service-number" dir="ltr">0{index + 1}</span></div>
        <div className="service-copy"><h3>{isArabic ? service.ar : service.en}</h3><p>{isArabic ? service.descriptionAr : service.descriptionEn}</p>
          <a href={`#contact?service=${service.id}`} className="service-link" onClick={() => onRequest(service.id)} aria-label={`${isArabic ? "اطلب خدمة " : "Request "}${isArabic ? service.ar : service.en}`}><span>{isArabic ? "اطلب هذه الخدمة" : "Request this service"}</span><DirectionArrow size={17} /></a>
        </div>
      </article>)}
    </div>
    <div className="services-footnote"><span>{isArabic ? "ثماني خدمات. نقطة تواصل واحدة." : "Eight services. One point of contact."}</span><span>{isArabic ? "صور الخدمات توضيحية." : "Service photographs are illustrative."}</span></div>
  </div></section>;
}
