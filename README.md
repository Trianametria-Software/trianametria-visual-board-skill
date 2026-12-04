# tablero-visual

Una skill de Claude que convierte ideas técnicas, de desarrollo de software o de IT en un **tablero visual interactivo**. El tablero es una sola página HTML con la identidad de [Trianametria Software](https://trianametriasoftware.com).

> Tú imaginas. Nosotros lo hacemos posible.

## Qué hace

A partir de un concepto («qué es Kafka»), un documento, un repositorio de código o una idea de proyecto, Claude arma un tablero con entre 4 y 6 secciones. Elige entre estos tipos:

| Tipo | Qué muestra |
|---|---|
| `mapa` | Mapa mental navegable, con zoom y ramas que se abren |
| `secuencia` | Mensajes entre actores, con reproductor paso a paso |
| `flujo` | Proceso o pipeline por etapas, con flechas animadas |
| `iso` | Arquitectura en 3D isométrico, con paquetes que viajan |
| `capas` | Placas apiladas en 3D (modelo OSI, stack tecnológico) |
| `casos` | Diagrama de casos de uso |
| `simulacion` | «¿Qué pasa si…?» con y sin la tecnología: picos, averías, ataques |
| `analogia` | Comparación con la vida diaria y dónde deja de valer |
| `linea` | Un ejemplo real con sus hitos |
| `comparar` | Tabla de alternativas con veredicto |
| `html` | Gráfico SVG a medida |

Todos los tableros traen un selector de nivel (sencillo o técnico), un panel de detalle al tocar cada pieza, modo oscuro y diseño para móvil.

## Estructura

```
tablero-visual/
├── SKILL.md                      instrucciones para Claude
├── assets/plantilla.html         motor gráfico: Claude solo escribe los datos
├── references/
│   ├── componentes.md            formato de datos de cada tipo de sección
│   └── ejemplo-catalogo.js       tablero de ejemplo con todos los tipos
└── evals/                        3 casos de prueba con sus criterios
scripts/empaquetar.ps1            genera tablero-visual.skill
```

## Instalar

- **Claude Code:** copia la carpeta `tablero-visual` (sin `evals`) a `~/.claude/skills/tablero-visual`.
- **claude.ai:** genera el paquete y súbelo en la configuración de Capacidades.

## Empaquetar

```powershell
.\scripts\empaquetar.ps1
```

Crea `tablero-visual.skill` en la raíz del repositorio. Incluye `SKILL.md`, `assets` y `references`, pero no las pruebas.

## Pruebas

Los casos de `tablero-visual/evals` siguen el formato que lee `claude plugin eval`:

- `k8s-jefe`: explicar Kubernetes a un jefe no técnico.
- `oauth-pkce`: OAuth 2.0 con PKCE para un desarrollador backend.
- `app-edificio`: una idea de app para un edificio residencial.

En la primera iteración, con la skill se cumplieron todos los criterios (18 de 18). Sin la skill se cumplieron 11 de 18, es decir, un 61 %. Las diferencias principales fueron la identidad de marca, el mapa mental, las analogías que dicen dónde dejan de valer y las propuestas marcadas como tales.
