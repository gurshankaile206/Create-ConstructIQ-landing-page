"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const industries = [
  "General Contractors",
  "Roofing",
  "HVAC",
  "Plumbing",
  "Electrical",
  "Remodeling Companies",
];

export function IndustriesSection() {
  return (
    <section id="industries" className="section-padding">
      <Container>
        <SectionHeading
          eyebrow="Built For"
          title="Configured for the contractors who win by answering first."
          description="Tailor your AI call flows around the exact project types, dispatch rules, and qualification criteria your team uses every day."
          align="center"
        />
        <div className="mt-14 overflow-hidden rounded-[32px] border border-white/10">
          <div className="flex min-w-max animate-marquee gap-5 px-5 py-6">
            {[...industries, ...industries].map((item, index) => (
              <motion.div
                key={`${item}-${index}`}
                whileHover={{ y: -6 }}
                className="glass-panel whitespace-nowrap rounded-full px-6 py-4 text-sm font-semibold tracking-wide"
              >
                {item}
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
