"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BadgeDollarSign, TimerReset, Workflow } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const benefits = [
  {
    icon: ArrowUpRight,
    title: "More booked jobs",
    text: "Capture and convert high-intent callers before they move on to another contractor.",
  },
  {
    icon: TimerReset,
    title: "Faster response",
    text: "Answer in seconds instead of hours, even when every crew is fully booked.",
  },
  {
    icon: Workflow,
    title: "Automated admin",
    text: "Free your office staff from repetitive intake and follow-up tasks.",
  },
];

export function RoiSection() {
  return (
    <section id="roi" className="section-padding">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="glass-panel rounded-[32px] p-8">
            <div className="inline-flex items-center gap-3 rounded-full border border-amber-400/20 bg-amber-400/10 px-4 py-2 text-sm text-amber-500">
              <BadgeDollarSign className="h-4 w-4" />
              Revenue Impact
            </div>
            <p className="mt-8 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Contractors lose up to 40% of inbound leads due to missed calls.
            </p>
            <p className="mt-5 max-w-xl text-base leading-8 text-muted">
              With AI handling every first-touch conversation, your team spends less time chasing voicemails and more time closing work.
            </p>
          </div>
          <div>
            <SectionHeading
              eyebrow="ROI"
              title="Turn phone traffic into a measurable pipeline advantage."
              description="The impact is simple: more conversations answered, more projects qualified, and more estimate slots filled without adding admin overhead."
            />
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="glass-panel rounded-[28px] p-6"
                >
                  <benefit.icon className="h-9 w-9 text-[var(--accent)]" />
                  <h3 className="mt-5 text-xl font-semibold">{benefit.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{benefit.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
