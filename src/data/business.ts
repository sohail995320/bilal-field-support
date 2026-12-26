export const business = {
  phone: "+966598514436",
  phoneDisplay: "+966 59 851 4436",
  whatsapp: "966598514436",
  url: "https://bilal-field-support.web.app/",
};

export function whatsappUrl(isArabic: boolean, message?: string) {
  const text = message ?? (isArabic
    ? "السلام عليكم، أرغب في مناقشة احتياجي لخدمات الدعم الميداني."
    : "Hello, I would like to discuss a field support requirement.");
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const services = [
  { id: "loading", image: "warehouse", en: "Loading & Unloading", ar: "التحميل والتفريغ", descriptionEn: "Practical help to load, unload and move goods at your site or warehouse.", descriptionAr: "مساندة عملية لتحميل وتفريغ ونقل البضائع في موقعكم أو مستودعكم." },
  { id: "cleaning", image: "site-cleaning", en: "Cleaning & Site Tidying", ar: "التنظيف وترتيب المواقع", descriptionEn: "General cleaning and tidying to keep working areas organized.", descriptionAr: "أعمال تنظيف وترتيب عامة للحفاظ على تنظيم مناطق العمل." },
  { id: "execution", image: "site-team", en: "Supporting Execution Teams", ar: "دعم فرق التنفيذ", descriptionEn: "Additional manpower to support your project team and everyday site tasks.", descriptionAr: "قوى عاملة إضافية لمساندة فرق المشاريع والمهام اليومية في الموقع." },
  { id: "materials", image: "industrial-support", en: "Material Handling & Transport", ar: "مناولة ونقل المواد", descriptionEn: "Assistance with handling and moving materials, equipment and supplies.", descriptionAr: "المساعدة في مناولة ونقل المواد والمعدات والمستلزمات." },
  { id: "organization", image: "warehouse", en: "Organizing Stores & Sites", ar: "تنظيم المخازن والمواقع", descriptionEn: "Organizing materials, storage areas and working spaces.", descriptionAr: "ترتيب المواد ومناطق التخزين ومساحات العمل." },
  { id: "assembly", image: "industrial-support", en: "Support for Assembly & Disassembly", ar: "دعم أعمال التركيب والفك", descriptionEn: "General manpower assistance for assembly and dismantling activities.", descriptionAr: "مساندة عامة بالقوى العاملة أثناء أعمال التركيب والفك." },
  { id: "general", image: "site-team", en: "General Support Works", ar: "أعمال الدعم العامة", descriptionEn: "Flexible support for your day-to-day operational requirements.", descriptionAr: "دعم مرن لتلبية المتطلبات التشغيلية اليومية." },
  { id: "waste", image: "site-cleaning", en: "Waste Removal & Disposal", ar: "إزالة المخلفات والتخلص منها", descriptionEn: "Help collecting, moving and clearing general waste from work areas.", descriptionAr: "المساعدة في جمع ونقل وإزالة المخلفات العامة من مناطق العمل." },
] as const;

export const navigation = [
  { id: "home", en: "Home", ar: "الرئيسية" },
  { id: "services", en: "Services", ar: "خدماتنا" },
  { id: "about", en: "About", ar: "من نحن" },
  { id: "industries", en: "Industries", ar: "القطاعات" },
  { id: "how-it-works", en: "How it works", ar: "كيف نعمل" },
  { id: "contact", en: "Contact", ar: "تواصل معنا" },
];
export const faqs = [
  { en: "What field support services do you provide?", ar: "ما خدمات الدعم الميداني التي تقدمونها؟", bodyEn: "Loading and unloading, cleaning and site tidying, supporting execution teams, material handling and transport, organizing stores and sites, assembly and disassembly support, general support works, and waste removal.", bodyAr: "التحميل والتفريغ، التنظيف وترتيب المواقع، دعم فرق التنفيذ، مناولة ونقل المواد، تنظيم المخازن والمواقع، دعم التركيب والفك، أعمال الدعم العامة، وإزالة المخلفات." },
  { en: "Where do you provide support?", ar: "أين تقدمون خدمات الدعم؟", bodyEn: "We provide field support services in Saudi Arabia. Share your work-site location when you contact us so we can discuss suitable arrangements.", bodyAr: "نقدم خدمات الدعم الميداني في المملكة العربية السعودية. شاركنا موقع العمل عند التواصل لمناقشة الترتيبات المناسبة." },
  { en: "How do I request a support team?", ar: "كيف أطلب فريق دعم؟", bodyEn: "Call +966 59 851 4436, message us on WhatsApp, or use the request form on this page. It helps to share the service type, site location, number of workers and required date.", bodyAr: "اتصل على ‎+966 59 851 4436‎ أو تواصل عبر واتساب أو استخدم نموذج الطلب في هذه الصفحة. يساعدنا أن نعرف نوع الخدمة وموقع العمل وعدد العمال والموعد المطلوب." },
  { en: "Can I contact you in Arabic or English?", ar: "هل يمكنني التواصل بالعربية أو الإنجليزية؟", bodyEn: "Yes. You can contact Bilal Ahmad Khan Field Support Services in Arabic or English by phone or WhatsApp.", bodyAr: "نعم، يمكنكم التواصل مع خدمات الدعم الميداني – بلال أحمد خان بالعربية أو الإنجليزية عبر الهاتف أو واتساب." },
] as const;
