"use client";

import { motion } from "framer-motion";
import { Play, Volume2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";

const transcript = [
  { speaker: "Caller", text: "Hi, I need someone to look at a leak in my roof after last night's storm." },
  { speaker: "ConstructIQ AI", text: "Absolutely. Is the leak active right now, and what zip code is the property in?" },
  { speaker: "Caller", text: "Yes, it's dripping into the hallway. We're in 78704." },
  { speaker: "ConstructIQ AI", text: "Thanks. I can book an emergency estimate for tomorrow at 9:30 AM and text you confirmation now." },
];

export function DemoSection() {
  return (
    <section id="demo" className="section-padding">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <SectionHeading
            eyebrow="Listen In"
            title="A demo experience that feels like a real inbound job call."
            description="Show prospects how your AI agent handles urgency, asks the right questions, and ends every conversation with a clear next action."
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="glass-panel rounded-[32px] p-6 sm:p-8"
          >
            <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-[var(--accent)]">AI Call Demo</p>
                <h3 className="mt-2 text-2xl font-semibold">Storm damage lead intake</h3>
              </div>
              <div className="flex gap-3">
                <Button variant="secondary">
                  <Volume2 className="mr-2 h-4 w-4" />
                  Preview Voice
                </Button>
                <Button>
                  <Play className="mr-2 h-4 w-4" />
                  Play Demo
                </Button>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {transcript.map((line, index) => (
                <div
                  key={`${line.speaker}-${index}`}
                  className={`max-w-[90%] rounded-3xl px-5 py-4 text-sm leading-7 ${
                    line.speaker === "ConstructIQ AI"
                      ? "ml-auto bg-[linear-gradient(135deg,var(--accent),var(--accent-strong))] text-white"
                      : "border border-white/10 bg-white/5 text-foreground"
                  }`}
                >
                  <p className="mb-1 text-xs font-semibold uppercase tracking-[0.22em] opacity-80">{line.speaker}</p>
                  <p>{line.text}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
