export const SITE = {
  name: "Rosetti Family Vet",
  tagline: "Professional care for your family pets",
  phoneDisplay: "0720.123.123",
  phoneTel: "+40720123123",
  address: "Strada Maria Rosetti 26A, București 020487",
  socials: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    tiktok: "https://tiktok.com/",
  },
} as const;

export type Service = {
  title: string;
  description: string;
  price: string;
};

export const SERVICES: Service[] = [
  {
    title: "General consultation",
    description: "Comprehensive check-ups for dogs, cats, and small pets.",
    price: "120 RON",
  },
  {
    title: "Vaccination",
    description: "Core and optional vaccines, tailored by age and lifestyle.",
    price: "from 180 RON",
  },
  {
    title: "Deworming & parasite control",
    description: "Internal and external parasite prevention plans.",
    price: "from 90 RON",
  },
  {
    title: "Lab tests",
    description: "Bloodwork and rapid diagnostics with clear explanations.",
    price: "from 160 RON",
  },
  {
    title: "Microchipping",
    description: "Microchip placement and registration guidance.",
    price: "140 RON",
  },
  {
    title: "Ultrasound",
    description: "Gentle imaging to support accurate diagnosis.",
    price: "220 RON",
  },
];

export const PRICING: Service[] = [
  {
    title: "Consultation",
    description: "General exam and care recommendations.",
    price: "120 RON",
  },
  {
    title: "Vaccination package",
    description: "Consultation + vaccine (varies by type).",
    price: "180–250 RON",
  },
  {
    title: "Deworming",
    description: "Dosage based on species and weight.",
    price: "90–140 RON",
  },
  {
    title: "Blood tests (basic panel)",
    description: "Baseline bloodwork for overall health.",
    price: "160–240 RON",
  },
  {
    title: "Dental cleaning",
    description: "Professional cleaning (case-dependent).",
    price: "from 350 RON",
  },
  {
    title: "Spay/Neuter",
    description: "Surgery options based on animal and size.",
    price: "from 650 RON",
  },
];

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  imageSrc: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Andreea Popescu",
    role: "Cat owner",
    quote:
      "Warm, calm, and extremely professional. They explained everything and our cat felt safe throughout the visit.",
    imageSrc: "/reviews/rv-img-1.jpg",
  },
  {
    name: "Mihai Ionescu",
    role: "Dog owner",
    quote:
      "Transparent prices and excellent care. The team was gentle, thorough, and followed up after treatment.",
    imageSrc: "/reviews/rv-img-2.jpg",
  },
  {
    name: "Elena Stan",
    role: "Family pets",
    quote:
      "We trust them with all our pets. Fast appointments, clean clinic, and clear recommendations every time.",
    imageSrc: "/reviews/rv-img-3.jpg",
  },
];

