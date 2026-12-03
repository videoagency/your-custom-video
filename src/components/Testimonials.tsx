import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote: "Our conversions increased 42% after implementing CustomVideos.ai's product demos. The quality exceeded our expectations and the turnaround was incredibly fast.",
    author: "Jessica R.",
    role: "Marketing Director",
    rating: 5
  },
  {
    quote: "We used to wait weeks for video content. Now we get professional videos in just a few days. It's completely transformed our content strategy.",
    author: "Daniel M.",
    role: "Founder & CEO",
    rating: 5
  },
  {
    quote: "Game-changer for our e-commerce brand. The UGC-style ads they created performed better than anything we'd produced in-house or with traditional agencies.",
    author: "Amber T.",
    role: "E-commerce Manager",
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section className="section-padding" aria-label="Client testimonials">
      <div className="page-container">
        <div className="grid md:grid-cols-3 gap-5">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="bg-background border border-border p-6 rounded-lg flex flex-col"
            >
              <div className="flex gap-1 mb-4" aria-label={`${testimonial.rating} out of 5 stars`}>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-foreground text-foreground" />
                ))}
              </div>
              <p className="text-[17px] mb-5 leading-normal flex-1 text-foreground">{testimonial.quote}</p>
              <div className="pt-4 border-t border-border">
                <p className="font-semibold text-sm text-foreground">{testimonial.author}</p>
                <p className="text-sm text-muted-foreground mt-0.5">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
