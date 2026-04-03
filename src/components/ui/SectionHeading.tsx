import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
}

export default function SectionHeading({
  label,
  title,
  subtitle,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12 md:mb-16",
        align === "center" ? "text-center" : "text-left"
      )}
    >
      {label && (
        <span
          className={cn(
            "inline-block text-sm font-semibold uppercase tracking-[0.2em] mb-3",
            light ? "text-accent-brass/80" : "text-accent-brass"
          )}
        >
          {label}
        </span>
      )}
      <h2
        className={cn(
          "font-heading text-3xl md:text-4xl lg:text-[2.75rem] leading-tight",
          light ? "!text-white" : "text-charcoal"
        )}
        style={light ? { color: "#FFFFFF" } : undefined}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-4 max-w-2xl text-lg leading-relaxed",
            align === "center" ? "mx-auto" : "",
            light ? "" : "text-charcoal-light/70"
          )}
          style={light ? { color: "rgba(255,255,255,0.85)" } : undefined}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
