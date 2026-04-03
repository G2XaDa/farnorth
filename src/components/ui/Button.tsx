"use client";

import { cn } from "@/lib/cn";
import { type ButtonHTMLAttributes, type AnchorHTMLAttributes, useRef } from "react";

type Variant = "primary" | "secondary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

interface BaseProps {
  variant?: Variant;
  size?: Size;
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type ButtonAsLink = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-charcoal-dark text-white hover:bg-charcoal border-charcoal-dark hover:border-charcoal hover:shadow-[0_8px_30px_rgba(26,26,26,0.3)]",
  secondary:
    "bg-accent-brass text-white hover:bg-accent-wood border-accent-brass hover:border-accent-wood hover:shadow-[0_8px_30px_rgba(184,150,62,0.35)] pulse-glow",
  outline:
    "bg-transparent text-white border-white/50 hover:bg-white/15 hover:border-white hover:shadow-[0_8px_30px_rgba(255,255,255,0.1)]",
  ghost:
    "bg-transparent text-charcoal-dark border-transparent hover:bg-charcoal-dark/5",
};

const sizeStyles: Record<Size, string> = {
  sm: "px-5 py-2.5 text-sm",
  md: "px-7 py-3 text-base",
  lg: "px-9 py-4 text-lg",
};

export default function Button(props: ButtonProps) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const {
    variant = "primary",
    size = "md",
    className,
    ...rest
  } = props;

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty("--ripple-x", `${x}%`);
    el.style.setProperty("--ripple-y", `${y}%`);
  };

  const classes = cn(
    "btn-ripple inline-flex items-center justify-center gap-2 rounded-full border-2 font-medium cursor-pointer",
    "transition-all duration-300 ease-out",
    "hover:-translate-y-1 active:translate-y-0 active:scale-[0.98] active:transition-[transform_0.1s]",
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  if (props.href !== undefined) {
    const { variant: _v, size: _s, ...linkProps } = rest as ButtonAsLink & BaseProps;
    return (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        className={classes}
        onMouseMove={handleMouseMove}
        {...(linkProps as AnchorHTMLAttributes<HTMLAnchorElement>)}
      />
    );
  }

  const { variant: _v, size: _s, ...btnProps } = rest as ButtonAsButton & BaseProps;
  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      className={classes}
      onMouseMove={handleMouseMove}
      {...(btnProps as ButtonHTMLAttributes<HTMLButtonElement>)}
    />
  );
}
