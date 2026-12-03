import { Play } from "lucide-react";

const videoTypes = ["Product Demo", "UGC-Style Ad", "Explainer", "Social Short"];
const WhatWeCreate = () => (
  <section id="examples" className="section-padding border-t border-border" aria-labelledby="examples-title">
    <div className="page-container">
      <h2 id="examples-title" className="section-title mb-8">See what we make</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {videoTypes.map((type, index) => (
          <figure key={type}>
            <div className="example-placeholder relative flex aspect-video items-center justify-center overflow-hidden rounded-lg border border-border bg-muted">
              <span className="absolute left-4 top-3 text-sm font-semibold text-muted-foreground">0{index + 1}</span>
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-background text-muted-foreground"><Play className="h-5 w-5" aria-hidden="true" /></span>
              <span className="absolute bottom-3 left-4 text-sm text-muted-foreground">Video placeholder</span>
            </div>
            <figcaption className="mt-3 text-lg font-semibold">{type}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);
export default WhatWeCreate;
