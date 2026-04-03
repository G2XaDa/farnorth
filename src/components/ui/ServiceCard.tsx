import { type ServiceItem } from "@/lib/constants";

export default function ServiceCard({ icon: Icon, title, description }: ServiceItem) {
  return (
    <div className="group relative bg-white rounded-2xl p-8 border border-warm-gray/50 hover-lift cursor-default overflow-hidden">
      {/* Subtle gradient reveal on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent-brass/[0.03] via-transparent to-accent-brass/[0.06] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative z-10">
        <div className="mb-5 inline-flex items-center justify-center w-14 h-14 rounded-xl bg-off-white text-accent-brass transition-all duration-400 ease-out group-hover:bg-accent-brass group-hover:text-white group-hover:scale-110 group-hover:rotate-3 group-hover:shadow-lg">
          <Icon className="w-7 h-7 transition-transform duration-300 group-hover:scale-110" strokeWidth={1.5} />
        </div>
        <h3 className="text-xl font-semibold mb-3 text-charcoal font-heading transition-colors duration-300 group-hover:text-charcoal-dark">
          {title}
        </h3>
        <p className="text-charcoal-light/70 leading-relaxed transition-colors duration-300 group-hover:text-charcoal-light/90">
          {description}
        </p>
      </div>

      {/* Accent bar at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent-brass scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
    </div>
  );
}
