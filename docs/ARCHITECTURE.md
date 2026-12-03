# Arquitectura técnica

## Visión general

Una única aplicación Next.js 16 (App Router, TypeScript estricto, Tailwind 4) con dos partes independientes que comparten marca y componentes base:

1. **Web corporativa** — páginas generadas estáticamente (SSG), sin JavaScript de cliente salvo cabecera, animaciones de entrada y formulario.
2. **ANTEBIC Operations** — aplicación cliente con su propio layout, proveedor de estado y repositorio de datos.

```
src/
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx              raíz: <html lang>, fuentes, metadatos base
│   │   ├── (site)/                 web corporativa (cabecera + pie)
│   │   │   ├── page.tsx            inicio
│   │   │   └── [slug]/page.tsx     soluciones, cómo funciona, demo, contacto, privacidad
│   │   ├── operations/             panel (layout propio, noindex)
│   │   │   ├── page.tsx            dashboard
│   │   │   ├── invoices/[id]/      ficha de factura
│   │   │   └── documents | incidents | follow-up | reports | settings
│   │   ├── opengraph-image.tsx     imagen OG por idioma
│   │   └── not-found.tsx
│   ├── api/contact/route.ts        validación servidor y envío del formulario
│   ├── sitemap.ts · robots.ts · icon.svg · globals.css
├── proxy.ts                        redirección / → /es | /en (Accept-Language)
├── config/site.ts                  URL base, modo prototipo
├── i18n/
│   ├── config.ts · routes.ts       idiomas y slugs localizados
│   ├── site/{es,en}.ts             textos de la web
│   └── ops/{es,en}.ts              textos del panel
├── components/
│   ├── brand/Logo.tsx              símbolo y logotipo
│   ├── ui/                         botón, toasts (compartidos)
│   ├── site/                       cabecera, pie, secciones, páginas
│   └── ops/                        shell, primitivas UI, gráficos, formularios, pantallas
├── features/ops/
│   ├── domain/types.ts             modelo de dominio (contrato UI ↔ datos)
│   ├── data/seed.ts                datos ficticios deterministas
│   ├── data/repository.ts          interfaz OpsRepository + implementación local
│   ├── state/OpsProvider.tsx       estado, acciones, índices derivados
│   └── lib/format.ts · csv.ts      formato por idioma, exportación CSV segura
└── lib/                            utilidades (cn, metadatos SEO, validación y envío de contacto)
```

## Internacionalización

- Idiomas en la URL (`/es`, `/en`), español por defecto. Slugs localizados (`/es/soluciones` ↔ `/en/solutions`) definidos en `i18n/routes.ts`.
- Diccionarios tipados: `en.ts` está tipado con el tipo de `es.ts`, así que **una clave que falte rompe la compilación**.
- El selector de idioma conserva la página equivalente (`switchLocalePath`).
- Datos del panel: los textos semilla se guardan bilingües (`LText = string | {es, en}`) y se resuelven con `tx()`; lo que escribe el usuario se guarda tal cual. Estados, tipos y acciones del historial se guardan como **códigos** y se traducen al mostrarlos, por lo que el historial cambia de idioma con la interfaz.
- Para añadir un idioma: añadirlo a `locales`, crear sus diccionarios y slugs.

## Flujo de datos del panel

```
Pantallas ──useOps()──▶ OpsProvider ──▶ OpsRepository
                          │ acciones (changeInvoiceStatus, createIncident…)
                          │ índices derivados (memoizados por versión de estado)
                          ▼
                    LocalDemoRepository (localStorage, datos ficticios)
```

- Las pantallas **no conocen el almacenamiento**: solo llaman acciones del proveedor.
- Cada acción aplica el cambio sobre una copia del estado, registra el evento de historial correspondiente (autor = «usuario actual» de Preferencias), guarda y vuelve a renderizar.
- Reglas de negocio implementadas en las acciones: al pasar a «Presentada» se crea seguimiento; registrar una incidencia puede marcar la factura como «Incidencia detectada»; al resolver se fija `resolvedAt`; la ficha calcula documentos obligatorios ausentes según las reglas documentales y días en estado frente al objetivo configurado.

## Cómo añadir backend (siguiente fase)

1. Implementar `OpsRepository` contra una API (p. ej. `ApiRepository`) y pasarlo al `OpsProvider`. Con API real conviene que las acciones sean asíncronas y que **el servidor** genere códigos, historial y marcas de tiempo (fuente de verdad y auditoría).
2. Backend recomendado: route handlers de Next.js o un servicio aparte, con PostgreSQL. `domain/types.ts` se traduce casi directamente a tablas (`invoices`, `documents`, `incidents`, `follow_ups`, `contact_logs`, `history_events`, `users`, `doc_rules`, `tenants`).
3. Autenticación y roles: sesión en servidor (cookies `HttpOnly`, `Secure`, `SameSite`), comprobación de rol **en cada endpoint**, aislamiento por cliente (`tenant_id` en todas las tablas y consultas).
4. Documentos: almacenamiento de objetos privado con URLs firmadas de corta duración; escaneo antivirus; nunca rutas públicas.
5. Correo e integraciones (sistemas de facturación, n8n): siempre desde el servidor, con credenciales en variables de entorno de servidor o gestor de secretos, webhooks firmados y colas con reintentos. **Nunca desde el navegador.**
6. Formulario de contacto: ya envía con Resend (`lib/contact-delivery.ts`). Para un CRM, añadir la llamada en `deliverLead()`; para un límite estricto, usar un almacén compartido.

## Decisiones

- **Sin librerías de estado/i18n/formularios**: el alcance no las justifica; menos dependencias = menos superficie de ataque y mantenimiento.
- **Fuentes autoalojadas** (`@fontsource`): sin peticiones a terceros (privacidad) y compatibles con una CSP estricta.
- **Next.js 16** en vez de 15: la 15 incluía una versión de PostCSS con avisos de seguridad.
- **Paleta de gráficos** validada para el fondo oscuro (banda de luminosidad, croma, separación para daltonismo y contraste). Todos los gráficos tienen leyenda, tooltip y vista de tabla alternativa.
