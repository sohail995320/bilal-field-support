import { MessageCircle, ClipboardList, Users, MapPin } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import { whatsappUrl } from "../../data/business";
import DirectionArrow from "../shared/DirectionArrow";

export default function HowItWorks() {
  const { isArabic } = useLanguage();
  const steps = [
    { icon: MessageCircle, en: "Start a conversation", ar: "ابدأ بالتواصل", bodyEn: "Call, send a WhatsApp message or fill in the inquiry form.", bodyAr: "اتصل بنا أو تواصل عبر واتساب أو املأ نموذج الاستفسار." },
    { icon: ClipboardList, en: "Share the details", ar: "شارك التفاصيل", bodyEn: "Tell us the service, location, number of workers and date.", bodyAr: "أخبرنا بالخدمة والموقع وعدد العمال والموعد المطلوب." },
    { icon: Users, en: "Agree the support", ar: "نتفق على الدعم", bodyEn: "We discuss your needs and confirm suitable arrangements.", bodyAr: "نناقش احتياجاتكم ونؤكد الترتيبات المناسبة معكم." },
    { icon: MapPin, en: "Get to work", ar: "نبدأ العمل", bodyEn: "The arranged team reports to the agreed site and schedule.", bodyAr: "يتوجه الفريق المتفق عليه إلى الموقع وفقاً للموعد المحدد." },
  ];
  return <section id="how-it-works" className="section process-section" aria-labelledby="process-heading"><div className="container">
    <div className="section-heading split-heading"><div><p className="eyebrow">{isArabic ? "كيف نعمل" : "A STRAIGHTFORWARD PROCESS"}</p><h2 id="process-heading">{isArabic ? <>من أول رسالة<br /><span>إلى موقع العمل.</span></> : <>From your first message<br /><span>to the work on site.</span></>}</h2></div><a href={whatsappUrl(isArabic)} target="_blank" rel="noopener noreferrer" className="button button-navy">{isArabic ? "ابدأ المحادثة" : "Start a conversation"}<DirectionArrow /></a></div>
    <ol className="process-grid">{steps.map(({ icon: Icon, en, ar, bodyEn, bodyAr }, index) => <li key={en}><div className="step-top"><span dir="ltr">0{index + 1}</span><Icon size={25} strokeWidth={1.4} aria-hidden="true" /></div><h3>{isArabic ? ar : en}</h3><p>{isArabic ? bodyAr : bodyEn}</p></li>)}</ol>
  </div></section>;
}
