import { MessageCircle, Phone, Users, ShieldCheck, Handshake, MapPin } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import { business, services, whatsappUrl } from "../../data/business";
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
      <div className="hero-glow" aria-hidden="true" />
      <svg className="hero-route" viewBox="0 0 1200 520" preserveAspectRatio="none" aria-hidden="true">
        <path className="route-path" d="M-20 440 C 220 360, 340 470, 560 330 S 940 150, 1220 210" fill="none" />
        <circle className="route-pin" cx="560" cy="330" r="7" />
        <circle className="route-pin" cx="940" cy="205" r="7" />
        <circle className="route-dot" r="9">
          <animateMotion dur="9s" repeatCount="indefinite" path="M-20 440 C 220 360, 340 470, 560 330 S 940 150, 1220 210" />
        </circle>
      </svg>
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="eyebrow"><span />{isArabic ? "الدعم الميداني والقوى العاملة" : "FIELD SUPPORT & MANPOWER"}</p>
          <h1 id="hero-heading">{isArabic ? <>دعم يعتمد عليه.<br />لإنجاز <em>العمل.</em></> : <>Strong support.<br />For the work<br /><em>ahead.</em></>}</h1>
          <p className="hero-description">{isArabic ? "مساندة عملية لمواقع العمل والمستودعات والمشاريع في المملكة العربية السعودية. أخبرنا بما تحتاجه، ولنناقش الدعم المناسب لعملك." : "Practical people. Purposeful work. Field support for your sites, warehouses and projects in Saudi Arabia."}</p>
          <div className="hero-actions">
            <a href="#contact" className="button button-orange">{isArabic ? "اطلب فريق دعم" : "Request a team"}<DirectionArrow /></a>
            <a href={whatsappUrl(isArabic)} target="_blank" rel="noopener noreferrer" className="button button-outline-light"><MessageCircle size={18} aria-hidden="true" />{isArabic ? "تواصل عبر واتساب" : "WhatsApp us"}</a>
          </div>
          <a className="hero-phone" href={`tel:${business.phone}`}><Phone size={15} aria-hidden="true" /><span>{isArabic ? "للاتصال المباشر" : "Let’s talk about your requirement"}</span>{" "}<bdi>{business.phoneDisplay}</bdi></a>
          <div className="hero-stats">
            <div><strong data-count="8">8</strong>{" "}<span>{isArabic ? "خدمات ميدانية" : "Field services"}</span></div>
            <div><strong data-count="2">2</strong>{" "}<span>{isArabic ? "العربية والإنجليزية" : "Arabic & English"}</span></div>
            <div><strong data-count="1">1</strong>{" "}<span>{isArabic ? "نقطة تواصل واحدة" : "Point of contact"}</span></div>
          </div>
        </div>
        <div className="hero-caption"><span className="caption-rule" /><span>{isArabic ? "مساندة في الموقع. اهتمام بالتفاصيل." : "On-site support. Attention to the details."}{" "}<small>{isArabic ? "صورة توضيحية للخدمات" : "Illustrative service imagery"}</small></span></div>
      </div>
    </section>
    <div className="benefits-strip"><div className="container benefits-inner">
      {benefits.map(({ icon: Icon, en, ar }) => <div key={en}><Icon size={23} strokeWidth={1.6} aria-hidden="true" /><span>{isArabic ? ar : en}</span></div>)}
    </div></div>
    <div className="services-marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map(copy => <div className="marquee-group" key={copy} dir={isArabic ? "rtl" : "ltr"}>
          {services.map(s => <span key={s.id}>{isArabic ? s.ar : s.en} <i>◆</i></span>)}
        </div>)}
      </div>
    </div>
  </>;
}
