export const SITE = {
  name: "Rosetti Family Vet",
  tagline: "Atención profesional para las mascotas de tu familia",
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
    title: "Consulta general",
    description: "Revisiones completas para perros, gatos y mascotas pequeñas.",
    price: "120 RON",
  },
  {
    title: "Vacunación",
    description: "Vacunas esenciales y opcionales, según edad y estilo de vida.",
    price: "desde 180 RON",
  },
  {
    title: "Desparasitación y control de parásitos",
    description: "Planes de prevención de parásitos internos y externos.",
    price: "desde 90 RON",
  },
  {
    title: "Análisis de laboratorio",
    description: "Estudios de sangre y diagnósticos rápidos con explicaciones claras.",
    price: "desde 160 RON",
  },
  {
    title: "Microchip",
    description: "Colocación de microchip y orientación para el registro.",
    price: "140 RON",
  },
  {
    title: "Ultrasonido",
    description: "Imagenología suave para apoyar un diagnóstico preciso.",
    price: "220 RON",
  },
];

export const PRICING: Service[] = [
  {
    title: "Consulta",
    description: "Examen general y recomendaciones de cuidado.",
    price: "120 RON",
  },
  {
    title: "Paquete de vacunación",
    description: "Consulta + vacuna (varía según el tipo).",
    price: "180–250 RON",
  },
  {
    title: "Desparasitación",
    description: "Dosificación según especie y peso.",
    price: "90–140 RON",
  },
  {
    title: "Análisis de sangre (panel básico)",
    description: "Estudios de referencia para evaluar la salud general.",
    price: "160–240 RON",
  },
  {
    title: "Limpieza dental",
    description: "Limpieza profesional (según el caso).",
    price: "desde 350 RON",
  },
  {
    title: "Esterilización / castración",
    description: "Opciones quirúrgicas según el animal y su tamaño.",
    price: "desde 650 RON",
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
    role: "Dueña de gato",
    quote:
      "Cálidos, tranquilos y muy profesionales. Nos explicaron todo y nuestro gato se sintió seguro durante toda la visita.",
    imageSrc: "/reviews/rv-img-1.jpg",
  },
  {
    name: "Mihai Ionescu",
    role: "Dueño de perro",
    quote:
      "Precios transparentes y excelente atención. El equipo fue gentil, minucioso y hizo seguimiento después del tratamiento.",
    imageSrc: "/reviews/rv-img-2.jpg",
  },
  {
    name: "Elena Stan",
    role: "Mascotas familiares",
    quote:
      "Confiamos en ellos con todas nuestras mascotas. Citas rápidas, clínica limpia y recomendaciones claras en cada visita.",
    imageSrc: "/reviews/rv-img-3.jpg",
  },
];
