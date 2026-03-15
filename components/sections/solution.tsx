"use client";

import { motion } from "framer-motion";
import { CalendarCheck2, ClipboardList, PhoneIncoming, Workflow } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const steps = [
  {
    icon: PhoneIncoming,
    title: "Answers calls instantly",
    text: "Your AI agent picks up on the first ring with a natural voice and branded greeting.",
  },
  {
    icon: ClipboardList,
    title: "Collects job details",
    text: "It asks qualifying questions about service type, urgency, location, and project scope.",
  },
  {
    icon: CalendarCheck2,
    title: "Schedules appointments",
    text: "Qualified leads are booked into estimate windows without back-and-forth phone tag.",
  },
  {
    icon: Workflow,
    title: "Syncs with your systems",
    text: "Every call summary, transcript, and next step flows into your CRM and workflow tools.",
  },
];

export function SolutionSection() {
  return (
    <section id="solution" className="section-padding">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionHeading
            eyebrow="The Solution"
            title="A voice agent trained to handle the first 5 minutes better than your busiest office line."
            description="ConstructIQ turns inbound calls into structured jobs-to-be-done so your team can keep building while the pipeline keeps moving."
          />
          <div className="space-y-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="glass-panel flex gap-5 rounded-[28px] p-6"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--accent),var(--accent-warm))] text-white">
                  <step.icon className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">
                    Step {index + 1}
                  </div>
                  <h3 className="mt-2 text-xl font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted">{step.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
