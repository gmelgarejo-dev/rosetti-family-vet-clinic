import { PRICING } from "@/lib/site";

export function PricingTable() {
  return (
    <div className="overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm">
      <div className="grid gap-0">
        {PRICING.map((p, idx) => (
          <div
            key={p.title}
            className={[
              "grid gap-2 px-5 py-4 sm:grid-cols-[1fr_auto]",
              idx === 0 ? "" : "border-t border-blue-100",
            ].join(" ")}
          >
            <div>
              <div className="font-semibold text-slate-900">{p.title}</div>
              <div className="text-sm text-slate-600">{p.description}</div>
            </div>
            <div className="self-center text-sm font-semibold text-[var(--brand)]">
              {p.price}
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-blue-100 bg-blue-50 px-5 py-3 text-xs text-slate-600">
        Los precios son orientativos y pueden variar según la complejidad del
        caso y el tamaño de la mascota.
      </div>
    </div>
  );
}

