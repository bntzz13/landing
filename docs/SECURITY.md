# Seguridad y protección de datos — estado actual

Este documento distingue con claridad **lo que está implementado** de **lo que no existe todavía**. Ninguna parte del sitio ni del panel afirma tener cifrado, autenticación o cumplimiento RGPD.

## Implementado y verificado

| Medida | Dónde |
|---|---|
| Solo datos ficticios en la demo; avisos visibles en el panel, el formulario de alta y la página de demostración | `seed.ts`, `OpsShell.tsx`, i18n |
| Sin claves API, secretos ni credenciales en el código | Repositorio completo; `.env*` en `.gitignore` |
| Sin acceso a portales de terceros ni integraciones simuladas | — |
| Cabeceras: CSP estricta (`default-src 'self'`, sin orígenes externos), `X-Frame-Options: DENY`, `frame-ancestors 'none'`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`; `X-Powered-By` desactivado | `next.config.ts` |
| Panel excluido de buscadores (`noindex` en metadatos y cabecera `X-Robots-Tag`, `Disallow` en robots.txt) | `operations/layout.tsx`, `next.config.ts`, `robots.ts` |
| Formulario de contacto: validación en cliente **y** servidor con las mismas reglas (incluido el campo «Me interesa», con valores cerrados), límites de longitud, tamaño máximo de petición, solo `application/json`, campo trampa anti-bots | `lib/contact.ts`, `api/contact/route.ts` |
| Envío del formulario con Resend **desde el servidor**: clave solo en variables de servidor, módulo marcado `server-only`, contenido HTML escapado, saltos de línea eliminados en asunto y cabeceras, tiempo máximo de 10 s, los registros solo guardan el código de estado (ni clave ni datos personales) | `lib/contact-delivery.ts` |
| Límite orientativo de 5 envíos cada 10 min por IP (en memoria) | `api/contact/route.ts` |
| Exportación CSV protegida frente a inyección de fórmulas (celdas que empiezan por `= + - @` se neutralizan) | `features/ops/lib/csv.ts` |
| Sin cookies, analítica ni scripts/fuentes de terceros | Fuentes autoalojadas |
| React escapa todo el contenido introducido por el usuario; no se usa `dangerouslySetInnerHTML` salvo para el JSON-LD estático | — |
| 0 vulnerabilidades conocidas en dependencias (`npm audit`) en la fecha de entrega | `package-lock.json` |

## NO implementado (no afirmar lo contrario)

- **Autenticación y autorización.** Los usuarios y roles del panel son ficticios y no restringen nada.
- **Almacenamiento en servidor y cifrado.** Los datos del panel están en `localStorage` del navegador, sin cifrar. Cualquier persona con acceso al navegador puede verlos.
- **Almacenamiento de solicitudes.** El formulario solo las reenvía por correo (si Resend está configurado); no hay base de datos. El único registro de consentimiento es la línea que se añade al correo (fecha y hora + versión del texto de privacidad, `PRIVACY_VERSION`).
- **Cumplimiento RGPD/LOPDGDD.** No hay política de privacidad definitiva, registro de actividades de tratamiento, contratos de encargado ni análisis de riesgos.
- **Límite de peticiones estricto** en `/api/contact`: el actual es en memoria y cada instancia *serverless* tiene el suyo.
- **Registro de auditoría** inalterable, copias de seguridad, monitorización.

## Notas sobre la CSP

Next.js inserta scripts en línea para hidratar la página, por lo que `script-src` incluye `'unsafe-inline'`. En producción conviene pasar a una **CSP con nonce** generada en `proxy.ts` (ver documentación de Next.js «Content Security Policy») y eliminar `'unsafe-inline'`. Al no cargar ningún origen externo, el riesgo actual es bajo.

## Separación prototipo / producción

- `siteConfig.prototype = true` (`src/config/site.ts`) activa los avisos de versión preliminar. El aviso de «formulario no conectado» depende de si el servidor tiene configurado Resend.
- El panel solo usa `LocalDemoRepository`. Una versión de producción debe sustituirlo por un repositorio contra API autenticada y **no** debe reutilizar el almacenamiento local para datos reales.
- Recomendación: desplegar el panel real en un subdominio propio (p. ej. `app.`), separado de la web pública y de esta demo.
