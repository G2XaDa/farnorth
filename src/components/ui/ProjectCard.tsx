import Image from "next/image";

interface ProjectCardProps {
  src: string;
  alt: string;
  category: string;
  className?: string;
}

export default function ProjectCard({ src, alt, category, className = "" }: ProjectCardProps) {
  return (
    <div className={`group relative overflow-hidden rounded-2xl cursor-pointer ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover transition-all duration-700 ease-out group-hover:scale-110 group-hover:brightness-110"
      />
      {/* Permanent subtle bottom gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/30 via-transparent to-transparent" />
      {/* Hover overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/70 via-charcoal-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />

      {/* Category tag slides up */}
      <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
        <span className="inline-block bg-white text-charcoal-dark text-sm font-medium px-4 py-2 rounded-full shadow-lg">
          {category}
        </span>
      </div>

      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute -top-8 -right-8 w-16 h-16 bg-accent-brass/80 rotate-45" />
      </div>
    </div>
  );
}
