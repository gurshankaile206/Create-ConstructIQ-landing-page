"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

const waveformHeights = [36, 52, 28, 68, 40, 60, 22, 58, 34, 74, 44, 54, 30, 64, 38, 50];

export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden section-padding">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="glass-panel inline-flex items-center gap-3 rounded-full px-4 py-2 text-sm text-muted">
              <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              Voice AI built for field-first service businesses
            </div>
            <h1 className="mt-8 max-w-3xl text-balance font-heading text-5xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Never Miss Another Construction Lead
            </h1>
            <p className="mt-6 max-w-2xl text-balance text-lg leading-8 text-muted sm:text-xl">
              AI voice agents that answer calls, qualify jobs, and book estimates for contractors 24/7.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button href="#cta" className="group">
                Book a Demo
                <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-0.5" />
              </Button>
              <Button href="#demo" variant="secondary">
                <Play className="mr-2 h-4 w-4" />
                Listen to AI Call
              </Button>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-muted">
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 fill-current text-amber-400" />
                <span>Always-on call answering</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 fill-current text-amber-400" />
                <span>Instant estimate booking</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 fill-current text-amber-400" />
                <span>CRM and SMS automation</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute inset-0 -z-10 bg-grid bg-[size:32px_32px] opacity-30" />
            <div className="glass-panel relative overflow-hidden rounded-[32px] p-6 shadow-glow">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.18),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(249,115,22,0.16),transparent_30%)]" />
              <div className="relative rounded-[28px] border border-white/10 bg-[color:var(--surface-strong)] p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted">Live Voice Agent</p>
                    <p className="mt-1 text-2xl font-semibold">Incoming call detected</p>
                  </div>
                  <div className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-emerald-400">
                    Active
                  </div>
                </div>

                <div className="mt-8 flex h-40 items-end justify-between gap-2 rounded-[24px] border border-white/10 bg-slate-950/75 px-5 py-6">
                  {waveformHeights.map((height, index) => (
                    <span
                      key={index}
                      className="w-full origin-bottom rounded-full bg-[linear-gradient(180deg,var(--accent),var(--accent-warm))] animate-pulseLine"
                      style={{ height, animationDelay: `${index * 0.08}s` }}
                    />
                  ))}
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-muted">Caller intent</p>
                    <p className="mt-2 text-lg font-semibold">Roof leak estimate</p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-muted">Action taken</p>
                    <p className="mt-2 text-lg font-semibold">Booked Tuesday, 9:30 AM</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
