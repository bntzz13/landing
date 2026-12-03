# Tareas que dependen de información que todavía no tenemos

Nada de lo siguiente se ha inventado ni rellenado con datos de ejemplo en la web.

| # | Qué falta | Quién lo aporta | Dónde se cambia | Qué se desbloquea |
|---|---|---|---|---|
| 1 | Datos del titular (nombre o sociedad, NIF, domicilio, correo) | Titular, tras el alta como autónomo o sociedad | `src/config/legal.ts` → `legalOwner` | Se publica el aviso legal y su enlace en el pie; la privacidad deja de decir "pendiente" |
| 2 | Revisión profesional de aviso legal, privacidad y cookies | Abogado / consultor (ver `docs/legal/REVISION_LEGAL.md`) | `src/i18n/site/{es,en}.ts` → `privacy`, `cookies`; subir `PRIVACY_VERSION` en `src/lib/contact.ts` | Textos definitivos |
| 3 | Plazo de conservación de los correos recibidos | Titular + abogado | Sección "Cuánto tiempo se conservan" de la privacidad | Política completa |
| 4 | Aceptar el DPA de Resend y guardar copia | Titular (cuenta de Resend) | Fuera del código; ver `docs/RESEND.md` | Garantía documentada del encargado |
| 5 | Duración, volumen máximo y precio del piloto | Titular | Se comunican en la propuesta escrita; si se quieren publicar, `pilot.phasesNote` y `pilot.faq` | Página de piloto con condiciones concretas |
| 6 | Dominio propio (opcional, tiene coste) | Titular | Vercel → Domains; Resend → Domains (SPF/DKIM); `CONTACT_FROM_EMAIL`; `NEXT_PUBLIC_SITE_URL` | Correo profesional y URL propia |
| 7 | Logotipo oficial en vector (si existe) | Titular | `src/components/brand/Logo.tsx`, `src/app/icon.svg` | Logotipo exacto |
| 8 | Casos reales, testimonios o resultados | Primeros clientes, con su permiso por escrito | Nueva sección en Inicio | Prueba social (hoy no se muestra ninguna, a propósito) |
| 9 | Correo de privacidad propio | Titular | `legalOwner.email` y textos de privacidad | Canal de derechos distinto del formulario |
| 10 | Registro de marca "ANTEBIC" (opcional) | Titular + abogado | — | Protección del nombre; nunca usar ® antes |

## Ya resuelto en esta iteración (sin depender de nadie)

- Página de piloto, sección de supervisión humana, nuevas llamadas a la acción.
- Formulario: campo "Me interesa" (preseleccionado desde los botones del piloto) y registro de consentimiento con fecha y versión del texto.
- Página de cookies (hecho verificado: no hay cookies).
- Aviso de bienvenida en la demo recordando que los datos son ficticios.
- Gráficos del panel con carga diferida (mejor rendimiento).
- Correcciones de contraste (WCAG AA) y del menú en pantallas de 1024–1279 px.
