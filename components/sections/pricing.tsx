"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Starter",
    price: "$499",
    description: "For owner-operators and small crews getting every call covered.",
    features: ["1 AI voice agent", "24/7 call answering", "Lead capture + transcripts", "Basic SMS confirmations"],
  },
  {
    name: "Growth",
    price: "$1,249",
    featured: true,
    description: "For growing service businesses that want deeper qualification and scheduling.",
    features: ["Everything in Starter", "Advanced lead qualification", "Estimate scheduling", "CRM integration", "Multi-language support"],
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For multi-location teams with custom workflows, routing, and reporting needs.",
    features: ["Unlimited call flows", "Priority onboarding", "Custom integrations", "Dedicated success manager"],
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="section-padding">
      <Container>
        <SectionHeading
          eyebrow="Pricing"
          title="Plans that scale from one office line to a multi-branch operation."
          description="Start with a focused deployment, then layer in richer qualification, automation, and reporting as volume grows."
          align="center"
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className={`rounded-[32px] p-[1px] ${plan.featured ? "bg-[linear-gradient(135deg,var(--accent),var(--accent-warm))]" : "bg-white/10"}`}
            >
              <div className="glass-panel h-full rounded-[31px] p-8">
                {plan.featured ? (
                  <div className="mb-5 inline-flex rounded-full bg-[linear-gradient(135deg,var(--accent),var(--accent-warm))] px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-white">
                    Most Popular
                  </div>
                ) : null}
                <h3 className="text-2xl font-semibold">{plan.name}</h3>
                <div className="mt-5 text-4xl font-semibold tracking-tight">
                  {plan.price}
                  <span className="text-base text-muted">{plan.price !== "Custom" ? "/mo" : ""}</span>
                </div>
                <p className="mt-4 min-h-14 text-sm leading-7 text-muted">{plan.description}</p>
                <Button href="#cta" className="mt-8 w-full" variant={plan.featured ? "primary" : "secondary"}>
                  Book a Demo
                </Button>
                <div className="mt-8 space-y-4">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3 text-sm text-muted">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
