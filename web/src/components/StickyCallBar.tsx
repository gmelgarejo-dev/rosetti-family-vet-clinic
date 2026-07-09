import { SITE } from "@/lib/site";

export function StickyCallBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-blue-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm text-slate-700">
          <span className="font-semibold text-slate-900">
            call to make an appointment
          </span>
          <span className="mx-2 text-slate-300">|</span>
          <span className="text-slate-600">{SITE.address}</span>
        </div>

        <a
          href={`tel:${SITE.phoneTel}`}
          className="inline-flex items-center justify-center rounded-full bg-[var(--brand)] px-5 py-2 text-sm font-semibold text-white shadow-sm hover:opacity-95"
        >
          {SITE.phoneDisplay}
        </a>
      </div>
    </div>
  );
}

