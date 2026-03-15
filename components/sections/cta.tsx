import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function CtaSection() {
  return (
    <section id="cta" className="section-padding">
      <Container>
        <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-[linear-gradient(135deg,#082f49,#0f172a_45%,#1d4ed8_100%)] px-8 py-14 text-white shadow-glow sm:px-12 lg:px-16">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.26),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(249,115,22,0.16),transparent_30%)]" />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-200">Ready to convert more calls?</p>
              <h2 className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
                Turn missed calls into booked jobs.
              </h2>
              <p className="mt-4 text-base leading-8 text-slate-200">
                Give your team an always-on AI receptionist trained for construction workflows, urgent service calls, and estimate scheduling.
              </p>
            </div>
            <Button href="mailto:demo@constructiq.ai" className="bg-white text-slate-950 hover:bg-slate-100">
              Book a Demo
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
