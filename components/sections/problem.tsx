"use client";

import { motion } from "framer-motion";
import { AlertTriangle, Clock3, HardHat, PhoneOff } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const problems = [
  {
    icon: PhoneOff,
    title: "Missed calls become lost revenue",
    description: "Every voicemail left unanswered is a homeowner who is already calling the next contractor.",
  },
  {
    icon: HardHat,
    title: "Teams are on job sites, not in the office",
    description: "Field crews cannot stop mid-install to answer, qualify, and route every inbound inquiry.",
  },
  {
    icon: Clock3,
    title: "Slow follow-up kills close rates",
    description: "The longer it takes to respond, the colder the lead becomes and the harder the job is to win.",
  },
  {
    icon: AlertTriangle,
    title: "Intake is inconsistent",
    description: "Manual note-taking means missing project details, budget signals, and scheduling windows.",
  },
];

export function ProblemSection() {
  return (
    <section id="problem" className="section-padding">
      <Container>
        <SectionHeading
          eyebrow="The Problem"
          title="Construction leads do not wait for someone to get back to the truck."
          description="Contractors lose momentum when calls hit voicemail, front-desk capacity runs thin, or crews are too busy onsite to answer the phone."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {problems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="glass-panel rounded-[28px] p-6"
            >
              <item.icon className="h-10 w-10 text-[var(--accent)]" />
              <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
