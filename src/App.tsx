import { lazy, Suspense, useEffect, useState } from "react";
import { services } from "./data/business";
import { useLanguage } from "./i18n/LanguageContext";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import Services from "./components/sections/Services";
import WhyChooseUs from "./components/sections/WhyChooseUs";
import About from "./components/sections/About";
import Industries from "./components/sections/Industries";
import HowItWorks from "./components/sections/HowItWorks";
import Contact from "./components/sections/Contact";
import Faq from "./components/sections/Faq";
import Footer from "./components/layout/Footer";

const OwnerDashboard = lazy(() => import("./components/OwnerDashboard"));

function App() {
  const [service, setService] = useState(() => {
    const match = window.location.hash.match(/service=([a-z-]+)/);
    return match && services.some(s => s.id === match[1]) ? match[1] : "";
  });
  const { isArabic } = useLanguage();
  const [isOwnerRoute, setIsOwnerRoute] = useState(() => window.location.hash.startsWith("#owner"));

  useEffect(() => {
    const onRoute = () => setIsOwnerRoute(window.location.hash.startsWith("#owner"));
    addEventListener("hashchange", onRoute);
    return () => removeEventListener("hashchange", onRoute);
  }, []);

  useEffect(() => {
    const onHash = () => {
      const match = window.location.hash.match(/service=([a-z-]+)/);
      if (match && services.some(s => s.id === match[1])) setService(match[1]);
      if (window.location.hash.startsWith("#contact")) {
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      }
    };
    addEventListener("hashchange", onHash);
    if (window.location.hash.startsWith("#contact?")) onHash();
    return () => removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const progress = document.querySelector<HTMLElement>(".scroll-progress");
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight;
        if (progress) progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
        document.documentElement.style.setProperty("--scroll-y", String(Math.min(scrollY, 900)));
        ticking = false;
      });
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });

    const revealEls = Array.from(document.querySelectorAll<HTMLElement>(
      ".section-heading,.service-card,.why-benefits article,.industry-card,.other-industries article,.process-grid li,.faq-item,.benefits-inner > div,.about-values li,.inquiry-panel,.contact-options > a,.contact-options > div"
    ));
    let io: IntersectionObserver | undefined;
    if (!reduced && "IntersectionObserver" in window) {
      revealEls.forEach((el, i) => {
        el.classList.add("will-reveal");
        el.style.setProperty("--reveal-delay", `${(i % 4) * 90}ms`);
      });
      io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add("inview"); io?.unobserve(e.target); }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
      revealEls.forEach((el) => io?.observe(el));
    }

    const counters = Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));
    let cio: IntersectionObserver | undefined;
    const runCounter = (el: HTMLElement) => {
      const target = Number(el.dataset.count || 0);
      if (reduced) { el.textContent = String(target); return; }
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / 1200, 1);
        el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    if ("IntersectionObserver" in window) {
      cio = new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) { runCounter(e.target as HTMLElement); cio?.unobserve(e.target); } });
      }, { threshold: 0.4 });
      counters.forEach((el) => cio?.observe(el));
    } else counters.forEach(runCounter);

    const tiltCards = Array.from(document.querySelectorAll<HTMLElement>(".service-card,.industry-card"));
    const onMove = (e: PointerEvent) => {
      const card = e.currentTarget as HTMLElement;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      card.style.setProperty("--mx", `${x * 100}%`);
      card.style.setProperty("--my", `${y * 100}%`);
      if (!reduced && matchMedia("(hover:hover)").matches) {
        card.style.setProperty("--tilt-x", `${(0.5 - y) * 5}deg`);
        card.style.setProperty("--tilt-y", `${(x - 0.5) * 6}deg`);
      }
    };
    const onLeave = (e: PointerEvent) => {
      const card = e.currentTarget as HTMLElement;
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
    };
    tiltCards.forEach((c) => { c.addEventListener("pointermove", onMove); c.addEventListener("pointerleave", onLeave); });

    return () => {
      removeEventListener("scroll", onScroll);
      io?.disconnect(); cio?.disconnect();
      tiltCards.forEach((c) => { c.removeEventListener("pointermove", onMove); c.removeEventListener("pointerleave", onLeave); });
    };
  }, [isArabic]);

  if (isOwnerRoute) {
    return (
      <Suspense fallback={<p style={{ padding: 24, fontSize: 18 }}>Loading…</p>}>
        <OwnerDashboard />
      </Suspense>
    );
  }

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <a className="skip-link" href="#main-content">{isArabic ? "انتقل إلى المحتوى" : "Skip to content"}</a>
      <Navbar />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Services onRequest={setService} />
        <WhyChooseUs />
        <About />
        <Industries />
        <HowItWorks />
        <Faq />
        <Contact service={service} onServiceChange={setService} />
      </main>
      <Footer />
    </>
  );
}

export default App;
