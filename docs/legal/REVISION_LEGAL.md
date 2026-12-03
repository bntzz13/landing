# Preguntas para la revisión legal

Documento para entregar al abogado o consultor junto con `AVISO_LEGAL.md`,
`PRIVACIDAD.md`, `COOKIES.md` y `../RESEND.md`.

## Situación actual (sin inventar nada)

- ANTEBIC está en fase de lanzamiento. **Todavía no hay alta como autónomo ni
  sociedad**, por lo que no existen NIF, domicilio fiscal ni datos registrales.
- La web es informativa y tiene un formulario de contacto. No vende online.
- Las solicitudes se envían por correo mediante Resend (EE. UU.); la web no las
  guarda en ninguna base de datos.
- La demostración del panel usa solo datos ficticios en el navegador.
- No hay cookies ni analítica.
- Todavía no hay clientes, contratos ni tratamiento de datos de clientes.

## Preguntas

1. **LSSI antes del alta.** ¿Qué datos identificativos hay que publicar mientras
   no existe alta de actividad? ¿Puede seguir activa la web y el formulario?
   Hoy el aviso legal está oculto y la política de privacidad indica que la
   identidad del responsable se publicará antes de iniciar la actividad.
2. **Base jurídica del formulario.** ¿Consentimiento (casilla obligatoria),
   medidas precontractuales o interés legítimo? ¿Debe mantenerse la casilla?
3. **Transferencia internacional (Resend).** ¿Basta con el DPA de Resend (SCC +
   Data Privacy Framework) y la información de la política? ¿Hace falta una
   evaluación de impacto de la transferencia?
4. **Plazos de conservación** de los correos recibidos en el buzón.
5. **Encargo del tratamiento con clientes (art. 28 RGPD).** Cuando ANTEBIC
   gestione facturas y documentos de clientes, actuará previsiblemente como
   encargado: necesitamos un modelo de contrato de encargo y las medidas de
   seguridad mínimas exigibles.
6. **Registro de actividades de tratamiento (RAT).** ¿Es obligatorio en nuestro
   caso? Si no, ¿se recomienda igualmente?
7. **Vercel.** ¿Hay que aceptar su DPA expresamente? ¿Cómo se informa de sus
   registros técnicos?
8. **Almacenamiento local de la demo.** ¿Está exento de consentimiento?
9. **Marca.** ¿Conviene registrar "ANTEBIC" en la OEPM/EUIPO antes de presentar
   el servicio a clientes?
10. **Condiciones del piloto.** Revisión de la propuesta escrita del piloto
    (alcance, duración, confidencialidad, devolución y borrado de datos al
    terminar) cuando exista.

## Qué cambiar en el código cuando haya respuestas

| Dato | Dónde |
|---|---|
| Titular, NIF, domicilio, correo | `src/config/legal.ts` → `legalOwner` (publica el aviso legal automáticamente) |
| Textos de privacidad / cookies | `src/i18n/site/es.ts` y `en.ts` → `privacy`, `cookies` |
| Versión del texto aceptado | `src/lib/contact.ts` → `PRIVACY_VERSION` |
| Fecha "actualizado" | `privacy.updated`, `cookies.updated` en los diccionarios |
