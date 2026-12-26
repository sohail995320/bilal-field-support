import { useLanguage } from "../../i18n/LanguageContext";
import { services } from "../../data/business";
import DirectionArrow from "../shared/DirectionArrow";
import ServiceImage from "../shared/ServiceImage";

export default function Services({ onRequest }: { onRequest: (service: string) => void }) {
  const { isArabic } = useLanguage();
  return <section id="services" className="section services-section" aria-labelledby="services-heading"><div className="container">
    <div className="section-heading split-heading">
      <div><p className="eyebrow">{isArabic ? "خدماتنا" : "WHAT WE DO"}</p><h2 id="services-heading">{isArabic ? <>دعم عملي.<br /><span>لمختلف مهام العمل.</span></> : <>Practical support.<br /><span>Across your operation.</span></>}</h2></div>
      <div className="heading-aside"><p>{isArabic ? "من التحميل والتفريغ إلى ترتيب المواقع، نساند أعمالكم اليومية بخدمات دعم ميداني تناسب متطلباتكم." : "From loading and unloading to keeping a site organized, find the field support your everyday operations need."}</p><a className="text-link" href="#contact">{isArabic ? "ناقش متطلباتك معنا" : "Discuss your requirement"}<DirectionArrow /></a></div>
    </div>
    <div className="service-grid">
      {services.map((service, index) => <article className="service-card" key={service.id} id={`service-${service.id}`}>
        <div className="service-photo"><ServiceImage scene={service.image} /><span className="service-number" dir="ltr">0{index + 1}</span></div>
        <div className="service-copy"><h3>{isArabic ? service.ar : service.en}</h3><p>{isArabic ? service.descriptionAr : service.descriptionEn}</p>
          <a href="#contact" className="service-link" onClick={() => onRequest(service.id)} aria-label={`${isArabic ? "اطلب خدمة " : "Request "}${isArabic ? service.ar : service.en}`}><span>{isArabic ? "اطلب هذه الخدمة" : "Request this service"}</span><DirectionArrow size={17} /></a>
        </div>
      </article>)}
    </div>
    <div className="services-footnote"><span>{isArabic ? "ثماني خدمات. نقطة تواصل واحدة." : "Eight services. One point of contact."}</span><span>{isArabic ? "صور الخدمات توضيحية." : "Service photographs are illustrative."}</span></div>
  </div></section>;
}
