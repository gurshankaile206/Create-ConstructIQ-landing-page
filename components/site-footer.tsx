import { PhoneCall } from "lucide-react";
import { Container } from "@/components/ui/container";

const footerLinks = [
  { label: "LinkedIn", href: "#" },
  { label: "X", href: "#" },
  { label: "Privacy Policy", href: "#" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 py-10">
      <Container className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <a href="#top" className="flex items-center gap-3 text-sm font-semibold tracking-[0.22em]">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--accent),var(--accent-warm))] text-white">
              <PhoneCall className="h-5 w-5" />
            </span>
            CONSTRUCTIQ
          </a>
          <p className="mt-4 text-sm text-muted">AI voice agents for contractors who want every lead answered.</p>
        </div>
        <div className="flex flex-col gap-4 text-sm text-muted md:items-end">
          <div className="flex flex-wrap gap-5">
            {footerLinks.map((link) => (
              <a key={link.label} href={link.href} className="transition hover:text-foreground">
                {link.label}
              </a>
            ))}
          </div>
          <a href="mailto:hello@constructiq.ai" className="transition hover:text-foreground">
            hello@constructiq.ai
          </a>
        </div>
      </Container>
    </footer>
  );
}
