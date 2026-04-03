import {
  Home,
  Bath,
  ChefHat,
  Paintbrush,
  Flame,
  Wrench,
  Building,
  Shield,
  Award,
  MapPin,
  MessageSquare,
  Clock,
  Heart,
  type LucideIcon,
} from "lucide-react";

export const BUSINESS = {
  name: "Far North Construction LLC",
  shortName: "Far North Construction",
  phone: "+1 907-947-0262",
  phoneDisplay: "(907) 947-0262",
  email: "farnorthconstructionak@gmail.com",
  address: "Anchorage, AK, United States, 99507",
  serviceAreas: "Anchorage & Eagle River, AK",
  tagline: "Transforming Alaskan Homes with Expert Craftsmanship",
  description:
    "Licensed, bonded, and insured home renovation contractor serving Anchorage and Eagle River, Alaska. Premium kitchen remodels, bathroom renovations, interior remodels, and more.",
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

export interface ServiceItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const SERVICES: ServiceItem[] = [
  {
    icon: ChefHat,
    title: "Kitchen Remodels",
    description:
      "Complete kitchen transformations including cabinetry, countertops, backsplash, flooring, and modern fixtures that elevate your daily living.",
  },
  {
    icon: Bath,
    title: "Bathroom Renovations",
    description:
      "From vanity upgrades to full bathroom overhauls with custom tile work, glass enclosures, and premium finishes.",
  },
  {
    icon: Home,
    title: "Interior Remodels",
    description:
      "Open-concept conversions, room additions, and full interior renovations that reimagine your living space.",
  },
  {
    icon: Paintbrush,
    title: "Flooring & Finish Work",
    description:
      "Hardwood, luxury vinyl, tile installation, trim carpentry, and detail work that brings every room together.",
  },
  {
    icon: Flame,
    title: "Custom Fireplaces & Features",
    description:
      "Stone fireplaces, built-in shelving, accent walls, and custom architectural features that add character.",
  },
  {
    icon: Wrench,
    title: "General Home Improvements",
    description:
      "Painting, drywall, lighting upgrades, door and window replacements, and handyman-level improvements done right.",
  },
  {
    icon: Building,
    title: "Full Home Renovations",
    description:
      "Comprehensive whole-home renovation projects that modernize every room, planned and executed start to finish.",
  },
];

export interface TrustItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const TRUST_ITEMS: TrustItem[] = [
  {
    icon: Shield,
    title: "Licensed & Insured",
    description:
      "Fully licensed, bonded, and insured for your complete protection and peace of mind.",
  },
  {
    icon: MapPin,
    title: "Local Alaska Company",
    description:
      "Proudly based in Anchorage, we understand Alaskan homes and the unique needs of our community.",
  },
  {
    icon: Award,
    title: "Quality Craftsmanship",
    description:
      "Every project is built to the highest standards with premium materials and meticulous attention to detail.",
  },
  {
    icon: MessageSquare,
    title: "Clear Communication",
    description:
      "Transparent timelines, honest pricing, and regular updates so you always know where your project stands.",
  },
  {
    icon: Clock,
    title: "Reliable Delivery",
    description:
      "We respect your time and your home. Projects are completed on schedule with minimal disruption.",
  },
  {
    icon: Heart,
    title: "Peace of Mind",
    description:
      "From the first consultation to the final walk-through, we make the renovation process stress-free.",
  },
];

export const GALLERY_IMAGES = [
  { src: "/images/gallery-kitchen-1.jpg", alt: "Modern kitchen renovation with dark island", category: "Kitchen" },
  { src: "/images/gallery-fireplace.jpg", alt: "Custom dark stone fireplace with wood mantel", category: "Fireplace" },
  { src: "/images/gallery-kitchen-3.jpg", alt: "Kitchen with wood accent wall and floating shelves", category: "Kitchen" },
  { src: "/images/gallery-bathroom-1.jpg", alt: "Modern bathroom with double vanity", category: "Bathroom" },
  { src: "/images/gallery-kitchen-wide.jpg", alt: "Wide view of modern white kitchen", category: "Kitchen" },
  { src: "/images/gallery-shower.jpg", alt: "Glass-enclosed shower with premium tile work", category: "Bathroom" },
  { src: "/images/gallery-kitchen-detail.jpg", alt: "Bathroom vanity close-up with crystal light fixture", category: "Bathroom" },
  { src: "/images/gallery-bathroom-2.jpg", alt: "Bathroom vanity with crystal light fixture", category: "Bathroom" },
  { src: "/images/gallery-kitchen-island.jpg", alt: "Kitchen island with modern appliances", category: "Kitchen" },
  { src: "/images/gallery-kitchen-4.jpg", alt: "Kitchen with island cooktop and staircase", category: "Kitchen" },
];

export const BEFORE_AFTER_PAIRS = [
  {
    before: "/images/before-kitchen.jpg",
    after: "/images/after-kitchen.jpg",
    label: "Kitchen Remodel",
  },
  {
    before: "/images/before-fireplace.jpg",
    after: "/images/after-fireplace.jpg",
    label: "Fireplace Renovation",
  },
  {
    before: "/images/before-bathroom.jpg",
    after: "/images/after-bathroom.jpg",
    label: "Bathroom Renovation",
  },
];
