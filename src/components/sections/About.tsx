"use client";

import Image from "next/image";
import { Shield, Award, MapPin } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

const badges = [
  { icon: Shield, label: "Licensed & Insured" },
  { icon: Award, label: "Bonded" },
  { icon: MapPin, label: "Locally Owned" },
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <AnimateOnScroll>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/gallery-kitchen-3.jpg"
                alt="Modern kitchen with wood accent wall and floating shelves"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              {/* Accent border */}
              <div className="absolute -bottom-3 -right-3 w-full h-full rounded-2xl border-2 border-accent-brass/20 -z-10" />
            </div>
          </AnimateOnScroll>

          {/* Content */}
          <AnimateOnScroll delay={2}>
            <SectionHeading
              label="About Us"
              title="Your Trusted Partner for Home Renovations in Alaska"
              align="left"
            />
            <div className="space-y-5 text-charcoal-light/80 leading-relaxed -mt-6">
              <p>
                Far North Construction LLC is a locally owned and operated
                renovation company based in Anchorage, Alaska. We specialize in
                transforming homes through thoughtful design and quality
                craftsmanship, bringing modern living to Alaskan families.
              </p>
              <p>
                Whether it&apos;s a complete kitchen overhaul, a bathroom
                renovation, or a full interior remodel, our team brings the
                expertise, reliability, and attention to detail that your project
                deserves. We are licensed, bonded, and insured — giving you peace
                of mind from the first consultation to the final walk-through.
              </p>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-4 mt-8">
              {badges.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2.5 bg-off-white rounded-full px-5 py-2.5"
                >
                  <Icon className="w-4.5 h-4.5 text-accent-brass" />
                  <span className="text-sm font-medium text-charcoal">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
