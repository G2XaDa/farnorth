"use client";

import { MapPin, Phone, Mail, Clock } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import { BUSINESS } from "@/lib/constants";

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28 relative overflow-hidden" style={{ backgroundColor: "#1A1A1A", color: "rgba(255,255,255,0.8)" }}>
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll>
          <SectionHeading
            label="Get in Touch"
            title="Ready to Transform Your Home?"
            subtitle="Contact us today for a free consultation and estimate. We'd love to discuss your renovation vision."
            light
          />
        </AnimateOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact Info */}
          <AnimateOnScroll>
            <div className="space-y-8">
              <div className="space-y-5">
                {[
                  {
                    icon: MapPin,
                    title: "Location",
                    detail: `${BUSINESS.address}\nServing ${BUSINESS.serviceAreas}`,
                    href: undefined as string | undefined,
                  },
                  {
                    icon: Phone,
                    title: "Phone",
                    detail: BUSINESS.phoneDisplay,
                    href: `tel:${BUSINESS.phone}`,
                  },
                  {
                    icon: Mail,
                    title: "Email",
                    detail: BUSINESS.email,
                    href: `mailto:${BUSINESS.email}`,
                  },
                  {
                    icon: Clock,
                    title: "Hours",
                    detail: "Monday – Friday: 8:00 AM – 6:00 PM\nSaturday: By Appointment",
                    href: undefined as string | undefined,
                  },
                ].map(({ icon: Icon, title, detail, href }) => (
                  <div key={title} className="group flex items-start gap-4 p-3 -mx-3 rounded-xl transition-all duration-300 hover:bg-white/5">
                    <div className="shrink-0 w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-110" style={{ backgroundColor: "rgba(255,255,255,0.1)" }}>
                      <Icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" style={{ color: "#B8963E" }} />
                    </div>
                    <div>
                      <h4 className="font-medium mb-1" style={{ color: "#FFFFFF" }}>{title}</h4>
                      {href ? (
                        <a href={href} className="text-sm hover:text-white transition-colors duration-200" style={{ color: "rgba(255,255,255,0.75)" }}>
                          {detail}
                        </a>
                      ) : (
                        <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.75)" }}>
                          {detail.split("\n").map((line, i) => (
                            <span key={i}>{line}{i === 0 && <br />}</span>
                          ))}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Button href={`tel:${BUSINESS.phone}`} variant="secondary" size="lg">
                  <Phone className="w-4 h-4" />
                  Call Now
                </Button>
                <Button href={`mailto:${BUSINESS.email}`} variant="outline" size="lg">
                  <Mail className="w-4 h-4" />
                  Email Us
                </Button>
              </div>
            </div>
          </AnimateOnScroll>

          {/* Contact Form */}
          <AnimateOnScroll delay={2}>
            <form
              className="backdrop-blur-sm rounded-2xl p-8 space-y-5 transition-all duration-500"
              style={{ backgroundColor: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }}
              onSubmit={(e) => e.preventDefault()}
            >
              <h3 className="text-xl font-semibold font-heading mb-2" style={{ color: "#FFFFFF" }}>
                Request a Free Estimate
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm mb-1.5" style={{ color: "rgba(255,255,255,0.7)" }}>
                    Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="input-glow w-full rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-300"
                    style={{ backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.15)", color: "#FFFFFF" }}
                  />
                </div>
                <div>
                  <label className="block text-sm mb-1.5" style={{ color: "rgba(255,255,255,0.7)" }}>
                    Phone
                  </label>
                  <input
                    type="tel"
                    placeholder="(907) 000-0000"
                    className="input-glow w-full rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-300"
                    style={{ backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.15)", color: "#FFFFFF" }}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm mb-1.5" style={{ color: "rgba(255,255,255,0.7)" }}>
                  Email
                </label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="input-glow w-full rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-300"
                  style={{ backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.15)", color: "#FFFFFF" }}
                />
              </div>

              <div>
                <label className="block text-sm mb-1.5" style={{ color: "rgba(255,255,255,0.7)" }}>
                  Tell us about your project
                </label>
                <textarea
                  rows={4}
                  placeholder="Describe your renovation goals..."
                  className="input-glow w-full rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-300 resize-none"
                  style={{ backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.15)", color: "#FFFFFF" }}
                />
              </div>

              <button
                type="submit"
                className="btn-ripple w-full font-medium py-3.5 rounded-full cursor-pointer transition-all duration-300 hover:-translate-y-1 active:translate-y-0 active:scale-[0.98]"
                style={{ backgroundColor: "#B8963E", color: "#FFFFFF" }}
              >
                Send Message
              </button>
              <p className="text-xs text-center" style={{ color: "rgba(255,255,255,0.4)" }}>
                We typically respond within 24 hours.
              </p>
            </form>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
