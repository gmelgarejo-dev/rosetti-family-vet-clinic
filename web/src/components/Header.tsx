import Link from "next/link";
import { SITE } from "@/lib/site";

const NAV = [
  { label: "Appointment", href: "#appointment" },
  { label: "Services", href: "#services" },
  { label: "Prices", href: "#prices" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
] as const;

export function Header() {
  return (
    <div className="sticky top-0 z-50 border-b border-blue-100 bg-white/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="#" className="group flex items-baseline gap-2">
          <span className="text-lg font-semibold tracking-tight text-[var(--brand)]">
            {SITE.name}
          </span>
          <span className="hidden text-sm text-slate-500 sm:inline">
            {SITE.tagline}
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 md:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[var(--brand)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#appointment"
          className="rounded-full bg-[var(--brand)] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:opacity-95"
        >
          Book now
        </a>
      </div>

      <div className="border-t border-blue-100 md:hidden">
        <div className="mx-auto flex max-w-6xl gap-4 overflow-x-auto px-4 py-2 text-sm font-medium text-slate-700">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full bg-blue-50 px-3 py-1 text-slate-700 hover:bg-blue-100 hover:text-[var(--brand)]"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

