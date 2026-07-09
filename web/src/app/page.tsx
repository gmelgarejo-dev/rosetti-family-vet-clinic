import Image from "next/image";
import { AppointmentForm } from "@/components/AppointmentForm";
import { Header } from "@/components/Header";
import { MapEmbed } from "@/components/MapEmbed";
import { PricingTable } from "@/components/PricingTable";
import { ServicesGrid } from "@/components/ServicesGrid";
import { StickyCallBar } from "@/components/StickyCallBar";
import { Testimonials } from "@/components/Testimonials";
import { TopBar } from "@/components/TopBar";
import { SITE } from "@/lib/site";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-white text-slate-900">
      <TopBar />
      <Header />

      <main className="pb-28">
        <section id="appointment" className="scroll-mt-28 border-b border-blue-100">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-[var(--brand)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]" />
                Family veterinary clinic • București
              </div>
              <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
                Calm, modern care for the pets you love.
              </h1>
              <p className="mt-4 max-w-xl text-lg leading-8 text-slate-700">
                Transparent prices, gentle handling, and clear guidance—from
                vaccinations to diagnostics.
              </p>

              <div className="mt-6 grid gap-3 text-sm text-slate-700 sm:grid-cols-2">
                <div className="rounded-2xl border border-blue-100 bg-white p-4">
                  <div className="font-semibold text-slate-900">Same-week slots</div>
                  <div className="mt-1 text-slate-600">
                    Fast appointments when your pet needs it.
                  </div>
                </div>
                <div className="rounded-2xl border border-blue-100 bg-white p-4">
                  <div className="font-semibold text-slate-900">Clear pricing</div>
                  <div className="mt-1 text-slate-600">
                    See services and prices before you arrive.
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={`tel:${SITE.phoneTel}`}
                  className="inline-flex h-11 items-center justify-center rounded-xl bg-[var(--brand)] px-5 text-sm font-semibold text-white shadow-sm hover:opacity-95"
                >
                  Call {SITE.phoneDisplay}
                </a>
                <a
                  href="#services"
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-blue-200 bg-white px-5 text-sm font-semibold text-[var(--brand)] hover:bg-blue-50"
                >
                  View services
                </a>
              </div>

              <div className="relative mt-8 overflow-hidden rounded-2xl border border-blue-100 bg-blue-50">
                <div className="relative aspect-[16/8] w-full">
                  <Image
                    src="/vet/img-1.jpg"
                    alt="Veterinary clinic"
                    fill
                    className="object-cover"
                    priority
                    sizes="(min-width: 1024px) 560px, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/40 to-transparent" />
                </div>
              </div>
            </div>

            <div className="lg:pl-6">
              <AppointmentForm />
              <div className="mt-4 rounded-2xl border border-blue-100 bg-blue-50 p-4 text-sm text-slate-700">
                <div className="font-semibold text-slate-900">Address</div>
                <div className="mt-1">{SITE.address}</div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="scroll-mt-28">
          <div className="mx-auto max-w-6xl px-4 py-14">
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-3xl font-semibold tracking-tight text-slate-900">
                  Services
                </h2>
                <p className="mt-2 max-w-2xl text-slate-700">
                  Evidence-based care with a warm, family-friendly approach.
                </p>
              </div>
              <div className="relative hidden h-14 w-44 overflow-hidden rounded-xl border border-blue-100 sm:block">
                <Image
                  src="/vet/img-3.jpg"
                  alt="Clinic detail"
                  fill
                  className="object-cover"
                  sizes="176px"
                />
              </div>
            </div>

            <ServicesGrid />
          </div>
        </section>

        <section
          id="prices"
          className="scroll-mt-28 border-t border-blue-100 bg-blue-50/40"
        >
          <div className="mx-auto max-w-6xl px-4 py-14">
            <div className="mb-8">
              <h2 className="text-3xl font-semibold tracking-tight text-slate-900">
                Prices
              </h2>
              <p className="mt-2 max-w-2xl text-slate-700">
                Transparent pricing to help you plan with confidence.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
              <PricingTable />
              <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
                <div className="text-sm font-semibold text-slate-900">
                  What’s included
                </div>
                <ul className="mt-3 grid gap-2 text-sm text-slate-700">
                  <li>• Clear explanation of options and next steps</li>
                  <li>• Gentle handling and stress-minimizing techniques</li>
                  <li>• After-visit guidance for home care</li>
                </ul>
                <div className="mt-5 overflow-hidden rounded-2xl border border-blue-100">
                  <div className="relative aspect-[16/10]">
                    <Image
                      src="/vet/img-5.jpg"
                      alt="Pet care"
                      fill
                      className="object-cover"
                      sizes="(min-width: 1024px) 520px, 100vw"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="testimonials" className="scroll-mt-28">
          <div className="mx-auto max-w-6xl px-4 py-14">
            <div className="mb-8">
              <h2 className="text-3xl font-semibold tracking-tight text-slate-900">
                Testimonials
              </h2>
              <p className="mt-2 max-w-2xl text-slate-700">
                Trusted by pet owners across București.
              </p>
            </div>
            <Testimonials />
          </div>
        </section>

        <section
          id="contact"
          className="scroll-mt-28 border-t border-blue-100 bg-blue-50/40"
        >
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 lg:grid-cols-2 lg:items-start">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-slate-900">
                Contact & location
              </h2>
              <p className="mt-2 text-slate-700">
                Visit us or call to make an appointment.
              </p>

              <div className="mt-6 grid gap-4">
                <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
                  <div className="text-sm font-semibold text-slate-900">
                    Address
                  </div>
                  <div className="mt-1 text-sm text-slate-700">{SITE.address}</div>
                </div>
                <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
                  <div className="text-sm font-semibold text-slate-900">Phone</div>
                  <div className="mt-1 text-sm text-slate-700">
                    <a
                      href={`tel:${SITE.phoneTel}`}
                      className="font-semibold text-[var(--brand)] hover:underline"
                    >
                      {SITE.phoneDisplay}
                    </a>
                  </div>
                </div>
                <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
                  <div className="text-sm font-semibold text-slate-900">
                    Opening hours
                  </div>
                  <div className="mt-1 text-sm text-slate-700">
                    Mon–Fri: 09:00–19:00
                    <br />
                    Sat: 10:00–14:00
                    <br />
                    Sun: Closed
                  </div>
                </div>
              </div>
            </div>

            <div>
              <MapEmbed />
            </div>
          </div>
        </section>

        <footer className="border-t border-blue-100 bg-white">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-10 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="font-semibold text-slate-900">{SITE.name}</span> •{" "}
              {SITE.address}
            </div>
            <div>
              © {new Date().getFullYear()} {SITE.name}. All rights reserved.
            </div>
          </div>
        </footer>
      </main>

      <StickyCallBar />
    </div>
  );
}
