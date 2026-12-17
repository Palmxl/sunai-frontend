# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- El director de proyectos y el propietario de SUNAI SOLUTIONS SAS. Todavía no está definido qué hará cada uno en la web; ambos la consultan.
- El director de proyectos decide qué procesos se aprueban, observan o descartan (hoy por Telegram). El propietario sigue el estado general y lo aprobado.
- Martín (programador) la usa para verificar que los agentes corrieron bien.

## Product Purpose
Mostrar, en un solo lugar y sin acciones, lo que producen los agentes de licitaciones de SUNAI: oportunidades encontradas en SECOP, expedientes de los procesos aprobados y el análisis jurídico y técnico de cada pliego definitivo. Lo primero que debe resolver al abrirla: **qué cierra pronto y qué falta** (decisiones pendientes, documentos que faltan, bloqueos).

## Positioning
Es la vitrina interna de un flujo que ya existe (buscador → aprobación → pliego → análisis con citas verificadas). Su valor es la honestidad del estado: cada dato con su fecha de corte, citas con página verificadas contra el pliego, y la diferencia entre "falta soporte" e "incumplimiento comprobado".

## Operating Context
- Licitaciones públicas en Colombia (SECOP I y II). Rango comercial: 40 a 2.000 millones COP; solo mínima cuantía y selección abreviada; el cierre debe caer en los 5 días hábiles siguientes.
- Las decisiones se toman por Telegram; Excel y Telegram son canales complementarios que deben mostrar el mismo estado que la web.
- Uso en computador y celular.

## Capabilities and Constraints
- **Solo muestra, sin backend** (decisión del propietario, 13-dic-2026). No ejecuta agentes, no tiene acciones ni inicio de sesión propio; el acceso privado lo da el hosting (por definir).
- Sitio estático: Vite + React + TypeScript, rutas con HashRouter. Lee `datos.json` (formato en `src/tipos.ts`) que publican los agentes.
- Pantallas: Inicio, Oportunidades, Expediente, Jurídico y técnico, Carpeta SUNAI, Historial, Sistema.
- Estados de requisito: ACREDITADO, FALTA_DOCUMENTO, REQUIERE_ACTUALIZACION, NO_CUMPLE, PENDIENTE_VERIFICACION, NO_APLICA.
- Estados de agente: trabajando, en espera, bloqueado, sin señal.
- Nunca mostrar datos viejos como actuales; nunca exponer secretos en el frontend.
- Por definir: hosting, dominio, número de usuarios.

## Brand Commitments
- Nombre: SUNAI (SUNAI SOLUTIONS SAS). No hay logo, colores ni tipografía definidos.
- Idioma: español de Colombia.

## Evidence on Hand
- `public/datos.json` son datos **inventados** para la maqueta. No hay datos reales conectados todavía. No inventar más.

## Product Principles
1. Lo urgente primero: cierres próximos, decisiones pendientes y bloqueos antes que cualquier otra cosa.
2. Honestidad del estado: fecha de corte visible, errores explícitos, nada se marca como cumplido sin evidencia.
3. Solo consulta: la web no sugiere acciones que no puede ejecutar; las decisiones viven en Telegram.
4. Cada requisito lleva su página y cita; la evidencia se ve junto al requisito.
