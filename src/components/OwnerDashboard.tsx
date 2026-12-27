import { useEffect, useMemo, useState, type FormEvent } from "react";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, type User } from "firebase/auth";
import { collection, doc, onSnapshot, orderBy, query, updateDoc, type Timestamp } from "firebase/firestore";
import { CheckCircle2, Clock, Inbox, LogOut, MessageCircle, Phone, Search } from "lucide-react";
import { firebaseReady, getFirebase } from "../lib/firebase";
import { services } from "../data/business";
import { useLanguage } from "../i18n/LanguageContext";

interface Lead {
  id: string;
  name: string;
  phone: string;
  service: string;
  location: string;
  date: string;
  message: string;
  company?: string;
  workers?: string;
  status: "pending" | "done";
  createdAt?: Timestamp;
}

const t = {
  en: {
    title: "Owner Dashboard", sub: "Customer requests from your website",
    login: "Owner Login", email: "Email", password: "Password", signIn: "Sign In",
    signingIn: "Signing in…", wrong: "Email or password is incorrect. Please try again.",
    pending: "Pending", done: "Done", total: "Total requests",
    search: "Search name, phone, service, location…",
    all: "All", whatsapp: "WhatsApp Customer", call: "Call", markDone: "Mark Done", markPending: "Mark Pending",
    empty: "No requests yet. When a customer sends the website form, it will appear here.",
    noMatch: "No requests match your search.",
    neededDate: "Needed date", workers: "Workers", company: "Company", received: "Received",
    logout: "Log Out", back: "← Back to website", loading: "Loading requests…",
    setupTitle: "Dashboard setup needed",
    setupBody: "Firebase web config is not set yet. In Firebase Console (project bilal-field-support): register a Web app to get apiKey + appId, enable Email/Password sign-in, create the owner user, create Firestore, publish firestore.rules, then rebuild with VITE_FIREBASE_API_KEY and VITE_FIREBASE_APP_ID.",
    other: "Other / not sure",
  },
  ar: {
    title: "لوحة تحكم المالك", sub: "طلبات العملاء من موقعك",
    login: "تسجيل دخول المالك", email: "البريد الإلكتروني", password: "كلمة المرور", signIn: "تسجيل الدخول",
    signingIn: "جارٍ تسجيل الدخول…", wrong: "البريد الإلكتروني أو كلمة المرور غير صحيحة. حاول مرة أخرى.",
    pending: "قيد الانتظار", done: "تم", total: "إجمالي الطلبات",
    search: "ابحث بالاسم أو الهاتف أو الخدمة أو الموقع…",
    all: "الكل", whatsapp: "واتساب العميل", call: "اتصال", markDone: "وضع علامة تم", markPending: "إرجاع لقيد الانتظار",
    empty: "لا توجد طلبات بعد. عندما يرسل عميل نموذج الموقع، سيظهر هنا.",
    noMatch: "لا توجد طلبات مطابقة لبحثك.",
    neededDate: "التاريخ المطلوب", workers: "العمال", company: "الشركة", received: "تم الاستلام",
    logout: "تسجيل الخروج", back: "العودة إلى الموقع ←", loading: "جارٍ تحميل الطلبات…",
    setupTitle: "يلزم إعداد لوحة التحكم",
    setupBody: "لم يتم ضبط إعدادات Firebase بعد. راجع خطوات الإعداد في وحدة تحكم Firebase لمشروع bilal-field-support.",
    other: "أخرى / غير متأكد",
  },
};

