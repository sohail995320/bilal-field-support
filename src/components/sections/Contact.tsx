import { useState, type FormEvent, type ReactNode } from "react";
import { Check, MapPin, MessageCircle, Phone, ArrowUpRight } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import { business, services, whatsappUrl } from "../../data/business";
import DirectionArrow from "../shared/DirectionArrow";
import { saveLead } from "../../lib/firebase";

export default function Contact({ service, onServiceChange }: { service: string; onServiceChange: (service: string) => void }) {
  const { isArabic, language } = useLanguage();
  const [preparedUrl, setPreparedUrl] = useState("");
  const [preparedFor, setPreparedFor] = useState({ language, service });
  const [formError, setFormError] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const phonePattern = /^\+?[0-9\s()\-]{7,20}$/;
  function validateField(name: string, raw: string) {
    const value = raw.trim();
    const msg = {
      required: isArabic ? "هذا الحقل مطلوب." : "This field is required.",
      phone: isArabic ? "أدخل رقم هاتف صحيحاً، مثال: ‎+966 5X XXX XXXX‎" : "Enter a valid phone number, e.g. +966 5X XXX XXXX.",
      service: isArabic ? "اختر الخدمة المطلوبة." : "Please select a service.",
    };
    if (["name", "location"].includes(name) && !value) return msg.required;
    if (name === "phone") {
      if (!value) return msg.required;
      const digits = value.replace(/\D/g, "");
      if (!phonePattern.test(value) || digits.length < 7 || digits.length > 15) return msg.phone;
    }
    if (name === "service" && !value) return msg.service;
    return "";
  }
  function fieldProps(name: string) {
    return {
      "aria-invalid": errors[name] ? true : undefined,
      "aria-describedby": errors[name] ? `inquiry-${name}-error` : undefined,
      onBlur: (e: { currentTarget: { value: string } }) => {
        const message = validateField(name, e.currentTarget.value);
        setErrors(prev => ({ ...prev, [name]: message }));
      },
    };
  }
  function errorText(name: string) {
    return errors[name] ? <p className="field-error" id={`inquiry-${name}-error`} role="alert">{errors[name]}</p> : null;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim() || "—";
    const nextErrors: Record<string, string> = {};
    for (const key of ["name", "phone", "service", "location"]) {
      const message = validateField(key, key === "service" ? service : String(data.get(key) ?? ""));
      if (message) nextErrors[key] = message;
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setFormError(true);
      const first = Object.keys(nextErrors)[0];
      document.getElementById(`inquiry-${first}`)?.focus();
      return;
    }
    setFormError(false);
    const selected = services.find(item => item.id === service);
    const serviceLabel = selected ? (isArabic ? selected.ar : selected.en) : (isArabic ? "أخرى / غير متأكد" : "Other / not sure");
    const labels = isArabic ? ["الاسم", "الشركة", "الهاتف / واتساب", "الخدمة المطلوبة", "عدد العمال", "الموقع", "التاريخ المطلوب", "تفاصيل إضافية"] : ["Name", "Company", "Phone / WhatsApp", "Required service", "Number of workers", "Location", "Required date", "Additional details"];
    const values = [value("name"), value("company"), value("phone"), serviceLabel, value("workers"), value("location"), value("date"), value("message")];
    const message = [isArabic ? "السلام عليكم، أرغب في طلب خدمات الدعم الميداني." : "Hello, I would like to request field support.", "", ...labels.map((label, index) => `${label}: ${values[index]}`)].join("\n");
    // Save the lead for the owner dashboard, then continue to WhatsApp.
    // Fire-and-forget: a save failure must never block the customer.
    void saveLead({
      name: value("name"), phone: value("phone"), service,
      location: value("location"), date: value("date"), message: value("message"),
      company: value("company"), workers: value("workers"),
    });
    const url = whatsappUrl(isArabic, message);
    setPreparedUrl(url);
    setPreparedFor({ language, service });
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return <section id="contact" className="section contact-section" aria-labelledby="contact-heading"><div className="container contact-grid">
    <div className="contact-copy"><p className="eyebrow">{isArabic ? "لنتحدث عن متطلباتكم" : "LET’S GET TO WORK"}</p><h2 id="contact-heading">{isArabic ? <>أخبرنا بما تحتاجه.<br /><em>ولنبدأ الحديث.</em></> : <>Tell us what you need.<br /><em>We’ll take it from there.</em></>}</h2><p>{isArabic ? "شاركنا نوع المهمة وموقع العمل والموعد المطلوب. سنتحدث معك مباشرة لمناقشة الدعم المناسب." : "Share the task, the location and when you need support. Speak with us directly about the right arrangements."}</p>
      <div className="contact-options">
        <a href={`tel:${business.phone}`}><span className="contact-icon"><Phone size={21} aria-hidden="true" /></span><span><small>{isArabic ? "اتصل بنا" : "CALL US"}</small>{" "}<strong dir="ltr">{business.phoneDisplay}</strong></span><ArrowUpRight className="contact-option-arrow" size={20} aria-hidden="true" /></a>
        <a href={whatsappUrl(isArabic)} target="_blank" rel="noopener noreferrer"><span className="contact-icon"><MessageCircle size={21} aria-hidden="true" /></span><span><small>{isArabic ? "واتساب" : "WHATSAPP"}</small>{" "}<strong>{isArabic ? "ابدأ محادثة مباشرة" : "Start a direct conversation"}</strong></span><ArrowUpRight className="contact-option-arrow" size={20} aria-hidden="true" /></a>
        <div><span className="contact-icon"><MapPin size={21} aria-hidden="true" /></span><span><small>{isArabic ? "الموقع" : "LOCATION"}</small>{" "}<strong>{isArabic ? "المملكة العربية السعودية" : "Kingdom of Saudi Arabia"}</strong></span></div>
      </div>
      <div className="inquiry-checklist"><h3>{isArabic ? "يساعدنا أن نعرف" : "Helpful to have ready"}</h3><ul>{(isArabic ? ["نوع الخدمة وموقع العمل", "عدد العمال والموعد المطلوب"] : ["Service type and site location", "Number of workers and required date"]).map(text => <li key={text}><Check size={16} aria-hidden="true" />{text}</li>)}</ul></div>
    </div>
    <div className="inquiry-panel"><div className="form-heading"><span className="form-heading-icon"><MessageCircle size={23} aria-hidden="true" /></span><div><h3>{isArabic ? "اطلب الدعم الميداني" : "Request field support"}</h3><p>{isArabic ? "أكمل التفاصيل، ثم راجع رسالتك في واتساب." : "Add your details, then review your message in WhatsApp."}</p></div></div>
      <form noValidate onSubmit={handleSubmit} onInput={event => { setPreparedUrl(""); setFormError(false); const target = event.target as HTMLInputElement; if (target.name && errors[target.name]) setErrors(prev => ({ ...prev, [target.name]: "" })); }}>
        <p className="required-note">{isArabic ? "الحقول المشار إليها بعلامة * مطلوبة." : "Fields marked * are required."}</p>
        <div className="form-grid">
          <Field id="inquiry-name" label={isArabic ? "الاسم *" : "Your name *"}><input id="inquiry-name" name="name" required {...fieldProps("name")} maxLength={100} autoComplete="name" placeholder={isArabic ? "الاسم الكامل" : "Full name"} className="form-control" />{errorText("name")}</Field>
          <Field id="inquiry-company" label={isArabic ? "الشركة" : "Company"}><input id="inquiry-company" name="company" maxLength={120} autoComplete="organization" placeholder={isArabic ? "اسم الشركة" : "Company name"} className="form-control" /></Field>
          <Field id="inquiry-phone" label={isArabic ? "الهاتف / واتساب *" : "Phone / WhatsApp *"}><input id="inquiry-phone" name="phone" type="tel" inputMode="tel" required maxLength={30} pattern="\+?[0-9\s()\-]{7,20}" title={isArabic ? "مثال: +966 5X XXX XXXX" : "Example: +966 5X XXX XXXX"} {...fieldProps("phone")} autoComplete="tel" dir="ltr" placeholder="+966 5X XXX XXXX" className="form-control" />{errorText("phone")}</Field>
          <Field id="inquiry-service" label={isArabic ? "الخدمة المطلوبة *" : "Required service *"}><select id="inquiry-service" name="service" required value={service} {...fieldProps("service")} onChange={event => { onServiceChange(event.target.value); setPreparedUrl(""); setErrors(prev => ({ ...prev, service: "" })); }} className="form-control"><option value="">{isArabic ? "اختر الخدمة" : "Select a service"}</option>{services.map(item => <option key={item.id} value={item.id}>{isArabic ? item.ar : item.en}</option>)}<option value="other">{isArabic ? "أخرى / غير متأكد" : "Other / not sure"}</option></select>{errorText("service")}</Field>
          <Field id="inquiry-workers" label={isArabic ? "عدد العمال" : "Number of workers"}><input id="inquiry-workers" name="workers" type="number" min="1" step="1" inputMode="numeric" placeholder={isArabic ? "مثال: ٥" : "e.g. 5"} className="form-control" /></Field>
          <Field id="inquiry-date" label={isArabic ? "التاريخ المطلوب" : "Required date"}><input id="inquiry-date" name="date" type="date" className="form-control" /></Field>
          <Field id="inquiry-location" label={isArabic ? "موقع العمل *" : "Site location *"} wide><input id="inquiry-location" name="location" required {...fieldProps("location")} maxLength={160} placeholder={isArabic ? "المدينة / موقع العمل" : "City / work site"} className="form-control" />{errorText("location")}</Field>
          <Field id="inquiry-message" label={isArabic ? "تفاصيل إضافية" : "Anything else we should know?"} wide><textarea id="inquiry-message" name="message" rows={3} maxLength={1500} placeholder={isArabic ? "أخبرنا بالمزيد عن طبيعة العمل..." : "A little more about the work…"} className="form-control" /></Field>
        </div>
        <button type="submit" className="button button-orange submit-button">{isArabic ? "متابعة عبر واتساب" : "Continue to WhatsApp"}<DirectionArrow /></button>
        {formError && <p className="form-error" role="alert">{isArabic ? "يرجى إدخال الاسم والهاتف والموقع، دون تركها فارغة." : "Please enter your name, phone and location; spaces alone are not valid."}</p>}
        {preparedUrl && preparedFor.language === language && preparedFor.service === service && <div className="form-status" role="status"><p>{isArabic ? "رسالتك جاهزة. راجعها واضغط إرسال في واتساب. إذا لم يفتح واتساب، استخدم الرابط أدناه." : "Your message is ready. Review it and press Send in WhatsApp. If WhatsApp did not open, use the link below."}</p><a href={preparedUrl} target="_blank" rel="noopener noreferrer">{isArabic ? "افتح رسالة واتساب" : "Open your WhatsApp message"}<DirectionArrow size={15} /></a></div>}
        <p className="form-note">{isArabic ? "يُحفظ طلبك لدينا لمتابعته، ثم يفتح واتساب برسالة جاهزة للمراجعة والإرسال." : "Your request is saved so we can follow up, then WhatsApp opens with a message for you to review and send."}</p>
      </form>
    </div>
  </div></section>;
}

function Field({ id, label, children, wide = false }: { id: string; label: string; children: ReactNode; wide?: boolean }) {
  return <div className={wide ? "field field-wide" : "field"}><label htmlFor={id}>{label}</label>{children}</div>;
}
