"use client";

import { BEFORE_AFTER_PAIRS } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";
import ComparisonSlider from "@/components/ui/ComparisonSlider";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

export default function BeforeAfter() {
  return (
    <section className="py-20 md:py-28 bg-off-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll>
          <SectionHeading
            label="Transformations"
            title="See the Difference We Make"
            subtitle="Drag the slider to compare before and after — real projects, real results."
          />
        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {BEFORE_AFTER_PAIRS.map((pair, i) => (
            <AnimateOnScroll key={pair.label} delay={Math.min(i + 1, 3) as 1 | 2 | 3}>
              <ComparisonSlider {...pair} />
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
