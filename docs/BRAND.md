# Dirección visual

## Concepto

**«Your business. Better connected.»** — precisión y conexión. La identidad evita el lenguaje visual genérico de la IA (robots, cerebros, circuitos) y se apoya en tres recursos:

1. **El símbolo como protagonista.** La A geométrica, iluminada en violeta y turquesa sobre azul noche.
2. **Retícula de construcción.** Líneas finas, círculos y nodos que sugieren ingeniería y orden, nunca decoración tecnológica.
3. **Contexto real de negocio.** En lugar de ilustraciones abstractas, «nodos» con objetos reales del trabajo (pedido, parte de trabajo, factura), marcados como ejemplo ficticio.

## Logotipo

- Pierna izquierda violeta, pierna derecha turquesa **separadas en el vértice**; la barra transversal en degradado es el elemento que conecta.
- Sin ® (registro no confirmado). Wordmark en Manrope ExtraBold con tracking amplio; descriptor `TECHNOLOGY & BUSINESS SYSTEMS`.
- Archivos: `src/components/brand/Logo.tsx` (componente), `src/app/icon.svg` (favicon), `public/antebic-symbol.svg`.
- **Es una interpretación vectorial del brief**: la imagen de referencia no llegó al entorno de desarrollo. Cuando exista el archivo oficial, basta con sustituir los tres trazados `path` del componente y los SVG.

## Color

| Token | Valor | Uso |
|---|---|---|
| `night-900` | `#080D20` | Fondo principal |
| `night-850 / 800` | `#0B112A` / `#0F1633` | Superficies |
| `violet-500` | `#795BFF` | Acción principal, acento |
| `teal-500` | `#23C9B2` | Acento secundario, estados positivos |
| `paper` | `#F4F5FA` | Texto principal |
| `slate-300…500` | `#B4BBD3` … `#6C7596` | Texto secundario |

Los degradados se limitan al titular del hero, al símbolo y a líneas finas. Paleta de gráficos (validada para el fondo oscuro): `#795BFF`, `#14A08D`, `#4A8FE6`, `#C98C25`, `#E2526C`.

Los estados siempre combinan **color + punto + texto** (nunca solo color).

## Tipografía

- **Manrope** (titulares): geométrica, con personalidad, tracking negativo en tamaños grandes.
- **Inter** (texto e interfaz): máxima legibilidad, cifras tabulares en tablas e importes.
- Monoespaciada del sistema para códigos (facturas, pedidos, archivos).

## Movimiento

Entradas suaves al hacer scroll (una vez), trazo animado del anillo del hero, toasts y paneles con transición corta. Todo se desactiva con `prefers-reduced-motion`.

## Tono

Corporativo, claro, sin superlativos. No se prometen resultados no demostrados ni se inventan clientes, cifras, testimonios o certificaciones. Lo que aún no existe se marca como «En desarrollo».
