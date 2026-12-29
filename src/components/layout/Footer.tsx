import { ArrowUp, MessageCircle, Phone } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import { business, navigation, services, whatsappUrl } from "../../data/business";
import Brand from "../shared/Brand";

export default function Footer() {
  const { isArabic } = useLanguage();
  return <>
    <footer className="site-footer"><div className="container">
      <div className="footer-grid"><div className="footer-brand"><Brand /><p>{isArabic ? "مساندة عملية للمشاريع والمستودعات والمواقع التشغيلية في المملكة العربية السعودية." : "Practical support for projects, warehouses and everyday site operations in Saudi Arabia."}</p><span>{isArabic ? "المملكة العربية السعودية" : "Kingdom of Saudi Arabia"}</span></div>
        <div><h2>{isArabic ? "استكشف" : "Explore"}</h2><nav aria-label={isArabic ? "روابط التذييل" : "Footer navigation"}>{navigation.map(item => <a key={item.id} href={`#${item.id}`}>{isArabic ? item.ar : item.en}</a>)}<a href="#faq">{isArabic ? "الأسئلة الشائعة" : "FAQ"}</a></nav></div>
        <div className="footer-services"><h2>{isArabic ? "خدماتنا" : "Our services"}</h2><div>{services.map(item => <a key={item.id} href={`#service-${item.id}`}>{isArabic ? item.ar : item.en}</a>)}</div></div>
        <div><h2>{isArabic ? "تواصل معنا" : "Let’s talk"}</h2><a className="footer-contact" href={`tel:${business.phone}`}><Phone size={16} aria-hidden="true" /><bdi>{business.phoneDisplay}</bdi></a><a className="footer-contact" href={whatsappUrl(isArabic)} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} aria-hidden="true" />{isArabic ? "تواصل عبر واتساب" : "Message on WhatsApp"}</a><a href="#contact" className="text-link">{isArabic ? "اطلب فريق دعم" : "Request a team"}</a><a href="#owner" className="text-link">{isArabic ? "دخول المالك" : "Owner Login"}</a></div>
      </div>
      <div className="footer-bottom"><p>© {new Date().getFullYear()} {isArabic ? "بلال أحمد خان لخدمات الدعم الميداني. جميع الحقوق محفوظة." : "Bilal Ahmad Khan Field Support Services. All rights reserved."}</p><a className="footer-credit" href="https://sohail995320.github.io/My-portfolio/" target="_blank" rel="noopener noreferrer">{isArabic ? "الموقع من إعداد سهيل خان" : "Website by Sohail Khan"}</a><a className="back-top" href="#home">{isArabic ? "العودة إلى الأعلى" : "Back to top"}<ArrowUp size={16} aria-hidden="true" /></a></div>
    </div></footer>
    <a className="floating-whatsapp" href={whatsappUrl(isArabic)} target="_blank" rel="noopener noreferrer" aria-label={isArabic ? "تواصل مع بلال أحمد خان عبر واتساب" : "Contact Bilal Ahmad Khan on WhatsApp"}><MessageCircle size={25} aria-hidden="true" /><span>{isArabic ? "لنتحدث" : "Let’s talk"}</span></a>
  </>;
}
