import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { bookingUrl } from "@/lib/video-offer";

const FinalCTA = () => (
  <section className="section-padding border-t border-border bg-muted/50">
    <div className="page-container text-center">
      <h2 className="section-title mx-auto max-w-3xl">Tell us what you're selling. We'll show you the video to make.</h2>
      <Button asChild size="lg" className="mt-8 h-12 w-full px-7 text-base font-semibold sm:w-auto"><a href={bookingUrl} target="_blank" rel="noopener noreferrer">Book my free call <ArrowUpRight aria-hidden="true" /></a></Button>
      <p className="mt-4 text-sm text-muted-foreground">No pressure, no hard sell.</p>
    </div>
  </section>
);
export default FinalCTA;
