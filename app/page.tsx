import Header from "./components/Header";
import Hero from "./components/Hero";
import ServicesShowcase from "./components/ServicesShowcase";
import Stats from "./components/Stats";
import Services from "./components/Services";
import AboutStory from "./components/AboutStory";
import BeforeAfter from "./components/BeforeAfter";
import ProcessSteps from "./components/ProcessSteps";
import Testimonials from "./components/Testimonials";
import BookingSection from "./components/BookingSection";
import SiteFooter from "./components/SiteFooter";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stats />
        <Services />
        <ServicesShowcase />
        <AboutStory />
        <BeforeAfter />
        <ProcessSteps />
        <Testimonials />
        <BookingSection />
      </main>
      <SiteFooter />
    </>
  );
}
