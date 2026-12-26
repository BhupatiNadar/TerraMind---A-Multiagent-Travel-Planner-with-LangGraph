import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import About from "@/components/landing/About";
import HowItWorks from "@/components/landing/HowItWorks";
import WhyTerraMind from "@/components/landing/WhyTerraMind";
import Footer from "@/components/landing/Footer";

export const instant = false;

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#0B1220] text-white">
      <Navbar />
      <Hero />
      <Features />
      <About />
      <HowItWorks />
      <WhyTerraMind />
      <Footer />
    </main>
  );
}