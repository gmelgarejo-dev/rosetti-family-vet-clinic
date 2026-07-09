import { SERVICES } from "@/lib/site";

export function ServicesGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {SERVICES.map((s) => (
        <div
          key={s.title}
          className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm"
        >
          <div className="mb-3 flex items-baseline justify-between gap-3">
            <h3 className="text-base font-semibold text-slate-900">{s.title}</h3>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-[var(--brand)]">
              {s.price}
            </span>
          </div>
          <p className="text-sm leading-6 text-slate-600">{s.description}</p>
        </div>
      ))}
    </div>
  );
}

