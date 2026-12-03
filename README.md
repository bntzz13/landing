# ANTEBIC — Technology & Business Systems

Web corporativa de ANTEBIC y panel de demostración **ANTEBIC Operations**.

Web publicada: **https://antebic.vercel.app**

> **Estado: prototipo.** Primera versión centrada en el frontend. El panel funciona **exclusivamente con datos ficticios** guardados en el navegador del visitante. No hay backend, base de datos, autenticación ni integraciones. No debe usarse con información real. Consulte [`docs/PRODUCTION.md`](docs/PRODUCTION.md) para lo necesario antes de producción.

---

## Contenido

| Área | Ruta | Descripción |
|---|---|---|
| Web — Inicio | `/es` · `/en` | Hero, problemas, cómo funciona, supervisión humana, beneficios, vista del panel, piloto, método, llamada a la acción |
| Soluciones | `/es/soluciones` · `/en/solutions` | Seis servicios; la automatización aparece como **«En desarrollo»** |
| Cómo funciona | `/es/como-funciona` · `/en/how-it-works` | Proceso en seis pasos y qué hace el sistema frente a qué hace una persona |
| Piloto | `/es/piloto` · `/en/pilot` | Para quién es, fases, qué incluye y qué no, qué se mide, preguntas frecuentes. Duración y precio se fijan en una propuesta escrita |
| Demostración | `/es/demostracion` · `/en/demo` | Presentación y acceso al panel |
| Contacto | `/es/contacto` · `/en/contact` | Formulario validado en cliente y servidor; envío por correo con Resend si está configurado |
| Privacidad | `/es/privacidad` · `/en/privacy` | Versión preliminar fiel al funcionamiento actual, pendiente de revisión profesional |
| Cookies | `/es/cookies` · `/en/cookies` | La web no usa cookies; explica el almacenamiento local de la demo |
| Panel | `/es/operations` · `/en/operations` | Dashboard, Facturas (+ ficha), Documentación, Incidencias, Seguimiento, Informes, Configuración |

`/` redirige a `/es` o `/en` según el idioma del navegador (español por defecto).

## Ejecutar en local

Requisitos: **Node.js 20.9 o superior** (probado con Node 22) y npm.

```bash
npm install
cp .env.example .env.local     # opcional: NEXT_PUBLIC_SITE_URL
npm run dev                    # http://localhost:3000
```

Compilación de producción:

```bash
npm run build
npm start                      # http://localhost:3000
```

Comprobación de tipos: `npm run typecheck`.

## Formulario de contacto (Resend)

