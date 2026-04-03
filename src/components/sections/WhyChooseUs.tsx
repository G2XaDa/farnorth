"use client";

import { TRUST_ITEMS } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll>
          <SectionHeading
            label="Why Choose Us"
            title="Built on Trust, Delivered with Care"
            subtitle="We bring professionalism, reliability, and craftsmanship to every renovation project."
          />
        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {TRUST_ITEMS.map((item, i) => {
            const Icon = item.icon;
            return (
              <AnimateOnScroll key={item.title} delay={Math.min(i + 1, 6) as 1 | 2 | 3 | 4 | 5 | 6}>
                <div className="group flex gap-5 p-5 rounded-2xl transition-all duration-300 hover:bg-off-white cursor-default">
                  <div className="shrink-0 w-14 h-14 rounded-xl bg-off-white flex items-center justify-center text-accent-brass transition-all duration-400 ease-out group-hover:bg-accent-brass group-hover:text-white group-hover:scale-110 group-hover:rotate-3 group-hover:shadow-lg">
                    <Icon className="w-6 h-6" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-charcoal mb-1.5 font-heading transition-colors duration-200 group-hover:text-charcoal-dark">
                      {item.title}
                    </h3>
                    <p className="text-sm text-charcoal-light/70 leading-relaxed transition-colors duration-200 group-hover:text-charcoal-light/90">
                      {item.description}
                    </p>
                  </div>
                </div>
              </AnimateOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
