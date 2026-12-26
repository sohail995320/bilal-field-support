import { Users, ShieldCheck, MessageCircle, Gauge, Handshake, CheckCircle2 } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import ServiceImage from "../shared/ServiceImage";
import DirectionArrow from "../shared/DirectionArrow";

export default function WhyChooseUs() {
  const { isArabic } = useLanguage();
  const benefits = [
    { icon: Users, en: "People for the task", ar: "دعم يناسب المهمة", bodyEn: "Practical manpower around your operational needs.", bodyAr: "مساندة عملية بالقوى العاملة وفقاً لاحتياجاتكم التشغيلية." },
    { icon: ShieldCheck, en: "Safety awareness", ar: "الوعي بالسلامة", bodyEn: "An approach that keeps site safety in focus.", bodyAr: "نهج يضع الوعي بسلامة الموقع ضمن الأولويات." },
    { icon: MessageCircle, en: "Clear communication", ar: "تواصل واضح", bodyEn: "Discuss the location, timing and scope directly.", bodyAr: "مناقشة الموقع والموعد ونطاق العمل بشكل مباشر." },
    { icon: Gauge, en: "Organized work", ar: "عمل منظم", bodyEn: "A focus on coordination and efficient execution.", bodyAr: "التركيز على التنسيق وتنفيذ الأعمال بكفاءة." },
    { icon: Handshake, en: "Flexible support", ar: "دعم مرن", bodyEn: "Discuss support to suit the scale of your requirement.", bodyAr: "مناقشة الدعم بما يناسب حجم متطلباتكم." },
    { icon: CheckCircle2, en: "Operational focus", ar: "تركيز تشغيلي", bodyEn: "Support centered on the work you need completed.", bodyAr: "دعم يركز على العمل الذي تحتاجون إلى إنجازه." },
  ];
  return <section id="why-us" className="section why-section" aria-labelledby="why-heading"><div className="container why-grid">
    <div className="why-visual"><ServiceImage scene="industrial-support" sizes="(max-width: 900px) 100vw, 500px" /><div className="why-photo-label"><ShieldCheck size={31} strokeWidth={1.5} aria-hidden="true" /><div><strong>{isArabic ? "العمل يبدأ بالتنسيق الجيد." : "Good work starts with good coordination."}</strong><span>{isArabic ? "اهتمام بالسلامة. وضوح في التواصل." : "Safety awareness. Clear communication."}</span></div></div></div>
    <div><p className="eyebrow">{isArabic ? "لماذا تختارنا" : "THE WAY WE WORK"}</p><h2 id="why-heading">{isArabic ? <>متطلبات موقعكم.<br /><span>هي نقطة البداية.</span></> : <>Your site. Your needs.<br /><span>Our starting point.</span></>}</h2>
      <p className="section-intro">{isArabic ? "لكل موقع متطلبات مختلفة. نبدأ بفهم المهمة، ثم نناقش معكم الدعم المناسب لها." : "Every operation is different. We start by understanding the task, then discuss the support that fits."}</p>
      <div className="why-benefits">{benefits.map(({ icon: Icon, en, ar, bodyEn, bodyAr }) => <article key={en}><Icon size={21} strokeWidth={1.6} aria-hidden="true" /><div><h3>{isArabic ? ar : en}</h3><p>{isArabic ? bodyAr : bodyEn}</p></div></article>)}</div>
      <a href="#contact" className="text-link">{isArabic ? "لنتحدث عن موقعكم" : "Let’s talk about your site"}<DirectionArrow /></a>
    </div>
  </div></section>;
}
