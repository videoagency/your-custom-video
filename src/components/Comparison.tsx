import { comparisonRows } from "@/lib/video-offer";

const Comparison = () => (
  <section className="section-padding border-y border-border bg-muted/50" aria-labelledby="comparison-title">
    <div className="page-container">
      <h2 id="comparison-title" className="section-title mb-8">Us vs. a traditional agency</h2>
      <table className="comparison-table w-full table-fixed border-collapse text-left text-sm sm:text-[17px]">
        <colgroup><col className="w-[27%]" /><col className="w-[34%]" /><col className="w-[39%]" /></colgroup>
        <thead><tr className="border-b border-border"><th scope="col"><span className="sr-only">Compare</span></th><th scope="col" className="font-semibold">CustomVideos.AI</th><th scope="col" className="font-semibold text-muted-foreground">Traditional agency</th></tr></thead>
        <tbody>{comparisonRows.map(row => <tr key={row.category} className="border-b border-border last:border-0"><th scope="row" className="font-semibold">{row.category}</th><td className="font-semibold">{row.customVideos}</td><td className="text-muted-foreground">{row.traditional}</td></tr>)}</tbody>
      </table>
    </div>
  </section>
);
export default Comparison;
