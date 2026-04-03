"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { MapPin, Mail, Phone, Menu, X } from "lucide-react";
import { NAV_LINKS, BUSINESS } from "@/lib/constants";
import { cn } from "@/lib/cn";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.replace("#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Utility Bar */}
      <div
        className={cn(
          "bg-charcoal-dark text-white/80 transition-all duration-500 ease-out overflow-hidden",
          scrolled ? "max-h-0 py-0 opacity-0" : "max-h-16 py-2.5 opacity-100"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between text-xs">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-accent-brass" />
              {BUSINESS.serviceAreas}
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-6">
            <a
              href={`mailto:${BUSINESS.email}`}
              className="flex items-center gap-1.5 hover:text-white transition-colors duration-200"
            >
              <Mail className="w-3.5 h-3.5 text-accent-brass" />
              {BUSINESS.email}
            </a>
            <a
              href={`tel:${BUSINESS.phone}`}
              className="flex items-center gap-1.5 hover:text-white transition-colors duration-200"
            >
              <Phone className="w-3.5 h-3.5 text-accent-brass" />
              {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main Header + Nav */}
      <div
        className={cn(
          "bg-white transition-all duration-500 ease-out",
          scrolled && "navbar-scrolled"
        )}
      >
        {/* Brand Row */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between py-4">
          <a href="#home" className="group flex items-center gap-3">
            <Image
              src="/images/logo.jpg"
              alt="Far North Construction LLC"
              width={52}
              height={40}
              className="object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <div className="hidden sm:block">
              <span className="block text-xl font-bold text-charcoal font-heading leading-tight transition-colors duration-200 group-hover:text-accent-wood">
                Far North
              </span>
              <span className="block text-[0.65rem] uppercase tracking-[0.25em] text-charcoal-light/60 font-medium">
                Construction LLC
              </span>
            </div>
          </a>

          {/* Desktop: phone CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:${BUSINESS.phone}`}
              className="link-underline flex items-center gap-2 text-sm font-medium text-charcoal-dark hover:text-accent-brass transition-colors duration-200"
            >
              <Phone className="w-4 h-4" />
              {BUSINESS.phoneDisplay}
            </a>
            <a
              href="#contact"
              className="btn-ripple bg-charcoal-dark text-white text-sm font-medium px-6 py-2.5 rounded-full transition-all duration-300 hover:bg-charcoal hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(26,26,26,0.25)] active:translate-y-0 active:scale-[0.97] active:transition-[transform_0.1s]"
            >
              Free Estimate
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-charcoal-dark hover:bg-off-white rounded-lg transition-all duration-200 active:scale-90"
            aria-label="Toggle menu"
          >
            <div className="relative w-6 h-6">
              <Menu className={cn("w-6 h-6 absolute inset-0 transition-all duration-300", mobileOpen ? "opacity-0 rotate-90 scale-75" : "opacity-100 rotate-0 scale-100")} />
              <X className={cn("w-6 h-6 absolute inset-0 transition-all duration-300", mobileOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-75")} />
            </div>
          </button>
        </div>

        {/* Navigation Row (Desktop) */}
        <div className="hidden lg:block border-t border-warm-gray/50 pb-3 pt-3">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
            <nav className="inline-flex items-center gap-1 bg-off-white rounded-full px-2 py-1.5 shadow-inner shadow-charcoal-dark/[0.03]">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative px-5 py-2 rounded-full text-sm font-medium transition-all duration-300",
                    activeSection === link.href
                      ? "bg-charcoal-dark text-white shadow-md shadow-charcoal-dark/30"
                      : "text-charcoal-light hover:text-charcoal-dark hover:bg-white/80 active:scale-95 active:transition-[transform_0.1s]"
                  )}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "lg:hidden fixed inset-0 top-0 z-40 transition-all duration-400",
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      >
        <div
          className={cn(
            "absolute inset-0 bg-charcoal-dark/50 backdrop-blur-md transition-opacity duration-400",
            mobileOpen ? "opacity-100" : "opacity-0"
          )}
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={cn(
            "absolute top-0 right-0 w-80 max-w-[85vw] h-full bg-white shadow-2xl flex flex-col transition-transform duration-400 ease-out",
            mobileOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex items-center justify-between p-5 border-b border-warm-gray/50">
            <span className="font-bold text-charcoal font-heading">
              Menu
            </span>
            <button
              onClick={() => setMobileOpen(false)}
              className="p-2 text-charcoal-light hover:bg-off-white rounded-lg transition-all duration-200 active:scale-90"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <nav className="flex flex-col p-5 gap-1">
            {NAV_LINKS.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "px-4 py-3.5 rounded-xl text-base font-medium transition-all duration-300 active:scale-[0.97]",
                  activeSection === link.href
                    ? "bg-charcoal-dark text-white shadow-md"
                    : "text-charcoal-light hover:bg-off-white hover:translate-x-1"
                )}
                style={{
                  transitionDelay: mobileOpen ? `${i * 50}ms` : "0ms",
                  opacity: mobileOpen ? 1 : 0,
                  transform: mobileOpen ? undefined : "translateX(20px)",
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-auto p-5 border-t border-warm-gray/50 space-y-3">
            <a
              href={`tel:${BUSINESS.phone}`}
              className="flex items-center gap-2 text-sm text-charcoal-light hover:text-accent-brass transition-colors duration-200"
            >
              <Phone className="w-4 h-4 text-accent-brass" />
              {BUSINESS.phoneDisplay}
            </a>
            <a
              href={`mailto:${BUSINESS.email}`}
              className="flex items-center gap-2 text-sm text-charcoal-light hover:text-accent-brass transition-colors duration-200"
            >
              <Mail className="w-4 h-4 text-accent-brass" />
              {BUSINESS.email}
            </a>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center bg-charcoal-dark text-white text-sm font-medium px-6 py-3.5 rounded-full mt-3 transition-all duration-300 hover:bg-charcoal active:scale-[0.97]"
            >
              Free Estimate
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
