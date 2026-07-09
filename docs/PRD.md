## PRD — Landing page “Family Vet Clinic” (Blue/White)

### 1) Objetivo
Crear una landing page profesional y elegante para una clínica veterinaria familiar, enfocada en:
- Presentar servicios y **precios** de forma clara.
- Facilitar la **solicitud de cita** desde el hero (formulario).
- Aumentar contactos por **teléfono** (barra sticky inferior).
- Mostrar **ubicación** (mapa) y credibilidad (testimonios con fotos).

### 2) Alcance (MVP)
- **Framework**: Next.js (App Router) + Tailwind.
- **Branding**:
  - Paleta **azul + blanco** (look clínico/elegante).
  - **Logo textual** (sin imagen).
- **Estructura**:
  - Top bar: redes sociales + teléfono + dirección.
  - Header con menú: navegación por anclas (scroll a sección).
  - Hero: texto de propuesta de valor + imagen + **formulario de cita**.
  - Sección de servicios (cards).
  - Sección de precios (tabla/lista).
  - Testimonios (con fotos en `public/reviews`).
  - Contacto: datos + **mapa embebido** con la dirección:
    - Strada Maria Rosetti 26A, București 020487
  - Barra sticky inferior: teléfono `0720.123.123` + “call to make an appointment”.
- **Formulario (Resend)**:
  - Campos: name, phone, email, message + botón “Send”.
  - Envío vía `POST /api/appointment` (server route).
  - Variables de entorno: `RESEND_API_KEY`, `APPOINTMENT_TO_EMAIL`, `APPOINTMENT_FROM_EMAIL`.

### 3) Fuera de alcance (por ahora)
- Panel de administración o reservas con calendario.
- Multi-idioma / CMS.
- Blog, SEO avanzado, campañas, analítica avanzada.
- Integración con WhatsApp (se puede añadir después).

### 4) Requisitos funcionales (RF)
- **RF-01**: El menú debe hacer scroll a: Appointment, Services, Prices, Testimonials, Contact.
- **RF-02**: Barra sticky inferior fija con CTA y enlace `tel:`.
- **RF-03**: Top bar visible con redes, teléfono y dirección.
- **RF-04**: Mapa visible con la dirección exacta (iframe).
- **RF-05**: Formulario de cita envía email usando Resend y muestra feedback (ok/error).

### 5) Requisitos no funcionales (RNF)
- **RNF-01**: Responsive (móvil → desktop).
- **RNF-02**: Accesibilidad básica (labels, focus, contraste).
- **RNF-03**: Rendimiento: imágenes optimizadas (Next/Image) desde `public/`.
- **RNF-04**: Seguridad: validación server-side; no exponer claves; rate limiting simple (opcional).

### 6) Contenido y assets
- Imágenes clínica: `web/public/vet/*` (desde `vet-images`).
- Fotos testimonios: `web/public/reviews/*` (desde `reviews`).

### 7) Copys (borrador)
- CTA principal: “Book an appointment”
- CTA sticky: “Call to make an appointment”

### 8) Criterios de aceptación
- Secciones visibles y navegación por anclas funcionando con scroll suave.
- Formulario operativo: al enviar, llega un email al destinatario configurado.
- Mapa embebido mostrando la dirección indicada.
- Uso real de imágenes locales en hero/sections y testimonios.
- Diseño azul/blanco consistente, look profesional.

### 9) Deployment (más adelante)
- Repositorio en GitHub.
- Deploy en Vercel (Root Directory: `web/`).
- Variables de entorno configuradas en Vercel.

