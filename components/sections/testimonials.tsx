"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const testimonials = [
  {
    quote: "We used to lose weekend roofing leads constantly. Now every caller gets answered, qualified, and booked before my team even sees the Monday inbox.",
    author: "Jake Morrison",
    role: "Owner, Summit Ridge Roofing",
  },
  {
    quote: "The AI handles overflow better than voicemail ever could. Homeowners get fast answers, and our dispatch coordinator gets clean notes instead of messy callbacks.",
    author: "Melissa Chen",
    role: "Operations Manager, BrightLine HVAC",
  },
  {
    quote: "What surprised us most was how natural it sounded. Customers assume they're talking to a real office assistant until the estimate is already on the calendar.",
    author: "Andre Ruiz",
    role: "Founder, Precision Home Services",
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="section-padding">
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title="Built to feel invisible to your customers and obvious to your revenue."
          description="Mock examples of the kind of contractor feedback this category of product is designed to earn."
          align="center"
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.author}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="glass-panel rounded-[28px] p-7"
            >
              <p className="text-base leading-8 text-foreground/90">"{item.quote}"</p>
              <div className="mt-8 border-t border-white/10 pt-5">
                <p className="font-semibold">{item.author}</p>
                <p className="text-sm text-muted">{item.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
