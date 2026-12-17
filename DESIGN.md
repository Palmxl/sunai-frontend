# Diseño · SUNAI Licitaciones

La web es el **tablero de salidas** de las licitaciones: el marco es negro de paleta con acero, y lo que se lee con calma va en papel de horario. Rechaza el SaaS blanco con acento azul.

## Color (`src/estilos.css`, `:root`)

| Token | Valor | Uso |
|---|---|---|
| `--paleta` | `#0e0f10` | Riel, barra superior, tablero, leyenda |
| `--paleta-cara` | `#1a1c1e` | Cara de cada celda split-flap |
| `--acero` / `--acero-oscuro` | `#b6bbc2` / `#7d838c` | Texto sobre negro |
| `--papel` | `#f3f2ed` | Fondo de lectura |
| `--hoja` | `#ffffff` | Superficies (hojas) |
| `--tinta` / `--tinta-2` | `#15171a` / `#4f555c` | Texto principal y secundario |
| `--ambar` | `#f2a900` | Foco, selección, lo que vence pronto, pestaña activa |
| `--rojo` | `#d8382b` | Vencido, no cumple, bloqueado |
| `--verde` | `#2e9e5b` | Acreditado, admitido, trabajando |

Hay un solo acento (ámbar). El rojo y el verde solo se usan en lámparas de estado.

## Tipografía

- **Sofia Sans Condensed**, en mayúsculas y espaciada: títulos, rótulos, botones, pestañas y celdas del tablero.
- **Sofia Sans**: todo lo que se lee. Cifras tabulares en todo el sitio.
- Las fuentes son variables y locales, en `src/fuentes/`.
- Escala: h1 de 2rem, cuerpo de 0.9375rem y rótulos de 0.75rem.

## Forma

- Radio de 6 px en hojas y botones, y de 4 px en lámparas y celdas.
- Elevación solo con borde de 1 px. Sin sombras ni gradientes.

## Componentes

- **Flap** (`componentes/Flap.tsx`): texto en celdas de paleta.
  - Con `aria-hidden`, más el texto real en `.sr`.
  - Gira una sola vez por sesión, la primera vez que se pinta Inicio.
- **Icono** (`componentes/Icono.tsx`): trazos propios en una retícula de 20 px, con trazo de 1.6.
- **Lampara** (`formato.tsx`): punto de color y nombre del estado. Tonos:
  - `verde`, `ambar` y `rojo`;
  - `hueco` (por verificar o sin decisión);
  - `apagada` (descartado o no aplica).
- **Botón**: `.boton` y `.boton.primario` (negro con texto ámbar al pasar el puntero).
- **Hoja**: `.hoja` con `h2` u `.hoja-cab`.
- **Tablas**: `table.datos.fichas`. En el celular se leen como fichas de "etiqueta: valor".

## Movimiento

- Curva `--ease-out: cubic-bezier(.23,1,.32,1)`.
- Cambio de pantalla: 200 ms, opacidad y 6 px.
- Botones con `:active scale(.97)`.
- La pestaña activa tiene un subrayado ámbar que se desliza.
- Hover solo con `(hover:hover) and (pointer:fine)`.
- Con `prefers-reduced-motion: reduce`, solo se usan fundidos de opacidad: las paletas no giran, las barras no se llenan y las lámparas no laten.

## Reglas

- Nada de violeta, texto con gradiente, glass, ni íconos con emoji o unicode.
