import { MessageCircle, Phone, Users, ShieldCheck, Handshake, MapPin } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import { business, whatsappUrl } from "../../data/business";
import DirectionArrow from "../shared/DirectionArrow";
import ServiceImage from "../shared/ServiceImage";

export default function Hero() {
  const { isArabic } = useLanguage();
  const benefits = [
    { icon: Users, en: "Practical manpower", ar: "قوى عاملة للمساندة" },
    { icon: ShieldCheck, en: "Safety-minded support", ar: "دعم يراعي السلامة" },
    { icon: Handshake, en: "Flexible coordination", ar: "تنسيق مرن" },
    { icon: MapPin, en: "Saudi Arabia", ar: "المملكة العربية السعودية" },
  ];
  return <>
    <section id="home" className="hero" aria-labelledby="hero-heading">
      <div className="hero-photo"><ServiceImage scene="site-team" priority sizes="(max-width: 760px) 100vw, 85vw" /></div>
      <div className="hero-shade" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="eyebrow"><span />{isArabic ? "الدعم الميداني والقوى العاملة" : "FIELD SUPPORT & MANPOWER"}</p>
          <h1 id="hero-heading">{isArabic ? <>دعم يعتمد عليه.<br />لإنجاز <em>العمل.</em></> : <>Strong support.<br />For the work<br /><em>ahead.</em></>}</h1>
          <p className="hero-description">{isArabic ? "مساندة عملية لمواقع العمل والمستودعات والمشاريع في المملكة العربية السعودية. أخبرنا بما تحتاجه، ولنناقش الدعم المناسب لعملك." : "Practical people. Purposeful work. Field support for your sites, warehouses and projects in Saudi Arabia."}</p>
          <div className="hero-actions">
            <a href="#contact" className="button button-orange">{isArabic ? "اطلب فريق دعم" : "Request a team"}<DirectionArrow /></a>
            <a href={whatsappUrl(isArabic)} target="_blank" rel="noopener noreferrer" className="button button-outline-light"><MessageCircle size={18} aria-hidden="true" />{isArabic ? "تواصل عبر واتساب" : "WhatsApp us"}</a>
          </div>
          <a className="hero-phone" href={`tel:${business.phone}`}><Phone size={15} aria-hidden="true" /><span>{isArabic ? "للاتصال المباشر" : "Let’s talk about your requirement"}</span><bdi>{business.phoneDisplay}</bdi></a>
        </div>
        <div className="hero-caption"><span className="caption-rule" /><span>{isArabic ? "مساندة في الموقع. اهتمام بالتفاصيل." : "On-site support. Attention to the details."}<small>{isArabic ? "صورة توضيحية للخدمات" : "Illustrative service imagery"}</small></span></div>
      </div>
    </section>
    <div className="benefits-strip"><div className="container benefits-inner">
      {benefits.map(({ icon: Icon, en, ar }) => <div key={en}><Icon size={23} strokeWidth={1.6} aria-hidden="true" /><span>{isArabic ? ar : en}</span></div>)}
    </div></div>
  </>;
}