El formulario envía cada solicitud por correo a través de [Resend](https://resend.com) cuando el servidor tiene estas tres variables (ver `.env.example`):

| Variable | Valor |
|---|---|
| `RESEND_API_KEY` | Clave de API de Resend |
| `CONTACT_TO_EMAIL` | Buzón que recibe las solicitudes (varios separados por comas) |
| `CONTACT_FROM_EMAIL` | Remitente en un dominio **verificado** en Resend, p. ej. `ANTEBIC <web@antebic.com>` |

- Son variables **de servidor**: nunca con prefijo `NEXT_PUBLIC_`. En Vercel: *Settings → Environment Variables* y volver a desplegar.
- El correo llega con *Responder a* = correo del visitante. La web no guarda los datos.
- Sin las tres variables, el formulario valida pero no envía, y la web lo indica (aviso tras enviar y texto de privacidad).
- El texto de privacidad se genera al compilar: tras añadir o quitar las variables hay que volver a desplegar (o subir cualquier cambio a `main`, que despliega automáticamente).

## Dependencias

Reducidas al mínimo.

**Ejecución**

| Paquete | Uso |
|---|---|
| `next` 16 | Framework (App Router, generación estática, route handler, proxy) |
| `react`, `react-dom` 19 | Interfaz |
| `lucide-react` | Iconografía (un único juego coherente) |
| `recharts` 3 | Gráficos del panel |
| `@fontsource-variable/inter`, `@fontsource-variable/manrope` | Tipografías **autoalojadas** (sin peticiones a Google) |
| `server-only` | Impide que el código de envío (y su clave) acabe en el navegador |

**Desarrollo**

| Paquete | Uso |
|---|---|
| `typescript` 5 | Tipado estático |
| `tailwindcss` 4 + `@tailwindcss/postcss` | Estilos y tokens de diseño |
| `@types/*` | Tipos |

No se usan librerías de i18n, formularios ni estado: se resuelven con pocas líneas de código propio (ver arquitectura). `npm audit`: 0 vulnerabilidades en el momento de la entrega.

## Datos de demostración del panel

- Se generan de forma determinista (`src/features/ops/data/seed.ts`) y **relativa a la fecha de la primera apertura**, para que siempre parezcan actuales.
- 8 empresas cliente ficticias, ~72 facturas, ~300 documentos, incidencias, seguimientos e historial completo.
- Se guardan en `localStorage` (`antebic.operations.demo.v1`). **Restablecer datos de demo** (barra superior o Configuración → Preferencias) vuelve al estado inicial.

## Funcionalidad verificada

Probada con un script de navegador automatizado sobre la compilación de producción:
búsqueda, filtros sincronizados con la URL, selección múltiple con cambio de estado y exportación de la selección, menú «⋯» por fila, paginación numerada, avisos, enlaces del donut, barra inferior en móvil, selector de idioma, ordenación, exportación CSV, alta de factura con validación, cambio de estado con nota e historial, registro y resolución de incidencias, validación y clasificación de documentos, registro de contactos, marcar aceptada, alta de usuarios, persistencia tras recargar, restablecimiento, aviso de bienvenida de la demo (una sola vez), gráficos con carga diferida, formulario de contacto (validación, foco, confirmación, interés preseleccionado desde el piloto) y ausencia de textos en otro idioma en cada pantalla ES/EN.

## Documentación

- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — estructura, flujo de datos, i18n, cómo añadir backend.
- [`docs/BRAND.md`](docs/BRAND.md) — dirección visual, tokens, logotipo y criterios.
- [`docs/SECURITY.md`](docs/SECURITY.md) — qué está implementado hoy y qué no.
- [`docs/PRODUCTION.md`](docs/PRODUCTION.md) — requisitos pendientes para producción.
- [`docs/RESEND.md`](docs/RESEND.md) — envío del formulario, DPA, transferencias y conservación.
- [`docs/legal/`](docs/legal) — borradores de aviso legal, privacidad y cookies para revisión profesional, y preguntas para el abogado.
- [`docs/PENDIENTES.md`](docs/PENDIENTES.md) — tareas que dependen de información que todavía no tenemos.

## Limitaciones conocidas

- **Logotipo:** reconstruido en vector a partir de las maquetas facilitadas (`src/components/brand/Logo.tsx`, `src/app/icon.svg`, `public/antebic-symbol.svg`), sin ®. Debe sustituirse por el archivo oficial si existe.
- **Tendencias del dashboard:** se calculan con los datos ficticios (hoy frente a hace 30 días, reconstruido a partir del historial).
- **Formulario de contacto:** envía por correo con Resend solo si están las variables de servidor; no guarda nada. El límite de peticiones (5 cada 10 min por IP) es en memoria y orientativo en plataformas *serverless*.
- **Panel:** sin autenticación; los roles no restringen permisos; los datos son locales al navegador.
- **Legal:** el aviso legal está preparado pero oculto hasta rellenar `src/config/legal.ts` con datos reales; la política de privacidad definitiva está pendiente de revisión profesional.
- **Campos de fecha nativos:** siguen el idioma del navegador, no el de la interfaz.
- **Página 404:** es bilingüe, porque Next.js no le pasa el idioma de la ruta.
