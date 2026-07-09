## Rosetti Family Vet — Landing (Next.js + Tailwind)

Landing page profesional (azul/blanco) con:
- Secciones navegables por anclas (menú).
- Formulario de cita en el hero.
- Testimonios con fotos locales.
- Mapa embebido para: **Strada Maria Rosetti 26A, București 020487**
- Barra sticky inferior con CTA y teléfono.

## Getting Started

Instala dependencias y ejecuta el servidor:

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`.

### Email (Resend)
El formulario hace `POST` a `web/src/app/api/appointment/route.ts` y envía email vía API de Resend.

1) Crea un `.env.local` basado en `.env.example`:

```bash
cp .env.example .env.local
```

2) Rellena:
- `RESEND_API_KEY`
- `APPOINTMENT_TO_EMAIL`
- `APPOINTMENT_FROM_EMAIL`

## Deploy on Vercel

Cuando lo vayamos a desplegar:
- GitHub repo en la raíz del workspace.
- En Vercel, configura **Root Directory** como `web/`.
- Añade las variables de entorno del formulario en Vercel.
