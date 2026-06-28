import Navbar from "@/components/Layout/Navbar";
import Hero from "@/components/home/Hero";
import TrustedBy from "@/components/home/TrustedBy";
import Features from "@/components/home/Features";
import HowItWorks from "@/components/home/HowItWorks";
import Testimonials from "@/components/home/Testimonials";
import Pricing from "@/components/home/Pricing";
import CTA from "@/components/home/CTA";
import Contact from "@/components/home/Contact";
import Footer from "@/components/Layout/Footer";
export default function Home() {
  return (
    <>
      <Navbar />


      <main>
        <Hero />
        <TrustedBy />
        <Features />
        <HowItWorks />
        <Testimonials />
        <Pricing />
        <CTA />
        <Contact />
        <Footer />
      </main>
    </>
  );
}