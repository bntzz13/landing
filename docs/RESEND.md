# Resend — envío del formulario y garantías para los datos de contacto

## Cómo se usa

- `POST /api/contact` valida la solicitud en el servidor y llama a
  `https://api.resend.com/emails` desde `src/lib/contact-delivery.ts`
  (`import "server-only"`: no puede acabar en el navegador).
- Variables de entorno **solo de servidor** (nunca `NEXT_PUBLIC_*`), en Vercel →
  Settings → Environment Variables:
  - `RESEND_API_KEY`
  - `CONTACT_TO_EMAIL` (uno o varios, separados por comas)
  - `CONTACT_FROM_EMAIL` (hoy `ANTEBIC <onboarding@resend.dev>`)
- Tras cambiarlas hay que **volver a desplegar** (el texto de privacidad se
  genera al compilar según estén configuradas o no).
- La web no guarda nada: el correo es la única copia (más el registro de Resend).
- El correo incluye: nombre, empresa, correo, teléfono, facturas al mes, interés
  (consulta/piloto/demo), idioma, registro de consentimiento (fecha ISO + versión
  del texto de privacidad) y la descripción. `reply_to` = correo de la persona.
- Los logs del servidor solo registran el código de estado de Resend, nunca el
  contenido.

## Garantías (según la documentación pública de Resend, consultada el 3/12/2026)

| Tema | Situación |
|---|---|
| Contrato de encargo (DPA) | Resend publica un DPA que se incorpora a sus condiciones; entidad contratante: Plus Five Five, Inc. |
| Transferencias internacionales | El DPA incorpora las cláusulas contractuales tipo de la UE (Decisión 2021/914) y las del Reino Unido. Resend declara participar en el EU-U.S. Data Privacy Framework. |
| Dónde se guardan los datos | En EE. UU. Datos, registros y metadatos permanecen allí; no hay opción de almacenamiento en la UE. |
| Región de envío UE | `eu-west-1` (Irlanda) cambia solo desde dónde se envía. La documentación lo sitúa en planes Pro/Scale, pero el changelog anuncia "multi-region for everyone": comprobar en el panel según el plan. |
| Conservación | Registros de envío durante 30 días (Free/Pro/Scale). Se puede pedir a Resend el borrado anticipado de correos concretos. |

## Tareas pendientes (dependen del titular)

- [ ] **Leer y aceptar el DPA** de Resend con la cuenta del titular y guardar una
  copia firmada (PDF enlazado abajo) junto a la documentación legal.
- [ ] **Dominio propio** (cuando exista): verificarlo en Resend (SPF y DKIM, y
  DMARC recomendado) y cambiar `CONTACT_FROM_EMAIL` a algo como
  `ANTEBIC <web@dominio>`. Con `onboarding@resend.dev` Resend solo permite
  enviar al correo de la propia cuenta, que es suficiente para recibir las
  solicitudes, pero no da imagen profesional.
- [ ] **Rotar la clave** si se sospecha que se ha expuesto, y en cualquier caso
  periódicamente: crear una nueva en Resend → cambiarla en Vercel → redeploy →
  borrar la antigua. Usar una clave con permiso "Sending access" únicamente.
- [ ] Fijar y documentar el **plazo de conservación** de los correos en el buzón
  de destino (ver `legal/PRIVACIDAD.md`).
- [ ] Si el volumen crece: límite de envíos compartido (Upstash/Vercel KV) en
  lugar del límite en memoria actual (ver `PRODUCTION.md`).

## Datos mínimos

El formulario pide solo lo necesario para responder. El teléfono es opcional y el
texto libre advierte de no incluir documentos ni datos confidenciales. No se
adjuntan archivos.

## Fuentes

- DPA: https://resend.com/legal/dpa
- DPA firmado (PDF): https://resend.com/static/documents/resend-dpa-signed.pdf
- RGPD en Resend: https://resend.com/security/gdpr
- Regiones: https://resend.com/docs/dashboard/domains/regions
- Changelog multi-región: https://resend.com/changelog/multi-region-for-everyone
