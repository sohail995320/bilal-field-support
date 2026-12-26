import { useEffect, useRef, useState } from "react";
import { Menu, X, Phone, MapPin, Globe2 } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import { business, navigation } from "../../data/business";
import Brand from "../shared/Brand";
import DirectionArrow from "../shared/DirectionArrow";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isArabic, toggleLanguage } = useLanguage();
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); }
    };
    const onOutside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("pointerdown", onOutside); };
  }, [menuOpen]);

  return <header className="site-header" ref={header}>
    <div className="contact-bar"><div className="container contact-bar-inner">
      <span><MapPin size={12} aria-hidden="true" />{isArabic ? "خدمات الدعم الميداني والقوى العاملة · المملكة العربية السعودية" : "Field support & manpower · Kingdom of Saudi Arabia"}</span>
      <a href={`tel:${business.phone}`}><Phone size={12} aria-hidden="true" /><bdi>{business.phoneDisplay}</bdi></a>
    </div></div>
    <div className="main-nav"><div className="container nav-inner">
      <Brand />
      <nav className="desktop-nav" aria-label={isArabic ? "التنقل الرئيسي" : "Main navigation"}>
        {navigation.map(item => <a key={item.id} href={`#${item.id}`}>{isArabic ? item.ar : item.en}</a>)}
      </nav>
      <div className="nav-actions">
        <button className="language-button" type="button" onClick={() => { toggleLanguage(); setMenuOpen(false); }} aria-label={isArabic ? "Switch to English" : "التبديل إلى العربية"} lang={isArabic ? "en" : "ar"}>
          <Globe2 size={16} aria-hidden="true" /><span>{isArabic ? "English" : "العربية"}</span>
        </button>
        <a className="button button-orange nav-request" href="#contact">{isArabic ? "اطلب فريق دعم" : "Request a team"}<DirectionArrow size={16} /></a>
        <button className="menu-button" type="button" ref={menuButton} aria-controls="mobile-navigation" aria-expanded={menuOpen} aria-label={isArabic ? (menuOpen ? "إغلاق القائمة" : "فتح القائمة") : (menuOpen ? "Close menu" : "Open menu")} onClick={() => setMenuOpen(v => !v)}>
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
    </div></div>
    <nav id="mobile-navigation" className="mobile-nav" hidden={!menuOpen} aria-label={isArabic ? "قائمة الهاتف" : "Mobile navigation"}>
      <div className="container">{navigation.map(item => <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)}>{isArabic ? item.ar : item.en}<DirectionArrow size={16} /></a>)}</div>
    </nav>
  </header>;
}
export default Navbar;
