"use client";

import * as React from "react";

type FormState = {
  name: string;
  phone: string;
  email: string;
  message: string;
};

type SubmitState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

const initialForm: FormState = {
  name: "",
  phone: "",
  email: "",
  message: "",
};

export function AppointmentForm() {
  const [form, setForm] = React.useState<FormState>(initialForm);
  const [submit, setSubmit] = React.useState<SubmitState>({ status: "idle" });

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmit({ status: "loading" });

    try {
      const res = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await res.json().catch(() => null)) as
        | { ok: true; message: string }
        | { ok: false; error: string }
        | null;

      if (!res.ok || !data || ("ok" in data && data.ok === false)) {
        const msg =
          data && "error" in data && typeof data.error === "string"
            ? data.error
            : "No pudimos enviar tu solicitud. Intenta de nuevo.";
        setSubmit({ status: "error", message: msg });
        return;
      }

      setSubmit({
        status: "success",
        message: "Solicitud enviada. Te contactaremos pronto para confirmar.",
      });
      setForm(initialForm);
    } catch {
      setSubmit({
        status: "error",
        message: "Error de red. Intenta de nuevo en un momento.",
      });
    }
  }

  const isLoading = submit.status === "loading";

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm"
    >
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-slate-900">
          Agendar una cita
        </h3>
        <p className="text-sm text-slate-600">
          Déjanos tus datos y te responderemos lo antes posible.
        </p>
      </div>

      <div className="grid gap-3">
        <label className="grid gap-1 text-sm">
          <span className="font-medium text-slate-700">Nombre</span>
          <input
            required
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            className="h-11 rounded-xl border border-blue-100 px-3 outline-none ring-blue-200 focus:ring-4"
            placeholder="Tu nombre completo"
            autoComplete="name"
          />
        </label>

        <label className="grid gap-1 text-sm">
          <span className="font-medium text-slate-700">Teléfono</span>
          <input
            required
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            className="h-11 rounded-xl border border-blue-100 px-3 outline-none ring-blue-200 focus:ring-4"
            placeholder="07xx xxx xxx"
            autoComplete="tel"
            inputMode="tel"
          />
        </label>

        <label className="grid gap-1 text-sm">
          <span className="font-medium text-slate-700">Correo electrónico</span>
          <input
            required
            type="email"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            className="h-11 rounded-xl border border-blue-100 px-3 outline-none ring-blue-200 focus:ring-4"
            placeholder="tu@correo.com"
            autoComplete="email"
          />
        </label>

        <label className="grid gap-1 text-sm">
          <span className="font-medium text-slate-700">Mensaje</span>
          <textarea
            required
            value={form.message}
            onChange={(e) => updateField("message", e.target.value)}
            className="min-h-28 resize-y rounded-xl border border-blue-100 px-3 py-2 outline-none ring-blue-200 focus:ring-4"
            placeholder="Tipo de mascota, síntomas, fecha/hora preferida..."
          />
        </label>

        <button
          type="submit"
          disabled={isLoading}
          className="mt-1 inline-flex h-11 items-center justify-center rounded-xl bg-[var(--brand)] px-4 text-sm font-semibold text-white shadow-sm hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? "Enviando..." : "Enviar"}
        </button>
      </div>

      <div className="mt-3 text-sm">
        {submit.status === "success" ? (
          <p className="rounded-xl bg-emerald-50 px-3 py-2 text-emerald-800">
            {submit.message}
          </p>
        ) : null}
        {submit.status === "error" ? (
          <p className="rounded-xl bg-rose-50 px-3 py-2 text-rose-800">
            {submit.message}
          </p>
        ) : null}
      </div>
    </form>
  );
}
