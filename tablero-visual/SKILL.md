---
name: tablero-visual
description: Convierte ideas técnicas, de desarrollo de software o de IT en un tablero visual interactivo (una página HTML con la identidad de Trianametria Software) para entender conceptos de forma gráfica. Incluye mapa mental navegable, secuencias y flujos animados paso a paso, arquitecturas en 3D isométrico, capas apiladas, casos de uso, simulaciones «¿qué pasa si…?» con y sin la tecnología, analogías y ejemplos reales, con un selector de nivel sencillo/técnico. Úsala siempre que alguien quiera entender, explicar, enseñar, visualizar, diagramar o «ver en gráfico» un concepto técnico (APIs, Kubernetes, OAuth, microservicios, bases de datos, redes, cloud, IA, ciberseguridad, DevOps, blockchain…), la arquitectura de un repositorio o código, un documento técnico o una idea de proyecto o app, aunque no diga «tablero» ni «mapa mental». Por ejemplo: «explícame X con gráficos», «hazme un mapa mental de…», «no entiendo cómo funciona X, muéstramelo», «diagrama de casos de uso de mi app», «explícaselo a mi jefe de forma visual», «visual explainer», «mind map», «architecture diagram».
---

# Tablero visual

Convierte un tema técnico en una página que se entiende **mirando y tocando**, no leyendo. Lo gráfico va primero. El texto aparece cuando el lector toca algo.

El motor gráfico ya está hecho en `assets/plantilla.html`. Incluye el mapa mental, la secuencia, el flujo, el 3D isométrico, las capas, los casos de uso, la analogía, la simulación con y sin una tecnología, la línea de ejemplo y la comparación. Trae también el panel de detalle, el selector sencillo/técnico, el modo oscuro y el diseño para móvil. Tu trabajo es entender el tema, decidir qué gráficos lo explican y escribir los datos. No reescribas el motor: es largo, ya está probado, y rehacerlo cuesta tiempo y errores.

## Identidad de marca

Todos los tableros salen con la identidad de **Trianametria Software** (trianametriasoftware.com). La plantilla ya la trae:
- la banda cósmica con el logo y el enlace a la web;
- el morado nebula de la marca y el cian para lo que se mueve;
- los títulos en Space Grotesk y las secciones numeradas («01 · MAPA»);
- la firma «Tú imaginas. Nosotros lo hacemos posible.» en el pie.

No la quites ni la cambies, aunque el tema sea de otra empresa: el tablero lo firma Trianametria. Tu parte es aprovecharla:
- En el título general, marca con `**…**` la palabra clave («Cómo funciona **OAuth**») para que salga en morado, como en la web de la marca.
- Da el color `violeta`, el morado de la marca, a la pieza protagonista: el sistema o la app que se explica.
- En los gráficos a medida, usa las variables de color de la marca que lista `componentes.md`.

## 1. Entiende la entrada

| Te dan… | Qué hacer |
|---|---|
| Un concepto suelto («qué es Kafka») | Usa lo que sabes. Si es reciente o de un producto concreto (versiones, precios, límites), verifícalo antes de afirmarlo. |
| Un texto, documento o PDF | Léelo entero. El tablero refleja *ese* documento, con sus términos y sus cifras, no una versión genérica del tema. |
| Código o un repositorio | Explora la estructura de carpetas, el punto de entrada y las dependencias (`package.json`, `requirements.txt`, `pom.xml`…). Revisa también la configuración, las rutas o endpoints, los modelos de datos y los servicios externos. Dibuja la arquitectura **real**, con los nombres reales de módulos y servicios. |
| Una idea de proyecto | Descompónla en usuarios, casos de uso, piezas y tecnologías. Lo que propongas tú, y que el usuario no dijo, se marca como propuesta en el texto. |

## 2. Decide el nivel inicial

Todo el tablero tiene dos capas de texto, `simple` y `tecnico`. El lector cambia de una a otra con el selector **Sencillo / Técnico**, así que el mismo tablero sirve para un gerente y para un desarrollador. Tú solo eliges con cuál se abre (`nivel`):

- `tecnico`: si la persona escribe con jerga, pide detalle o la entrada es código.
- `simple`: si dice que es para clientes, jefes, una clase o principiantes, o si no hay pistas.

No preguntes por el nivel, salvo que el público cambie qué contenido incluir y no solo cómo decirlo.

Cómo escribir cada capa:
- **simple**: sin jerga. Si un término es inevitable, defínelo en la misma frase. Frases cortas, una idea por frase, analogías concretas.
- **tecnico**: nombres reales de protocolos, estándares, comandos, códigos de estado y puertos, y órdenes de magnitud típicos. Precisa pero breve: de 1 a 3 frases.

## 3. Planea antes de escribir datos

Arma el guion en este orden:

1. **La idea en una frase** (`idea`): lo que el lector debería recordar si solo lee el encabezado.
2. **Las ramas del mapa mental**, entre 4 y 6: las partes del tema que no se solapan.
3. **Qué secciones usar**, según la naturaleza del tema:

