"use client";

import { Menu, PhoneCall } from "lucide-react";
import { useState } from "react";
import clsx from "clsx";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ThemeToggle } from "@/components/theme-toggle";

const navItems = [
  { label: "Why Now", href: "#problem" },
  { label: "Features", href: "#features" },
  { label: "Demo", href: "#demo" },
  { label: "Industries", href: "#industries" },
  { label: "Pricing", href: "#pricing" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[color:var(--background)]/75 backdrop-blur-xl">
      <Container className="flex items-center justify-between gap-6 py-4">
        <a href="#top" className="flex items-center gap-3 text-sm font-semibold tracking-[0.22em] text-foreground">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--accent),var(--accent-warm))] text-white shadow-glow">
            <PhoneCall className="h-5 w-5" />
          </span>
          CONSTRUCTIQ
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-sm text-muted transition hover:text-foreground">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Button href="#cta">Book a Demo</Button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle menu"
        >
          <Menu className="h-5 w-5" />
        </button>
      </Container>

      <div className={clsx("border-t border-white/10 lg:hidden", open ? "block" : "hidden")}>
        <Container className="flex flex-col gap-5 py-5">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-muted transition hover:text-foreground"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Button href="#cta" className="flex-1">
              Book a Demo
            </Button>
          </div>
        </Container>
      </div>
    </header>
  );
}
