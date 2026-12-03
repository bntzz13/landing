# Requisitos pendientes para producción

Lista de trabajo para pasar del prototipo a un servicio que maneje datos reales de clientes. Prioridad: **P0** bloqueante antes de usar datos reales · **P1** antes de abrir a clientes · **P2** mejora posterior.

## 1. Marca y contenido

- [ ] **P0** Sustituir el símbolo reconstruido desde las maquetas por el **logotipo oficial** (SVG) y revisar favicon e imagen OG.
- [ ] **P0** Confirmar dominio y configurar `NEXT_PUBLIC_SITE_URL`.
- [ ] **P1** Datos de contacto reales (correo, teléfono, dirección, razón social, CIF) — hoy no se muestran por no existir.
- [ ] **P1** Perfiles sociales, si existen (no se han inventado).
- [ ] **P1** Revisión profesional de los textos ES/EN.
- [ ] **P2** Añadir casos, testimonios o cifras **solo cuando sean reales y autorizados**.
- [ ] **P2** Antes de usar ® verificar el registro de la marca (OEPM/EUIPO).

## 2. Legal y protección de datos (RGPD / LOPDGDD / LSSI)

- [ ] **P0** Aviso legal: la página ya existe (`/es/aviso-legal`, `/en/legal-notice`) pero está oculta. Rellenar `src/config/legal.ts` con los datos **reales** del titular (tras el alta como autónomo o la constitución de la empresa); al hacerlo aparece sola en el pie y en el sitemap.
- [ ] **P0** Política de privacidad definitiva (responsable, finalidades, bases jurídicas, plazos, derechos, encargados). Borrador completo en `docs/legal/PRIVACIDAD.md`; preguntas para el abogado en `docs/legal/REVISION_LEGAL.md`.
- [ ] **P0** Registro de actividades de tratamiento y análisis de riesgos; valorar EIPD si se tratan grandes volúmenes de datos de terceros.
- [ ] **P0** Contrato de encargado de tratamiento (art. 28 RGPD) con cada cliente: ANTEBIC tratará datos de sus facturas y contactos.
- [ ] **P0** Contratos con subencargados (hosting, correo, almacenamiento), preferiblemente con datos en la UE.
- [x] Política de cookies publicada (`/es/cookies`): hoy no hay cookies. Revisarla si se añade analítica (requerirá banner con aceptar/rechazar).
- [ ] **P1** Política de conservación y borrado de documentos.

## 3. Formulario de contacto

- [x] Envío por correo con Resend desde el servidor (`lib/contact-delivery.ts`).
- [ ] **P0** Verificar el dominio en Resend (SPF/DKIM) y configurar `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` en el hosting.
- [ ] **P0** Aceptar el acuerdo de tratamiento de datos (DPA) de Resend. La transferencia internacional ya se explica en la privacidad preliminar; detalle y fuentes en `docs/RESEND.md`.
- [ ] **P0** Poner `siteConfig.prototype = false` cuando el resto de avisos ya no apliquen.
- [ ] **P1** Límite de peticiones compartido (Redis/KV) y protección anti-bots adicional respetuosa con la privacidad (el actual es en memoria).
- [ ] **P1** Correo de acuse de recibo y registro del consentimiento (fecha, versión del texto).

## 4. Backend y datos

- [ ] **P0** API en servidor y base de datos (recomendado PostgreSQL gestionado en la UE) que implemente `OpsRepository`.
- [ ] **P0** Validación de todas las entradas en servidor (esquemas), consultas parametrizadas.
- [ ] **P0** Multi-cliente: `tenant_id` obligatorio en todas las tablas y consultas; pruebas de aislamiento.
- [ ] **P0** Historial generado en servidor e inalterable (auditoría).
- [ ] **P1** Copias de seguridad cifradas, pruebas de restauración, objetivos RPO/RTO.
- [ ] **P1** Migraciones versionadas y entornos separados (desarrollo / preproducción / producción).

## 5. Autenticación y roles

- [ ] **P0** Autenticación real (proveedor contrastado o librería madura), sesiones en cookies `HttpOnly` + `Secure` + `SameSite`.
- [ ] **P0** MFA para usuarios internos de ANTEBIC.
- [ ] **P0** Autorización por rol comprobada **en el servidor** en cada operación (admin, operador, consulta) y por cliente.
- [ ] **P1** Gestión de usuarios: invitación, baja, recuperación de acceso, registro de inicios de sesión.

## 6. Documentos

- [ ] **P0** Almacenamiento de objetos privado, cifrado en reposo, acceso por URLs firmadas de corta duración.
- [ ] **P0** Validación de tipo y tamaño, escaneo antivirus, visor seguro (sin ejecutar contenido).
- [ ] **P1** Política de retención alineada con obligaciones fiscales y contratos.

## 7. Integraciones (correo, sistemas de facturación, n8n)

- [ ] **P0** Ninguna integración desde el navegador. Todas desde servidor o workers.
- [ ] **P0** Secretos en gestor de secretos o variables de entorno de servidor; rotación periódica.
- [ ] **P0** n8n autoalojado o en la UE, protegido por autenticación, sin exponer el editor a internet; webhooks firmados (HMAC) y validados.
- [ ] **P1** Colas con reintentos e idempotencia; supervisión humana antes de cualquier envío a clientes (coherente con la propuesta de valor).
- [ ] **P1** Acceso a portales de clientes solo con autorización expresa y contractual, credenciales aisladas por cliente.

## 8. Seguridad de la aplicación

- [ ] **P1** CSP con nonce (eliminar `'unsafe-inline'`), cabecera HSTS en el dominio final.
- [ ] **P1** Análisis de dependencias en CI (`npm audit`, Dependabot o similar).
- [ ] **P1** Prueba de intrusión antes de abrir a clientes.
- [ ] **P1** Registro de errores y monitorización sin datos personales en los logs.

## 9. Calidad y operación

- [ ] **P1** Tests automatizados (unitarios para reglas de negocio, e2e con Playwright para los flujos ya verificados manualmente).
- [ ] **P1** CI/CD con compilación, tipos y tests obligatorios.
- [ ] **P1** Auditoría de accesibilidad WCAG 2.1 AA y de rendimiento (Lighthouse).
- [ ] **P2** Analítica respetuosa con la privacidad (sin cookies o con consentimiento).

## Despliegue

La aplicación necesita un entorno Node.js (route handler `/api/contact` y `proxy.ts`): Vercel, un contenedor o cualquier hosting Node. Variables: `NEXT_PUBLIC_SITE_URL` (pública); `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (servidor). Los secretos futuros **nunca** deben llevar el prefijo `NEXT_PUBLIC_`.
