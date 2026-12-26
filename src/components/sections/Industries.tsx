import { Truck, Store, Tent, Building2 } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import ServiceImage from "../shared/ServiceImage";
import DirectionArrow from "../shared/DirectionArrow";

export default function Industries() {
  const { isArabic } = useLanguage();
  const featured = [
    { image: "site-team" as const, en: "Construction sites", ar: "مواقع البناء", bodyEn: "Site activities, material movement and project support.", bodyAr: "أنشطة المواقع ونقل المواد ومساندة المشاريع." },
    { image: "warehouse" as const, en: "Warehouses", ar: "المستودعات", bodyEn: "Loading, unloading, organization and handling goods.", bodyAr: "التحميل والتفريغ والتنظيم ومناولة البضائع." },
    { image: "industrial-support" as const, en: "Industrial facilities", ar: "المنشآت الصناعية", bodyEn: "Practical support for general operational tasks.", bodyAr: "دعم عملي للمهام التشغيلية العامة." },
  ];
  const others = [
    { icon: Truck, en: "Logistics operations", ar: "العمليات اللوجستية", bodyEn: "Handling and moving materials.", bodyAr: "مناولة المواد ونقلها." },
    { icon: Store, en: "Stores & retail", ar: "المتاجر والتجزئة", bodyEn: "Organization and stock handling.", bodyAr: "التنظيم ومناولة المخزون." },
    { icon: Tent, en: "Events & temporary operations", ar: "الفعاليات والعمليات المؤقتة", bodyEn: "General setup and temporary support.", bodyAr: "التجهيز العام والدعم المؤقت." },
    { icon: Building2, en: "Contractors & project teams", ar: "المقاولون وفرق المشاريع", bodyEn: "Extra support for site requirements.", bodyAr: "مساندة إضافية لمتطلبات المواقع." },
  ];
  return <section id="industries" className="section industries-section" aria-labelledby="industries-heading"><div className="container">
    <div className="section-heading split-heading"><div><p className="eyebrow">{isArabic ? "القطاعات" : "WHERE WE CAN SUPPORT YOU"}</p><h2 id="industries-heading">{isArabic ? <>مواقع مختلفة.<br /><span>نفس الاهتمام بالعمل.</span></> : <>Different environments.<br /><span>The same practical focus.</span></>}</h2></div><div className="heading-aside"><p>{isArabic ? "دعم لمجموعة من بيئات العمل، وفقاً لنوع المهمة ومتطلبات موقعكم." : "Support for a range of working environments, shaped around the task and your site’s requirements."}</p><a href="#contact" className="text-link">{isArabic ? "أخبرنا عن موقعكم" : "Tell us about your site"}<DirectionArrow /></a></div></div>
    <div className="industry-grid">{featured.map((item, i) => <article key={item.en} className="industry-card"><ServiceImage scene={item.image} sizes="(max-width: 650px) 100vw, 440px" /><div className="industry-caption"><span dir="ltr">0{i + 1}</span><h3>{isArabic ? item.ar : item.en}</h3><p>{isArabic ? item.bodyAr : item.bodyEn}</p></div></article>)}</div>
    <div className="other-industries">{others.map(({ icon: Icon, en, ar, bodyEn, bodyAr }) => <article key={en}><Icon size={22} strokeWidth={1.5} aria-hidden="true" /><div><h3>{isArabic ? ar : en}</h3><p>{isArabic ? bodyAr : bodyEn}</p></div></article>)}</div>
  </div></section>;
}
