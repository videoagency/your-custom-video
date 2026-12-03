const steps = ["Send your product and goal", "We script and produce it", "Review, revise once, publish"];
const HowItWorks = () => (
  <section className="section-padding border-t border-border" aria-labelledby="steps-title">
    <div className="page-container">
      <h2 id="steps-title" className="section-title mb-8">How it works</h2>
      <ol className="grid gap-8 md:grid-cols-3 md:gap-12">
        {steps.map((step, index) => (
          <li key={step} className="flex items-start gap-4 md:block">
            <span className="mb-5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-base font-semibold">0{index + 1}</span>
            <h3 className="pt-1 text-xl font-semibold leading-normal md:pt-0">{step}</h3>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
export default HowItWorks;
