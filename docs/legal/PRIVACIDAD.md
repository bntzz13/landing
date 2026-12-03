# Política de privacidad — BORRADOR PARA REVISIÓN PROFESIONAL

> **Estado:** la web ya publica una versión preliminar (`/es/privacidad`,
> `/en/privacy`) generada desde `src/i18n/site/{es,en}.ts → privacy`. Describe
> con exactitud cómo funciona hoy la web y se marca como "pendiente de revisión
> profesional". Este documento es la versión completa para que la revise un
> abogado o consultor. Los campos `[PENDIENTE: …]` dependen de datos que aún no
> tenemos.
>
> Versión del texto aceptado en el formulario: `PRIVACY_VERSION` en
> `src/lib/contact.ts` (actualmente `2026-12`). Al cambiar la política, subir
> la versión: cada solicitud registra qué versión aceptó la persona.

---

## 1. Responsable del tratamiento

| Campo | Valor |
|---|---|
| Responsable | [PENDIENTE: nombre o razón social] |
| NIF | [PENDIENTE] |
| Domicilio | [PENDIENTE] |
| Correo para privacidad | [PENDIENTE: buzón propio; hoy se usa el formulario] |
| Delegado de protección de datos | [PENDIENTE: confirmar si es obligatorio; previsiblemente no] |

## 2. Datos que se tratan

Únicamente los que la persona escribe en el formulario de contacto:

- Nombre
- Empresa
- Correo electrónico
- Teléfono (opcional)
- Volumen aproximado de facturas al mes
- Motivo de contacto (consulta general, piloto o demostración)
- Descripción del caso (texto libre, máx. 3.000 caracteres)
- Registro técnico del consentimiento: fecha y hora de envío y versión del texto aceptado
- Idioma de la web desde la que se envía

No se piden categorías especiales de datos. El formulario advierte de que no se
incluyan documentos ni información confidencial.

**No se tratan datos en la demostración del panel**: funciona con datos ficticios
guardados solo en el navegador (localStorage) y no se envían a ningún servidor.

## 3. Finalidad y base jurídica

| Finalidad | Base jurídica (RGPD) |
|---|---|
| Responder a la solicitud | Consentimiento (art. 6.1.a) |
| Preparar una propuesta o un piloto a petición de la persona | Medidas precontractuales (art. 6.1.b) |

[PENDIENTE: el profesional debe confirmar si la base adecuada es el
consentimiento, el interés legítimo o las medidas precontractuales, y si el
check de consentimiento es necesario o puede sustituirse por información.]

No se toman decisiones automatizadas ni se elaboran perfiles.

## 4. Destinatarios y encargados del tratamiento

| Proveedor | Función | Ubicación | Garantía |
|---|---|---|---|
| Resend (Plus Five Five, Inc.) | Envío del correo con la solicitud al buzón de ANTEBIC | EE. UU. | DPA con cláusulas contractuales tipo (Decisión 2021/914) y adhesión al EU-U.S. Data Privacy Framework, según su documentación. Ver `docs/RESEND.md` |
| Vercel Inc. | Alojamiento de la web y registros técnicos del servidor | EE. UU. / red global | [PENDIENTE: revisar y aceptar el DPA de Vercel] |
| Proveedor del buzón de destino | Recepción del correo | [PENDIENTE: depende del buzón que se configure en `CONTACT_TO_EMAIL`] | [PENDIENTE] |

No se ceden datos a terceros con otros fines.

## 5. Transferencias internacionales

Resend y Vercel son empresas de EE. UU. Según la documentación de Resend, sus
datos y registros se almacenan en EE. UU.; la región de envío `eu-west-1`
(Irlanda) solo cambia desde dónde se envía el correo, no dónde se guarda.

[PENDIENTE: el profesional debe validar que la información sobre
transferencias es suficiente.]

## 6. Plazos de conservación

| Dato | Plazo |
|---|---|
| Registros de envío en Resend | 30 días (según su documentación) |
| Correo recibido en el buzón de ANTEBIC | [PENDIENTE: fijar plazo, p. ej. hasta resolver la consulta + plazo de prescripción si se firma contrato] |
| Registros técnicos de Vercel | [PENDIENTE: consultar plazo de su plan] |

## 7. Derechos

Acceso, rectificación, supresión, oposición, limitación, portabilidad y retirada
del consentimiento, dirigiéndose a [PENDIENTE: correo de privacidad]. Derecho a
reclamar ante la Agencia Española de Protección de Datos (www.aepd.es).

## 8. Seguridad

- La conexión con la web es HTTPS (lo proporciona Vercel).
- La clave de Resend está solo en variables de entorno del servidor; nunca en el navegador.
- La web no guarda las solicitudes en ninguna base de datos.
- Límite básico de envíos por IP y campo trampa contra bots.

No se afirma cumplimiento normativo certificado ni cifrado adicional al de
HTTPS, porque no está implementado ni verificado.

## 9. Cambios

Fecha de la última actualización: [PENDIENTE]
