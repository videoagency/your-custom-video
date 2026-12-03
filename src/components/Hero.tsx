import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import VideoSection from "./VideoSection";
import { scrollToSection } from "@/lib/section-navigation";

const Hero = () => (
  <section id="top" className="hero-section border-b border-border">
    <div className="page-container text-center">
      <h1 className="hero-title mx-auto max-w-5xl font-extrabold">Video ads and product demos in 7–14 days, from $300</h1>
      <p className="mx-auto mt-5 max-w-[65ch] text-[17px] leading-normal text-muted-foreground sm:text-lg">We script, produce and edit it for you. No crew, no studio, no agency retainer.</p>
      <div className="mx-auto mt-6 flex max-w-md flex-col items-center justify-center gap-3 sm:max-w-none sm:flex-row sm:gap-6">
        <Button asChild size="lg" className="h-12 w-full px-7 text-base font-semibold sm:w-auto"><a href="#pricing" onClick={scrollToSection}>Get my video <ArrowUpRight aria-hidden="true" /></a></Button>
        <Button asChild variant="link" className="h-11 w-full text-base font-semibold text-foreground sm:w-auto"><a href="#examples" onClick={scrollToSection}>See examples <ArrowDown aria-hidden="true" /></a></Button>
      </div>
      <VideoSection />
    </div>
  </section>
);
export default Hero;
