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
                Clínica veterinaria familiar • București
              </div>
              <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
                Atención tranquila y moderna para las mascotas que amas.
              </h1>
              <p className="mt-4 max-w-xl text-lg leading-8 text-slate-700">
                Precios transparentes, manejo gentil y orientación clara — desde
                vacunación hasta diagnósticos.
              </p>

              <div className="mt-6 grid gap-3 text-sm text-slate-700 sm:grid-cols-2">
                <div className="rounded-2xl border border-blue-100 bg-white p-4">
                  <div className="font-semibold text-slate-900">
                    Citas en la misma semana
                  </div>
                  <div className="mt-1 text-slate-600">
                    Atención rápida cuando tu mascota lo necesita.
                  </div>
                </div>
                <div className="rounded-2xl border border-blue-100 bg-white p-4">
                  <div className="font-semibold text-slate-900">
                    Precios claros
                  </div>
                  <div className="mt-1 text-slate-600">
                    Conoce servicios y precios antes de llegar.
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={`tel:${SITE.phoneTel}`}
                  className="inline-flex h-11 items-center justify-center rounded-xl bg-[var(--brand)] px-5 text-sm font-semibold text-white shadow-sm hover:opacity-95"
                >
                  Llamar {SITE.phoneDisplay}
                </a>
                <a
                  href="#services"
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-blue-200 bg-white px-5 text-sm font-semibold text-[var(--brand)] hover:bg-blue-50"
                >
                  Ver servicios
                </a>
              </div>

              <div className="relative mt-8 overflow-hidden rounded-2xl border border-blue-100 bg-blue-50">
                <div className="relative aspect-[16/8] w-full">
                  <Image
                    src="/vet/img-1.jpg"
                    alt="Clínica veterinaria"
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
                <div className="font-semibold text-slate-900">Dirección</div>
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
                  Servicios
                </h2>
                <p className="mt-2 max-w-2xl text-slate-700">
                  Atención basada en evidencia con un enfoque cálido y familiar.
                </p>
              </div>
              <div className="relative hidden h-14 w-44 overflow-hidden rounded-xl border border-blue-100 sm:block">
                <Image
                  src="/vet/img-3.jpg"
                  alt="Detalle de la clínica"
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
                Precios
              </h2>
              <p className="mt-2 max-w-2xl text-slate-700">
                Precios transparentes para que planees con confianza.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
              <PricingTable />
              <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
                <div className="text-sm font-semibold text-slate-900">
                  Qué incluye
                </div>
                <ul className="mt-3 grid gap-2 text-sm text-slate-700">
                  <li>• Explicación clara de opciones y siguientes pasos</li>
                  <li>• Manejo gentil y técnicas para reducir el estrés</li>
                  <li>• Orientación para el cuidado en casa después de la visita</li>
                </ul>
                <div className="mt-5 overflow-hidden rounded-2xl border border-blue-100">
                  <div className="relative aspect-[16/10]">
                    <Image
                      src="/vet/img-5.jpg"
                      alt="Cuidado de mascotas"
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
                Testimonios
              </h2>
              <p className="mt-2 max-w-2xl text-slate-700">
                La confianza de dueños de mascotas en București.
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
                Contacto y ubicación
              </h2>
              <p className="mt-2 text-slate-700">
                Visítanos o llama para agendar una cita.
              </p>

              <div className="mt-6 grid gap-4">
                <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
                  <div className="text-sm font-semibold text-slate-900">
                    Dirección
                  </div>
                  <div className="mt-1 text-sm text-slate-700">{SITE.address}</div>
                </div>
                <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
                  <div className="text-sm font-semibold text-slate-900">
                    Teléfono
                  </div>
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
                    Horario de atención
                  </div>
                  <div className="mt-1 text-sm text-slate-700">
                    Lun–Vie: 09:00–19:00
                    <br />
                    Sáb: 10:00–14:00
                    <br />
                    Dom: Cerrado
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
              © {new Date().getFullYear()} {SITE.name}. Todos los derechos
              reservados.
            </div>
          </div>
        </footer>
      </main>

      <StickyCallBar />
    </div>
  );
}
