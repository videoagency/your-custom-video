import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { bookingUrl, packages } from "@/lib/video-offer";

const Pricing = () => (
  <section id="pricing" className="section-padding" aria-labelledby="pricing-title">
    <div className="page-container">
      <h2 id="pricing-title" className="section-title mb-10">Pricing</h2>
      <div className="grid items-stretch gap-6 md:grid-cols-3">
        {packages.map(tier => (
          <article key={tier.name} className={`relative flex flex-col rounded-lg border bg-background p-6 lg:p-7 ${tier.popular ? "border-primary ring-1 ring-primary" : "border-border"}`}>
            {tier.popular && <span className="absolute -top-3 left-5 rounded bg-primary px-3 py-1 text-sm font-semibold text-primary-foreground">Most popular</span>}
            <h3 className="text-lg font-semibold">{tier.name}</h3>
            <p className="mt-3 text-[32px] font-extrabold leading-tight lg:text-4xl">{tier.price}</p>
            <dl className="my-7 space-y-3 border-t border-border pt-5 text-base text-muted-foreground">
              <div className="flex flex-wrap justify-between gap-x-2"><dt>Video length</dt><dd>To be added</dd></div>
              <div className="flex flex-wrap justify-between gap-x-2"><dt>Number of videos</dt><dd>To be added</dd></div>
            </dl>
            {tier.name === "Starter" ? (
              <Dialog><DialogTrigger asChild><Button size="lg" className="mt-auto h-12 w-full text-base font-semibold">Order now <ArrowUpRight aria-hidden="true" /></Button></DialogTrigger><DialogContent><DialogHeader><DialogTitle>Starter checkout placeholder</DialogTitle><DialogDescription className="text-base">The order link hasn’t been added yet.</DialogDescription></DialogHeader><Button asChild className="h-12 text-base font-semibold"><a href={bookingUrl} target="_blank" rel="noopener noreferrer">Book a call <ArrowUpRight aria-hidden="true" /></a></Button></DialogContent></Dialog>
            ) : <Button asChild size="lg" className="mt-auto h-12 w-full text-base font-semibold"><a href={bookingUrl} target="_blank" rel="noopener noreferrer">Book a call <ArrowUpRight aria-hidden="true" /></a></Button>}
          </article>
        ))}
      </div>
      <p className="mx-auto mt-8 max-w-[65ch] text-center text-[17px] leading-normal text-muted-foreground">Every video includes scripting, creative direction, editing, one revision round and full commercial rights.</p>
    </div>
  </section>
);
export default Pricing;