export default function OwnerDashboard() {
  const { isArabic, toggleLanguage } = useLanguage();
  const L = isArabic ? t.ar : t.en;
  const [user, setUser] = useState<User | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "pending" | "done">("all");
  const [search, setSearch] = useState("");
  const [loginError, setLoginError] = useState("");
  const [signingIn, setSigningIn] = useState(false);

  useEffect(() => {
    const fbPromise = getFirebase();
    if (!fbPromise) { setAuthChecked(true); setLoading(false); return; }
    let unsub: (() => void) | undefined;
    let cancelled = false;
    void fbPromise.then((fb) => {
      if (!cancelled) unsub = onAuthStateChanged(fb.auth, (u) => { setUser(u); setAuthChecked(true); });
    });
    return () => { cancelled = true; unsub?.(); };
  }, []);

  useEffect(() => {
    const fbPromise = getFirebase();
    if (!fbPromise || !user) { setLeads([]); setLoading(false); return; }
    setLoading(true);
    let unsub: (() => void) | undefined;
    let cancelled = false;
    void fbPromise.then((fb) => {
      if (cancelled) return;
      const q = query(collection(fb.db, "leads"), orderBy("createdAt", "desc"));
      unsub = onSnapshot(q, (snap) => {
        setLeads(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Lead, "id">) })));
        setLoading(false);
      }, () => setLoading(false));
    });
    return () => { cancelled = true; unsub?.(); };
  }, [user]);

  const counts = useMemo(() => ({
    pending: leads.filter((l) => l.status !== "done").length,
    done: leads.filter((l) => l.status === "done").length,
    total: leads.length,
  }), [leads]);

  const visible = leads.filter((l) => {
    if (filter === "pending" && l.status === "done") return false;
    if (filter === "done" && l.status !== "done") return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return [l.name, l.phone, l.service, l.location, l.company || ""].join(" ").toLowerCase().includes(q);
  });

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fbPromise = getFirebase();
    if (!fbPromise) return;
    const fb = await fbPromise;
    const data = new FormData(e.currentTarget);
    setSigningIn(true); setLoginError("");
    try {
      await signInWithEmailAndPassword(fb.auth, String(data.get("email") || "").trim(), String(data.get("password") || ""));
    } catch {
      setLoginError(L.wrong);
    } finally { setSigningIn(false); }
  }

  async function toggleStatus(lead: Lead) {
    const fbPromise = getFirebase();
    if (!fbPromise) return;
    const fb = await fbPromise;
    await updateDoc(doc(fb.db, "leads", lead.id), { status: lead.status === "done" ? "pending" : "done" });
  }

  const serviceLabel = (id: string) => {
    const s = services.find((x) => x.id === id);
    return s ? (isArabic ? s.ar : s.en) : L.other;
  };
  const waLink = (lead: Lead) => {
    const digits = lead.phone.replace(/\D/g, "");
    const msg = isArabic
      ? `السلام عليكم ${lead.name}، معك بلال لخدمات الدعم الميداني بخصوص طلبك (${serviceLabel(lead.service)}).`
      : `Hello ${lead.name}, this is Bilal Field Support about your request (${serviceLabel(lead.service)}).`;
    return `https://wa.me/${digits}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="owner-page">
      <header className="owner-header">
        <div>
          <h1>{L.title}</h1>
          <p>{L.sub}</p>
        </div>
        <div className="owner-header-actions">
          <button type="button" className="owner-lang" onClick={toggleLanguage}>{isArabic ? "English" : "العربية"}</button>
          {user && (
            <button type="button" className="owner-lang" onClick={() => { const fbPromise = getFirebase(); if (fbPromise) void fbPromise.then((fb) => signOut(fb.auth)); }}>
              <LogOut size={18} aria-hidden="true" /> {L.logout}
            </button>
          )}
        </div>
      </header>

      <main className="owner-main">
        {!firebaseReady ? (
          <section className="owner-card owner-setup" role="alert">
            <h2>{L.setupTitle}</h2>
            <p>{L.setupBody}</p>
          </section>
        ) : !authChecked ? (
          <p className="owner-note">{L.loading}</p>
        ) : !user ? (
          <form className="owner-card owner-login" onSubmit={handleLogin}>
            <h2>{L.login}</h2>
            <label htmlFor="owner-email">{L.email}</label>
            <input id="owner-email" name="email" type="email" required autoComplete="email" className="owner-input" dir="ltr" />
            <label htmlFor="owner-password">{L.password}</label>
            <input id="owner-password" name="password" type="password" required autoComplete="current-password" className="owner-input" dir="ltr" />
            {loginError && <p className="field-error" role="alert">{loginError}</p>}
            <button type="submit" className="owner-big-btn owner-btn-orange" disabled={signingIn}>
              {signingIn ? L.signingIn : L.signIn}
            </button>
          </form>
        ) : (
          <>
            <section className="owner-stats" aria-label={L.total}>
              <button type="button" className={`owner-stat${filter === "pending" ? " active" : ""}`} onClick={() => setFilter("pending")}>
                <Clock size={26} aria-hidden="true" /><strong>{counts.pending}</strong><span>{L.pending}</span>
              </button>
              <button type="button" className={`owner-stat${filter === "done" ? " active" : ""}`} onClick={() => setFilter("done")}>
                <CheckCircle2 size={26} aria-hidden="true" /><strong>{counts.done}</strong><span>{L.done}</span>
              </button>
              <button type="button" className={`owner-stat${filter === "all" ? " active" : ""}`} onClick={() => setFilter("all")}>
                <Inbox size={26} aria-hidden="true" /><strong>{counts.total}</strong><span>{L.total}</span>
              </button>
            </section>

            <div className="owner-search">
              <Search size={20} aria-hidden="true" />
              <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder={L.search} aria-label={L.search} className="owner-input" />
            </div>
            <div className="owner-filters" role="group" aria-label={L.all}>
              {(["all", "pending", "done"] as const).map((f) => (
                <button key={f} type="button" className={filter === f ? "active" : ""} onClick={() => setFilter(f)} aria-pressed={filter === f}>
                  {f === "all" ? L.all : f === "pending" ? L.pending : L.done}
                </button>
              ))}
            </div>

            {loading ? <p className="owner-note">{L.loading}</p>
              : leads.length === 0 ? <p className="owner-note">{L.empty}</p>
              : visible.length === 0 ? <p className="owner-note">{L.noMatch}</p>
              : visible.map((lead) => (
                <article key={lead.id} className={`owner-card owner-lead${lead.status === "done" ? " is-done" : ""}`}>
                  <div className="owner-lead-head">
                    <h2>{lead.name}</h2>
                    <span className={`owner-badge${lead.status === "done" ? " done" : ""}`}>
                      {lead.status === "done" ? `✅ ${L.done}` : `🟠 ${L.pending}`}
                    </span>
                  </div>
                  <p className="owner-lead-service">{serviceLabel(lead.service)}</p>
                  <dl className="owner-lead-meta">
                    <div><dt>{isArabic ? "الهاتف" : "Phone"}</dt><dd dir="ltr">{lead.phone}</dd></div>
                    <div><dt>{isArabic ? "الموقع" : "Location"}</dt><dd>{lead.location}</dd></div>
                    {lead.date && lead.date !== "—" && <div><dt>{L.neededDate}</dt><dd>{lead.date}</dd></div>}
                    {lead.workers && lead.workers !== "—" && <div><dt>{L.workers}</dt><dd>{lead.workers}</dd></div>}
                    {lead.company && lead.company !== "—" && <div><dt>{L.company}</dt><dd>{lead.company}</dd></div>}
                    {lead.createdAt && <div><dt>{L.received}</dt><dd>{lead.createdAt.toDate().toLocaleString(isArabic ? "ar-SA" : "en-GB")}</dd></div>}
                  </dl>
                  {lead.message && lead.message !== "—" && <p className="owner-lead-message">{lead.message}</p>}
                  <div className="owner-lead-actions">
                    <a className="owner-big-btn owner-btn-wa" href={waLink(lead)} target="_blank" rel="noopener noreferrer">
                      <MessageCircle size={22} aria-hidden="true" /> {L.whatsapp}
                    </a>
                    <a className="owner-big-btn owner-btn-navy" href={`tel:${lead.phone.replace(/[\s()\-]/g, "")}`}>
                      <Phone size={22} aria-hidden="true" /> {L.call}
                    </a>
                    <button type="button" className="owner-big-btn owner-btn-outline" onClick={() => void toggleStatus(lead)}>
                      {lead.status === "done" ? `↩ ${L.markPending}` : `✅ ${L.markDone}`}
                    </button>
                  </div>
                </article>
              ))}
          </>
        )}
        <p className="owner-back"><a href="#home">{L.back}</a></p>
      </main>
    </div>
  );
}
