import { NextResponse } from "next/server";
import { SITE } from "@/lib/site";

type AppointmentPayload = {
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  message?: unknown;
};

type EmailConfig = {
  apiKey: string;
  toEmail: string;
  fromEmail: string;
};

function isNonEmptyString(v: unknown): v is string {
  return typeof v === "string" && v.trim().length > 0;
}

function isLikelyEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

function getEmailConfig(): EmailConfig | null {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.APPOINTMENT_TO_EMAIL?.trim();
  const fromEmail = process.env.APPOINTMENT_FROM_EMAIL?.trim();

  if (!apiKey || !toEmail || !fromEmail) {
    return null;
  }

  if (!isLikelyEmail(toEmail) || !isLikelyEmail(fromEmail)) {
    return null;
  }

  return { apiKey, toEmail, fromEmail };
}

function escapeHtml(s: string) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function POST(req: Request) {
  const emailConfig = getEmailConfig();

  if (!emailConfig) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "El servidor no está configurado para enviar correos. Intenta más tarde.",
      },
      { status: 500 },
    );
  }

  const { apiKey, toEmail, fromEmail } = emailConfig;
  const fromAddress = `${SITE.name} <${fromEmail}>`;

  let payload: AppointmentPayload;
  try {
    payload = (await req.json()) as AppointmentPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Cuerpo de solicitud inválido." },
      { status: 400 },
    );
  }

  const name = isNonEmptyString(payload.name) ? payload.name.trim() : "";
  const phone = isNonEmptyString(payload.phone) ? payload.phone.trim() : "";
  const email = isNonEmptyString(payload.email) ? payload.email.trim() : "";
  const message = isNonEmptyString(payload.message) ? payload.message.trim() : "";

  if (!name || !phone || !email || !message) {
    return NextResponse.json(
      { ok: false, error: "Completa todos los campos." },
      { status: 400 },
    );
  }
  if (!isLikelyEmail(email)) {
    return NextResponse.json(
      { ok: false, error: "Ingresa un correo electrónico válido." },
      { status: 400 },
    );
  }

  const subject = `Nueva solicitud de cita — ${SITE.name}`;
  const text = [
    "Nueva solicitud de cita",
    "",
    `Nombre: ${name}`,
    `Teléfono: ${phone}`,
    `Correo: ${email}`,
    "",
    "Mensaje:",
    message,
    "",
    `Dirección: ${SITE.address}`,
  ].join("\n");

  const html = `
    <div style="font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif; line-height: 1.5;">
      <h2 style="margin: 0 0 12px;">Nueva solicitud de cita</h2>
      <table style="border-collapse: collapse;">
        <tr><td style="padding: 4px 12px 4px 0; font-weight: 600;">Nombre</td><td style="padding: 4px 0;">${escapeHtml(
          name,
        )}</td></tr>
        <tr><td style="padding: 4px 12px 4px 0; font-weight: 600;">Teléfono</td><td style="padding: 4px 0;">${escapeHtml(
          phone,
        )}</td></tr>
        <tr><td style="padding: 4px 12px 4px 0; font-weight: 600;">Correo</td><td style="padding: 4px 0;">${escapeHtml(
          email,
        )}</td></tr>
      </table>
      <h3 style="margin: 16px 0 8px;">Mensaje</h3>
      <pre style="white-space: pre-wrap; background: #f6f8fb; padding: 12px; border-radius: 8px; border: 1px solid #e6eefc;">${escapeHtml(
        message,
      )}</pre>
      <p style="color: #475569; font-size: 12px; margin-top: 16px;">
        Enviado desde el sitio web. Dirección de la clínica: ${escapeHtml(SITE.address)}
      </p>
    </div>
  `.trim();

  const resendRes = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromAddress,
      to: [toEmail],
      subject,
      reply_to: email,
      text,
      html,
    }),
  });

  if (!resendRes.ok) {
    const errorBody = await resendRes.text().catch(() => "");
    console.error("Resend API error:", resendRes.status, errorBody);

    return NextResponse.json(
      { ok: false, error: "Error del servicio de correo. Intenta más tarde." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true, message: "Sent." });
}

