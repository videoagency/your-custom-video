import LandingNav from "@/components/LandingNav";
import Hero from "@/components/Hero";
import Testimonials from "@/components/Testimonials";
import WhatWeCreate from "@/components/WhatWeCreate";
import HowItWorks from "@/components/HowItWorks";
import Comparison from "@/components/Comparison";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

const Index = () => (
  <>
    <LandingNav />
    <main>
      <Hero />
      <Testimonials />
      <WhatWeCreate />
      <HowItWorks />
      <Comparison />
      <Pricing />
      <FAQ />
      <FinalCTA />
    </main>
    <Footer />
  </>
);
export default Index;
