import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import ContactStrip from "@/components/ContactStrip";
import PricingSection from "@/components/PricingSection";
import HighlightsStrip from "@/components/HighlightsStrip";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <ContactStrip />
        <PricingSection />
        <HighlightsStrip />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
