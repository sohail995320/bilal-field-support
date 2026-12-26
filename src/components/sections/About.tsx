import { MapPin, Check, MessageCircle } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import { whatsappUrl } from "../../data/business";
import DirectionArrow from "../shared/DirectionArrow";

export default function About() {
  const { isArabic } = useLanguage();
  return <section id="about" className="section about-section" aria-labelledby="about-heading"><div className="container about-grid">
    <div className="owner-visual">
      <div className="owner-frame"><img src="/images/bilal-ahmad-khan-800.webp" srcSet="/images/bilal-ahmad-khan-480.webp 480w, /images/bilal-ahmad-khan-800.webp 800w" sizes="(max-width: 900px) 85vw, 460px" width="800" height="960" alt={isArabic ? "بلال أحمد خان، صاحب خدمات الدعم الميداني" : "Bilal Ahmad Khan, owner of Field Support Services"} loading="lazy" decoding="async" />
        <div className="owner-name"><span>{isArabic ? "صاحب العمل" : "OWNER"}</span><h3>{isArabic ? "بلال أحمد خان" : "Bilal Ahmad Khan"}</h3><p>{isArabic ? "خدمات الدعم الميداني" : "Field Support Services"}</p></div>
      </div>
      <div className="owner-location"><MapPin size={18} aria-hidden="true" />{isArabic ? "المملكة العربية السعودية" : "Kingdom of Saudi Arabia"}</div>
    </div>
    <div className="about-copy"><p className="eyebrow">{isArabic ? "من نحن" : "THE PERSON BEHIND THE SUPPORT"}</p><h2 id="about-heading">{isArabic ? <>تواصل مباشر.<br /><span>ومسؤولية واضحة.</span></> : <>A direct conversation.<br /><span>A responsible approach.</span></>}</h2>
      <p className="about-lead">{isArabic ? "بلال أحمد خان لخدمات الدعم الميداني" : "Bilal Ahmad Khan – Field Support Services"}</p>
      <p>{isArabic ? "نقدم المساندة العملية بالقوى العاملة للشركات وفرق المشاريع والمواقع التشغيلية في المملكة العربية السعودية." : "Practical manpower assistance for businesses, project teams and operational sites in Saudi Arabia."}</p>
      <p>{isArabic ? "نهجنا واضح: نفهم متطلباتكم، ونتواصل معكم مباشرة، ونرتب الدعم الميداني المناسب لطبيعة العمل المطلوب." : "Our approach is straightforward: understand your requirement, communicate clearly and arrange suitable field support around the work that needs to be done."}</p>
      <ul className="about-values"><li><Check size={18} aria-hidden="true" />{isArabic ? "مناقشة المتطلبات بشكل مباشر وبسيط" : "Requirements discussed directly and simply"}</li><li><Check size={18} aria-hidden="true" />{isArabic ? "دعم يركز على الاحتياجات العملية للموقع" : "Support focused on practical site needs"}</li></ul>
      <div className="about-actions"><a href={whatsappUrl(isArabic)} target="_blank" rel="noopener noreferrer" className="button button-navy"><MessageCircle size={18} aria-hidden="true" />{isArabic ? "تواصل مع بلال" : "Speak with Bilal"}<DirectionArrow /></a></div>
    </div>
  </div></section>;
}
