import { useState } from "react";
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

function App() {
  const [service, setService] = useState("");
  const { isArabic } = useLanguage();
  return (
    <>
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
