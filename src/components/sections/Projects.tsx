"use client";

import { GALLERY_IMAGES } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/ui/ProjectCard";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

export default function Projects() {
  return (
    <section id="projects" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll>
          <SectionHeading
            label="Our Work"
            title="Featured Renovation Projects"
            subtitle="Every project is a testament to our commitment to quality craftsmanship and thoughtful design."
          />
        </AnimateOnScroll>

        {/* Bento-style gallery grid */}
        <AnimateOnScroll>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 auto-rows-[280px]">
            {/* Row 1: Large + Small */}
            <ProjectCard
              {...GALLERY_IMAGES[0]}
              className="lg:col-span-2 lg:row-span-1"
            />
            <ProjectCard {...GALLERY_IMAGES[1]} />

            {/* Row 2: Small + Large */}
            <ProjectCard {...GALLERY_IMAGES[2]} />
            <ProjectCard
              {...GALLERY_IMAGES[3]}
              className="lg:col-span-2 lg:row-span-1"
            />

            {/* Row 3: Three equal */}
            <ProjectCard {...GALLERY_IMAGES[4]} />
            <ProjectCard {...GALLERY_IMAGES[5]} />
            <ProjectCard {...GALLERY_IMAGES[6]} />

            {/* Row 4: Two wide */}
            <ProjectCard
              {...GALLERY_IMAGES[7]}
              className="md:col-span-1 lg:col-span-1"
            />
            <ProjectCard
              {...GALLERY_IMAGES[8]}
              className="lg:col-span-2"
            />
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
