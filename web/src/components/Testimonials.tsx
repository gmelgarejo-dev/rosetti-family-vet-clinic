import Image from "next/image";
import { TESTIMONIALS } from "@/lib/site";

export function Testimonials() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {TESTIMONIALS.map((t) => (
        <figure
          key={t.name}
          className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm"
        >
          <div className="mb-4 flex items-center gap-3">
            <div className="relative h-11 w-11 overflow-hidden rounded-full border border-blue-100">
              <Image
                src={t.imageSrc}
                alt={`Foto de ${t.name}`}
                fill
                className="object-cover"
                sizes="44px"
              />
            </div>
            <figcaption>
              <div className="text-sm font-semibold text-slate-900">{t.name}</div>
              <div className="text-xs text-slate-600">{t.role}</div>
            </figcaption>
          </div>
          <blockquote className="text-sm leading-6 text-slate-700">
            “{t.quote}”
          </blockquote>
        </figure>
      ))}
    </div>
  );
}