| Si el tema tiene… | Usa |
|---|---|
| partes y relaciones (siempre) | `mapa` |
| mensajes entre actores en orden: protocolos, autenticación, pagos, una petición web | `secuencia` |
| un proceso o pipeline con etapas o decisiones: CI/CD, ETL, compilación, validaciones | `flujo` |
| piezas de infraestructura: servidores, bases de datos, colas, nubes, redes | `iso` (3D) |
| niveles apilados: modelo OSI, stack tecnológico, capas de software | `capas` |
| usuarios con objetivos: requisitos, una app por construir | `casos` |
| un «¿qué pasa si…?»: por qué sirve una tecnología (con ella y sin ella) ante picos de tráfico, averías o ataques: Kubernetes, caché, balanceador, réplicas, colas, límites de peticiones | `simulacion` |
| alternativas: REST frente a GraphQL, SQL frente a NoSQL | `comparar` |
| algo que se entiende mejor comparado con la vida diaria (casi siempre) | `analogia` |
| un caso concreto que aterriza todo | `linea` (ejemplo real) |

Un buen tablero tiene **entre 4 y 6 secciones**:
- `mapa`, siempre primero.
- Al menos un **mecanismo en movimiento** (`secuencia`, `flujo`, `iso` o `simulacion`). Ahí es donde el lector entiende de verdad: viendo el mecanismo funcionar.
- Si la pregunta es «¿para qué sirve?» o «¿por qué lo necesitamos?», añade una `simulacion` con y sin la tecnología. Ver cómo se cae el servicio sin ella y cómo aguanta con ella convence más que cualquier lista de ventajas, sobre todo a un público no técnico.
- Una `analogia`.
- Un ejemplo real (`linea`).

No pongas dos secciones que muestren lo mismo.

El orden sugerido es mapa → mecanismo → estructura → analogía → ejemplo real → comparación. Si el nivel es `simple`, sube la analogía al segundo lugar: así el lector tiene el marco mental antes de ver el mecanismo.

## 4. Construye

1. Copia la plantilla a la carpeta de trabajo con un nombre claro, por ejemplo `tablero-oauth.html` (con `cp` en bash o `Copy-Item` en PowerShell).
2. En la copia, cambia solo dos cosas:
   - `<title>Tablero visual</title>`, por un nombre de 2 a 4 palabras.
   - El bloque al final del archivo, entre `<!-- TABLERO:INICIO -->` y `<!-- TABLERO:FIN -->`, por tu `window.TABLERO = {...}`. Para no leer el archivo entero, busca el marcador `TABLERO:INICIO` y lee solo desde ahí.
3. Lee `references/componentes.md` antes de escribir los datos: ahí está el formato de cada sección. `references/ejemplo-catalogo.js` es un tablero completo que sirve de referencia.

### Lo que hace bueno a un tablero

- **Etiquetas cortas en el dibujo**, de 2 a 4 palabras. La explicación va en `simple` y `tecnico`, que aparecen al tocar. Un gráfico lleno de texto deja de ser gráfico.
- **Todo lo que se puede tocar explica algo.** Cada nodo del mapa, bloque 3D, capa, caso de uso y paso lleva al menos `simple`. Un nodo sin explicación es un callejón sin salida para quien explora.
- **Cada color significa lo mismo en todo el tablero.** Si el cliente es `azul` en la secuencia, también lo es en el 3D y en los casos de uso. Asigna un color por familia (cliente, tus servicios, datos, seguridad, terceros) y respétalo.
- **Una sola analogía, coherente.** Lleva varias piezas a la misma escena: un restaurante, el correo postal, un aeropuerto. Termina siempre con `falla`, el punto donde se rompe la analogía, para que no deje una idea equivocada.
- **El ejemplo real es concreto**: pasos con tiempos o cifras típicas. No inventes datos de empresas reales. Si no los conoces con certeza, usa un caso ilustrativo («una tienda online») y dilo en `empresa` o en `nota`.
- **Simplificar no es mentir.** Si la versión sencilla deja fuera algo importante, el `tecnico` lo dice.
- **El idioma es el del usuario.**

### Gráficos a medida

Algunos temas tienen una forma física reconocible que ningún componente dibuja bien: una cadena de bloques, una red neuronal, un pipeline de CPU, un árbol B. Para esos, añade una sección `{ tipo: "html", html: "<svg>…</svg>" }` con tu propio dibujo. Usa como máximo una sección de este tipo y sigue las reglas de `componentes.md`: colores con variables CSS, texto de 13 px o más, y una animación que se apague con `prefers-reduced-motion`.

## 5. Revisa

Si tienes un navegador, abre el archivo y míralo. Cuando una sección falla, el tablero la marca en rojo («No se pudo dibujar esta sección (…)») e indica la causa. Revisa además:
- que ninguna etiqueta tape a otra, sobre todo en el 3D;
- que el botón Reproducir recorra los pasos;
- que el selector Sencillo/Técnico cambie los textos.

Sin navegador, relee el objeto `TABLERO`. Comprueba las comas y las comillas, y que cada `de`, `a`, `actores` y `contiene` apunte a un `id` que existe. Son los errores más comunes.

## 6. Entrega

- Si tienes una herramienta para publicar páginas o artefactos desde un archivo, publica el HTML con un título de 2 a 4 palabras y da el enlace.
- Si no la tienes, deja el `.html` en la carpeta de trabajo y da la ruta. Se abre en cualquier navegador; sin internet solo pierde la tipografía.
- En la respuesta escribe 2 o 3 líneas: qué contiene el tablero y por dónde empezar («abre el mapa y luego dale a Reproducir en la secuencia»). No repitas en el chat el contenido del tablero.
