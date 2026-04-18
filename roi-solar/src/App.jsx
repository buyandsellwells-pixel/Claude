import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import TrustStrip from "./components/TrustStrip.jsx";
import WhySwitch from "./components/WhySwitch.jsx";
import HowItWorks from "./components/HowItWorks.jsx";
import ProjectGallery from "./components/ProjectGallery.jsx";
import FounderStory from "./components/FounderStory.jsx";
import Reviews from "./components/Reviews.jsx";
import SolarStorage from "./components/SolarStorage.jsx";
import ConsultationForm from "./components/ConsultationForm.jsx";
import FAQ from "./components/FAQ.jsx";
import Footer from "./components/Footer.jsx";
import MobileCTABar from "./components/MobileCTABar.jsx";
import useScrollReveal from "./hooks/useScrollReveal.js";

export default function App() {
  useScrollReveal();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-bg)] pb-20 md:pb-0">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TrustStrip />
        <WhySwitch />
        <HowItWorks />
        <ProjectGallery />
        <FounderStory />
        <Reviews />
        <SolarStorage />
        <ConsultationForm />
        <FAQ />
      </main>
      <Footer />
      <MobileCTABar />
    </div>
  );
}
