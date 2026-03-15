"use client";

import { motion } from "framer-motion";
import {
  Languages,
  MessagesSquare,
  NotebookText,
  PhoneCall,
  Route,
  ScrollText,
  ShieldCheck,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const features = [
  { icon: PhoneCall, title: "24/7 AI Call Answering", text: "Capture nights, weekends, and overflow calls without adding headcount." },
  { icon: ShieldCheck, title: "Lead Qualification", text: "Filter tire-kickers and prioritize service requests that match your ideal jobs." },
  { icon: NotebookText, title: "Estimate Scheduling", text: "Book estimate visits directly into your workflow while callers are still engaged." },
  { icon: MessagesSquare, title: "SMS Follow Ups", text: "Automatically send confirmations, reminders, and next-step texts after every call." },
  { icon: Route, title: "CRM Integration", text: "Push notes, tags, and outcomes to your CRM, dispatch, or ops stack instantly." },
  { icon: ScrollText, title: "Call Transcripts", text: "Review full transcripts and summaries so your team always has the context." },
  { icon: Languages, title: "Multi-language support", text: "Serve diverse neighborhoods with natural, multilingual call handling." },
];

export function FeaturesSection() {
  return (
    <section id="features" className="section-padding">
      <Container>
        <SectionHeading
          eyebrow="Features"
          title="Everything a high-performing front desk would do, automated."
          description="Purpose-built voice workflows for busy contractors who need lead capture, qualification, and appointment booking to happen without friction."
          align="center"
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="glass-panel rounded-[28px] p-6 xl:col-span-1"
            >
              <feature.icon className="h-9 w-9 text-[var(--accent)]" />
              <h3 className="mt-5 text-xl font-semibold">{feature.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{feature.text}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
