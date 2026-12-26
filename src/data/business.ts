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
