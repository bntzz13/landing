# Dirección visual

## Concepto

**«Your business. Better connected.»** — precisión y conexión. La identidad evita el lenguaje visual genérico de la IA (robots, cerebros, circuitos) y se apoya en tres recursos:

1. **El símbolo como protagonista.** La A de cinta plegada, grande e iluminada en el hero sobre azul noche.
2. **Líneas de luz.** Ondas finas violeta y turquesa en el fondo del hero, estáticas y discretas.
3. **Producto real.** La vista del panel (en marco de portátil) y la fila de servicios enlazan con lo que existe hoy; nada decorativo sin función.

## Logotipo

- A de **cinta plegada**: pierna delantera violeta claro, pierna trasera violeta profundo y una curva turquesa como barra transversal («Better connected»).
- Sin ® (registro no confirmado). Wordmark en Manrope ExtraBold; descriptor `TECHNOLOGY & BUSINESS SYSTEMS` o, en el panel, el nombre de producto «Operations».
- Archivos: `src/components/brand/Logo.tsx` (componente y trazados `symbolPaths`), `src/app/icon.svg` (favicon), `public/antebic-symbol.svg`, `src/app/[locale]/opengraph-image.tsx`.
- **Es una reconstrucción vectorial a partir de las maquetas facilitadas**, no el archivo original. Cuando exista el SVG oficial, basta con sustituir los tres trazados en esos archivos.

## Componentes de la maqueta

- Botón principal blanco y secundario con borde violeta en el hero; violeta sólido en el resto.
- Etiquetas tipo píldora sobre los titulares de sección.
- Panel: elemento activo del menú en violeta sólido, tarjetas KPI tintadas, donut de estados, píldoras de estado sólidas (fondo saturado y texto oscuro, para contraste), paginación numerada y barra de pestañas inferior en móvil.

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

Los estados siempre llevan **texto** además del color (nunca solo color). Las tendencias de los KPI llevan flecha y signo.

## Tipografía

- **Manrope** (titulares): geométrica, con personalidad, tracking negativo en tamaños grandes.
- **Inter** (texto e interfaz): máxima legibilidad, cifras tabulares en tablas e importes.
- Monoespaciada del sistema para códigos (facturas, pedidos, archivos).

## Movimiento

Entradas suaves al hacer scroll (una vez), aparición del símbolo del hero, toasts, menús y paneles con transición corta. Todo se desactiva con `prefers-reduced-motion`.

## Tono

Corporativo, claro, sin superlativos. No se prometen resultados no demostrados ni se inventan clientes, cifras, testimonios o certificaciones. Lo que aún no existe se marca como «En desarrollo».
