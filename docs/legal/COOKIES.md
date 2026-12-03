# Política de cookies — BORRADOR PARA REVISIÓN PROFESIONAL

> **Estado:** publicada en la web (`/es/cookies`, `/en/cookies`) porque describe
> un hecho comprobado. Pendiente de revisión profesional.

## Hechos verificados (3 de diciembre de 2026)

- Ninguna página de https://antebic.vercel.app envía la cabecera `Set-Cookie`
  (comprobado en todas las páginas públicas y del panel).
- El cambio de idioma funciona por la URL (`/es`, `/en`); no se guarda en cookies.
- No hay analítica, publicidad, píxeles ni contenido incrustado de terceros.
- La demostración guarda sus datos ficticios en `localStorage` del navegador:
  - `antebic.operations.demo.v1` — estado de la demo (facturas, incidencias… ficticias).
  - `antebic-ops-welcome-v1` — recuerda que ya se mostró el aviso de bienvenida.
  Se pueden borrar desde la propia demo ("Restablecer datos") o desde el navegador.

## Texto propuesto

1. **Esta web no utiliza cookies.**
2. **Almacenamiento local de la demostración**: la demo guarda datos ficticios en
   el navegador para que los cambios se mantengan entre visitas. Es necesario
   para el funcionamiento que la persona solicita y no se envía a ningún servidor.
3. **Idioma**: se elige por la dirección de la página, sin cookies.
4. **Alojamiento**: Vercel puede registrar datos técnicos (IP, navegador) en los
   registros del servidor por motivos de seguridad y funcionamiento.
5. **Cambios futuros**: si se añade analítica u otras herramientas que usen
   cookies no necesarias, se pedirá el consentimiento previo con un banner que
   permita aceptar y rechazar con la misma facilidad.

## Pendiente de revisión

- [PENDIENTE] Confirmar que el `localStorage` de la demo está exento de
  consentimiento como "estrictamente necesario" (guía de cookies de la AEPD).
- [PENDIENTE] Fecha de la última actualización.
