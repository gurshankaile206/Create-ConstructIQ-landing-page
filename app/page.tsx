import { CtaSection } from "@/components/sections/cta";
import { DemoSection } from "@/components/sections/demo";
import { FeaturesSection } from "@/components/sections/features";
import { HeroSection } from "@/components/sections/hero";
import { IndustriesSection } from "@/components/sections/industries";
import { PricingSection } from "@/components/sections/pricing";
import { ProblemSection } from "@/components/sections/problem";
import { RoiSection } from "@/components/sections/roi";
import { SolutionSection } from "@/components/sections/solution";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <main>
      <SiteHeader />
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <FeaturesSection />
      <DemoSection />
      <IndustriesSection />
      <RoiSection />
      <PricingSection />
      <TestimonialsSection />
      <CtaSection />
      <SiteFooter />
    </main>
  );
}
