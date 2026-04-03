"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { BUSINESS } from "@/lib/constants";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-kitchen.jpg"
          alt="Beautiful modern kitchen renovation by Far North Construction"
          fill
          priority
          sizes="100vw"
          className={`object-cover transition-transform duration-[2000ms] ease-out ${loaded ? "scale-100" : "scale-110"}`}
        />
      </div>

      {/* HEAVY dark overlay — hardcoded so text is always readable */}
      <div className="absolute inset-0" style={{ backgroundColor: "rgba(10, 10, 10, 0.75)" }} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(10,10,10,0.6), rgba(10,10,10,0.2))" }} />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-32 md:py-40">
        <div className="max-w-2xl">
          <span
            className={`inline-block text-sm font-semibold uppercase tracking-[0.25em] mb-6 transition-all duration-700 delay-300 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ color: "#B8963E" }}
          >
            Anchorage & Eagle River, Alaska
          </span>
          <h1
            className={`font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-bold leading-[1.08] mb-7 transition-all duration-700 delay-500 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{ color: "#FFFFFF", textShadow: "0 2px 20px rgba(0,0,0,0.5)" }}
          >
            {BUSINESS.tagline}
          </h1>
          <p
            className={`text-lg sm:text-xl leading-relaxed mb-10 max-w-xl transition-all duration-700 delay-700 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{ color: "rgba(255,255,255,0.92)", textShadow: "0 1px 10px rgba(0,0,0,0.3)" }}
          >
            Licensed, bonded, and insured — from the first consultation to the
            final walk-through, we deliver premium home renovations you can trust.
          </p>
          <div
            className={`flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-900 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          >
            <Button href="#contact" variant="secondary" size="lg">
              Get a Free Estimate
            </Button>
            <Button href="#projects" variant="outline" size="lg">
              View Our Work
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 transition-all duration-700 delay-[1200ms] ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
      >
        <span style={{ color: "rgba(255,255,255,0.5)" }} className="text-xs uppercase tracking-[0.2em]">Scroll</span>
        <ArrowDown className="w-4 h-4 animate-bounce" style={{ color: "rgba(255,255,255,0.5)" }} />
      </div>
    </section>
  );
}
