import { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

type SharedProps = {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

type ButtonProps = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

type LinkProps = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

const styles = {
  primary:
    "bg-[linear-gradient(135deg,var(--accent),var(--accent-strong))] text-white shadow-glow hover:brightness-110",
  secondary:
    "border border-border bg-white/70 text-foreground hover:bg-white dark:bg-white/5 dark:hover:bg-white/10",
  ghost: "text-foreground/80 hover:text-foreground",
};

const baseClasses =
  "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]";

export function Button(props: ButtonProps | LinkProps) {
  const { children, variant = "primary", className, ...rest } = props;
  const classes = clsx(baseClasses, styles[variant], className);

  if ("href" in props) {
    return (
      <a className={classes} {...(rest as LinkProps)}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonProps)}>
      {children}
    </button>
  );
}
