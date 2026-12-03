import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { offer } from "@/lib/video-offer";

const questions = [
  ["How long does it take?", `${offer.deliveryDays[0]}–${offer.deliveryDays[1]} days.`],
  ["How many revisions do I get?", offer.revisionRounds === 1 ? "One professional revision round." : `${offer.revisionRounds} professional revision rounds.`],
  ["Do I need to write the script?", offer.scriptingIncluded ? "No, scripting is included." : "Scripting is not included."],
  ["Do I own the video?", offer.commercialRightsIncluded ? "Every package includes full commercial rights." : "Commercial rights are not included."],
  ["Do I need to film or hire actors?", offer.filmingOrActorsRequired ? "Yes." : "No."],
];

const FAQ = () => (
  <section className="section-padding border-t border-border" aria-labelledby="faq-title">
    <div className="page-container grid gap-8 md:grid-cols-[1fr_2fr] md:gap-16">
      <h2 id="faq-title" className="section-title">FAQ</h2>
      <Accordion type="single" collapsible>
        {questions.map(([question, answer], i) => (
          <AccordionItem value={`faq-${i}`} key={question}>
            <AccordionTrigger className="gap-4 py-5 text-left text-lg font-semibold hover:no-underline">{question}</AccordionTrigger>
            <AccordionContent className="text-[17px] leading-relaxed text-muted-foreground">
              {answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);
export default FAQ;
