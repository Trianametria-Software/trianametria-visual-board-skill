# Componentes del tablero

Formato de datos de cada sección. Encontrarás un ejemplo completo de todos los tipos en `ejemplo-catalogo.js`.

Contenido:
1. Estructura general
2. Campos comunes
3. `mapa`
4. `secuencia`
5. `flujo`
6. `iso` (3D)
7. `capas`
8. `casos`
9. `analogia`
10. `linea`
11. `comparar`
12. `simulacion`
13. `html`
14. Iconos y colores
15. Errores frecuentes

---

## 1. Estructura general

```js
window.TABLERO = {
  titulo: "Cómo funciona **OAuth**",    // encabezado, de 2 a 6 palabras; lo que va entre ** sale en morado de marca
  etiqueta: "Tablero visual",           // opcional; la línea pequeña en cian sobre el título
  idea: "La idea en una frase…",        // admite **negrita** y `código`
  nivel: "simple",                      // "simple" | "tecnico": el nivel con el que se abre
  publico: "Para el equipo comercial",  // opcional; aparece bajo el selector
  secciones: [ /* entre 4 y 6 */ ],
  fuentes: [ { texto: "RFC 6749", url: "https://www.rfc-editor.org/rfc/rfc6749" } ], // opcional
  nota: "…"                             // opcional; va al pie
};
```

Cada sección tiene estos campos:

```js
{ tipo: "mapa", titulo: "…", texto: "…", nav: "Mapa", datos: { … } }
```

- `tipo`: `mapa`, `secuencia`, `flujo`, `iso`, `capas`, `casos`, `analogia`, `linea`, `comparar`, `simulacion` o `html`.
- `titulo`: una afirmación, como «La API es la única puerta», no un rótulo como «Arquitectura». Igual que el título general, admite `**…**` para resaltar en morado la parte clave («La API es **la única puerta**»). Úsalo en el título general y como mucho en dos o tres secciones: si todo resalta, nada resalta.
- `texto`: 1 o 2 frases bajo el título. Puede ser texto o `{ simple: "…", tecnico: "…" }`.
- `nav`: opcional, de 1 a 2 palabras para la barra de navegación y para el rótulo numerado sobre el título («01 · MAPA»). Si falta, se usa un nombre según el tipo.
- `datos`: lo propio de cada tipo, que se describe abajo.

## 2. Campos comunes

Todo elemento que se puede tocar (nodo, actor, bloque, capa, caso, pieza) acepta estos campos:

| Campo | Para qué |
|---|---|
| `label` | Nombre corto que se dibuja (1–4 palabras) |
| `icono` | Nombre de icono (sección 14) |
| `color` | Color de familia (sección 14) |
| `simple` | Explicación sin jerga; aparece al tocar |
| `tecnico` | Explicación técnica; aparece al tocar |
| `ejemplo` | Caso concreto; aparece al tocar |

Al tocar un elemento se abre un panel con «En sencillo», «En técnico» y «Ejemplo», solo los que existan. El nivel activo aparece primero. Si el elemento no tiene ninguno de los tres, no se abre nada.

Los textos admiten `**negrita**` y `` `código` ``. No uses HTML dentro de ellos.

## 3. `mapa`

Es un mapa mental navegable. La raíz va en el centro y las ramas se reparten a ambos lados; en pantallas estrechas, todas van a la derecha. Se puede arrastrar, hacer zoom y abrir o cerrar ramas.

```js
datos: {
  label: "OAuth 2.0", icono: "llave", simple: "…", tecnico: "…",
  hijos: [
    { label: "Roles", icono: "personas", color: "azul", simple: "…", hijos: [
      { label: "Dueño del recurso", simple: "…", tecnico: "…" },
      { label: "Cliente", simple: "…" }
    ]},
    { label: "Tokens", icono: "llave", color: "violeta", simple: "…", hijos: [ … ] }
  ]
}
```

- Usa entre 4 y 6 ramas, con 2 a 5 hojas cada una y hasta 3 niveles. Con más de 32 nodos, el tercer nivel empieza cerrado y el lector lo abre.
- El `icono` solo se dibuja en la raíz y en las ramas. El `color` se define en las ramas y las hojas lo heredan.
- Las etiquetas largas se parten en dos líneas, pero lo ideal es usar de 1 a 4 palabras.

## 4. `secuencia`

Muestra mensajes entre actores, en orden y de arriba hacia abajo. Incluye un reproductor que recorre los pasos con un paquete animado.

```js
datos: {
  actores: [
    { id: "app", label: "Tu app", icono: "movil", color: "azul" },
    { id: "auth", label: "Servidor de autorización", icono: "llave", color: "violeta" }
  ],
  pasos: [
    { de: "app", a: "auth", label: "Pide permiso", simple: "…", tecnico: "…" },
    { de: "auth", a: "app", label: "Código de autorización", respuesta: true, simple: "…" }
  ]
}
```

- Usa de 2 a 5 actores y de 3 a 10 pasos.
- Con `respuesta: true`, la flecha se dibuja punteada. Úsalo para las respuestas.
- Si `de` y `a` son el mismo actor, se dibuja un proceso interno, una flecha que vuelve sobre sí misma.
- El `label` del paso va sobre la flecha: máximo unos 28 caracteres. La explicación va en `simple` y `tecnico`, que se muestran bajo el diagrama al reproducir.

## 5. `flujo`

Muestra un proceso con etapas en una rejilla, con flechas y un reproductor.

```js
datos: {
  nodos: [
    { id: "commit", label: "Commit", icono: "rama", col: 0, fila: 0, color: "azul", simple: "…" },
    { id: "test", label: "Pruebas", icono: "check", col: 1, fila: 0, color: "verde" }
  ],
  enlaces: [ { de: "commit", a: "test", label: "dispara", simple: "…", tecnico: "…" } ],
  pasos: [ … ]  // opcional; si falta, los enlaces en orden son los pasos
}
```

- `col` y `fila` empiezan en 0. Usa como máximo 4 columnas. Si hay más etapas, haz una «serpiente»: la fila 0 va de izquierda a derecha y la fila 1 de derecha a izquierda, como en el ejemplo.
- En pantallas estrechas, la rejilla se gira sola a vertical.
- El `label` de un enlace tiene de 1 a 3 palabras, o es un número de paso.
- Si hay un enlace de ida y otro de vuelta entre los mismos nodos, se separan solos.
- Para una decisión (sí/no), usa dos enlaces que salen del mismo nodo con `label: "sí"` y `label: "no"`.

## 6. `iso` (3D isométrico)

Muestra la arquitectura como bloques en volumen sobre un suelo. Las conexiones son trazas en el suelo por las que viajan paquetes. Al tocar un bloque se ve su explicación.

```js
datos: {
  bloques: [
    { id: "web", label: "Servidor web", forma: "servidor", icono: "servidor", col: 1, fila: 0, h: 1.6, color: "verde", simple: "…" },
    { id: "bd", label: "Base de datos", forma: "cilindro", icono: "bd", col: 2, fila: 0, h: 1.2, color: "ambar" },
    { id: "user", label: "Usuario", forma: "persona", col: 0, fila: 0, w: 1, d: 1, h: 1.3, color: "azul" }
  ],
  zonas: [ { label: "VPC privada", contiene: ["web", "bd"], color: "verde" } ],
  enlaces: [ { de: "user", a: "web", label: "HTTPS" }, { de: "web", a: "bd", label: "SQL", doble: true } ],
  pasos: [ { de: "user", a: "web", label: "…", simple: "…" } ]  // opcional: añade reproductor
}
```

**Posición**
- `col` va de izquierda a derecha en pantalla y `fila` del fondo hacia el frente. Ambos admiten decimales.
- Deja una columna de distancia entre vecinos de la misma fila.
- Las piezas altas tapan lo que tienen detrás. Pon las altas al fondo (`fila` 0) y las bajas al frente.
- Usa entre 3 y 8 bloques. Con más se lee mal: divídelos en dos secciones o usa `flujo`.

**Formas y tamaños**
- `forma`:
  - `caja` (por defecto)
  - `servidor`: caja con ranuras y luces
  - `cilindro`: base de datos o almacenamiento
  - `persona`: usuario
- Tamaños en unidades:
  - `w` y `d`: la base, 1.2 por defecto.
  - `h`: la altura, 1 por defecto. Para servidores usa entre 1.5 y 1.8; para bases de datos, 1.2; para plataformas o redes, 0.3.
  - `z`: eleva el bloque. Se usa poco.
- El `icono` se pinta sobre la cara superior. En `persona` no se usa.

**Zonas y enlaces**
- Las `zonas` con `contiene` envuelven solas a sus bloques: una nube, una VPC, una red interna o un proveedor externo. Ajusta el borde con `margen` (por defecto 0.7).
- Ningún bloque ajeno debe caer dentro del área de una zona. Muévelo una columna más allá.
- El `label` de la zona se dibuja como una pastilla en mayúsculas junto a su borde. El motor le busca un hueco que no tape bloques, etiquetas ni rótulos de enlaces. Usa de 1 a 3 palabras: «Se construye», «Nube», «Proveedor externo».
- Los `enlaces` siguen el suelo en forma de L. Con `doble: true` se añade un paquete de vuelta. Sus etiquetas tienen 1 o 2 palabras: «HTTPS», «SQL», «eventos».
- `espacio` (por defecto 1.7) separa más o menos las columnas.

**Modo avanzado.** En lugar de `col` y `fila` puedes usar `x` e `y` sobre el suelo: `x` avanza hacia abajo-derecha e `y` hacia abajo-izquierda. En ese modo, las zonas llevan `x, y, w, d` explícitos.

## 7. `capas`

Muestra placas apiladas en 3D que se separan al aparecer en pantalla. Al tocar una capa, las de encima se levantan para mostrarla.

```js
datos: {
  capas: [   // la primera es la de arriba
    { label: "Aplicación (HTTP)", icono: "api", color: "verde", simple: "…", tecnico: "…", ejemplo: "…" },
    { label: "Transporte (TCP)", icono: "enviar", color: "azul", simple: "…" }
  ]
}
```

- Usa de 3 a 7 capas, con etiquetas de hasta unas 5 palabras.

## 8. `casos`

Es un diagrama de casos de uso. El sistema va en el centro y los actores a los lados. Al pasar el cursor por un actor se resaltan sus casos.

```js
datos: {
  sistema: "App de citas médicas",
  actores: [
    { id: "paciente", label: "Paciente", lado: "izq", color: "azul", simple: "…" },
    { id: "pagos", label: "Pasarela de pagos", lado: "der", tipo: "sistema", icono: "tarjeta", color: "rosa" }
  ],
  casos: [
    { id: "reservar", label: "Reservar una cita", actores: ["paciente"], simple: "…", tecnico: "…" },
    { id: "pagar", label: "Pagar la consulta", actores: ["paciente", "pagos"] }
  ],
  relaciones: [ { de: "reservar", a: "pagar", tipo: "incluye" } ]  // o "extiende"
}
```

- Por convención, las personas van a la izquierda y los sistemas externos (`tipo: "sistema"`) a la derecha.
- Usa de 3 a 10 casos, con etiquetas que empiecen por un verbo: «Reservar una cita».
- Si un caso no tiene `color`, toma el de su primer actor.
- El motor ordena los casos por actor y pone juntos los que tienen una relación, para que la flecha «incluye» o «extiende» no cruce otros casos. Aun así, usa como mucho 2 o 3 relaciones: cada una añade una flecha.

## 9. `analogia`

Muestra parejas entre lo técnico y una escena de la vida diaria, y termina indicando dónde falla la comparación.

```js
datos: {
  escena: "una oficina de correos",
  pares: [
    { tec: "Paquete IP", vida: "Una carta", icono_tec: "enviar", icono_vida: "correo", texto: "…" }
  ],
  falla: "Dónde se rompe la analogía…"
}
```

- Usa de 3 a 6 pares, todos de la **misma** escena.
- `texto` y `falla` admiten `{ simple, tecnico }`.

## 10. `linea`

Es el ejemplo real: una secuencia de hitos con tiempo o cifra. Se ve horizontal en pantallas anchas y vertical en el móvil.

```js
datos: {
  empresa: "Caso ilustrativo",     // o el nombre real, solo si los datos son verificables
  contexto: "Una tienda online en el Black Friday.",
  hitos: [ { tiempo: "0 ms", label: "El cliente paga", icono: "tarjeta", texto: "…" } ],
  nota: "Cifras aproximadas para mostrar el orden de magnitud."
}
```

- Usa de 3 a 6 hitos. `color` es opcional, en el hito o en `datos`; por defecto se usa verde.

## 11. `comparar`

Es una tabla de alternativas. En el móvil se apila sola.

```js
datos: {
  columnas: ["SQL", "NoSQL"],
  filas: [ { label: "Estructura", valores: ["Tablas con esquema fijo", "Documentos flexibles"] } ],
  veredicto: "Cuándo elegir cada uno, en una o dos frases."
}
```

## 12. `simulacion`

Es un banco de pruebas de «¿qué pasa si…?». A la izquierda, el lector elige una situación (un pico de tráfico, una avería, un ataque) y, si hay `modo`, la provoca con y sin la tecnología que explicas. A la derecha, las piezas cambian de estado paso a paso, con un semáforo, un aviso, una cifra y una narración. Enseña el *porqué* de una tecnología mejor que una lista de ventajas, porque el lector ve qué se rompe sin ella.

```js
datos: {
  modo: { label: "Kubernetes", sin: "Sin Kubernetes", con: "Con Kubernetes", inicial: "sin" },  // opcional
  metrica: "clientes atendidos",   // opcional: el nombre de la cifra grande
  inicio: { texto: "Un día normal…", semaforo: "verde", aviso: "Todo funciona", metrica: "100 %" },
  grupos: [
    { label: "Quién decide", color: "violeta", piezas: [
      { id: "k8s", label: "Kubernetes", icono: "engranaje", solo: "con", simple: "…" }   // solo existe en el modo «con»
    ] },
    { label: "Servidores", color: "azul", piezas: [
      { id: "s1", label: "Servidor A", icono: "servidor", simple: "…" },
      { id: "s2", label: "Servidor B", icono: "servidor" },
      { id: "s3", label: "Réplica", icono: "servidor", estado: "oculta", simple: "…" }   // aparece durante un evento
    ] }
  ],
  eventos: [
    { label: "Se cae un servidor", icono: "alerta",
      sin: [ { texto: "…", piezas: { s1: "caida" }, semaforo: "rojo", aviso: "Tienda caída", metrica: "50 %" } ],
      con: [
        { texto: "…", piezas: { s1: "caida", k8s: "activa" }, semaforo: "ambar", aviso: "Reparando…", metrica: "50 %" },
        { texto: "…", piezas: { s3: { estado: "nueva", nota: "réplica" } }, semaforo: "verde", aviso: "Recuperado solo", metrica: "100 %" }
      ] }
  ]
}
```

- **Piezas.** Agrúpalas en 2 a 4 `grupos` con 1 a 4 piezas cada uno: «Quién pide», «Tu sistema», «Detrás». En total, entre 4 y 10.
- **Estados** de una pieza:
  - `ok`: normal (por defecto).
  - `activa`: está trabajando y es protagonista de este paso, como la caché que responde o el límite que frena al bot.
  - `nueva`: aparece en este paso, con un pequeño salto. Úsalo para réplicas o recursos que se crean.
  - `saturada`: desbordada, con un pulso ámbar.
  - `caida`: rota, en coral, con una X.
  - `apagada`: fuera de juego, en gris; por ejemplo, un usuario que abandona o un bot bloqueado.
  - `oculta`: todavía no existe; se ve el hueco punteado.
- **`solo: "con"`** (o `"sin"`) hace que la pieza exista solo en ese modo; en el otro empieza oculta. Úsalo para la tecnología que explicas: la caché, el balanceador, el plano de control.
- **Pasos.** Cada paso cambia solo lo que dice. Los cambios se acumulan desde el estado inicial, y cada evento arranca de cero. Un paso puede poner una pieza con `"estado"` o con `{ estado, nota, label }`. `nota` es una etiqueta corta en la esquina de la pieza, de 1 a 2 palabras o una cifra: «500/s», «error 500», «bloqueado».
- **Semáforo:** `verde`, `ambar` o `rojo`. `aviso` es una frase de 2 a 5 palabras junto al semáforo, y `metrica` la cifra grande (texto libre).
- Usa de 2 a 4 eventos, con 2 a 4 pasos por modo. El texto de cada paso va en una o dos frases y admite `{ simple, tecnico }`. El primer paso del modo `con` suele repetir el problema del modo `sin`, para que la diferencia se vea en el segundo.
- **Con `modo`**, cada evento necesita `con` y `sin`. Al terminar, la narración invita a cambiar de modo y repetir; al cambiar, el evento se vuelve a reproducir en el otro modo. **Sin `modo`**, cada evento lleva `pasos` y la sección es un simulador de situaciones sin comparación.
- Las cifras son ilustrativas. Si no son reales, dilo en el texto de `inicio` o en la nota del tablero.

## 13. `html` (gráfico a medida)

```js
{ tipo: "html", titulo: "…", texto: "…",
  html: `<div style="max-width:900px"><svg viewBox="0 0 900 360" width="100%" role="img" aria-label="…">…</svg></div>` }
```

- Usa colores con variables CSS para que funcione en modo oscuro: `var(--ink)`, `var(--muted)`, `var(--line)`, `var(--fondo)`, `var(--marca)` (morado de marca), `var(--acento)` (cian, lo activo o lo que se mueve), `var(--verde)`, `var(--azul)`, `var(--ambar)`, `var(--violeta)`, `var(--rosa)` y `var(--gris)`. Para fondos de «cosmos» que no cambian con el tema están `var(--cosmos)`, `var(--orbital)`, `var(--nebula)` y `var(--cian)`.
- Para el relieve, mezcla colores: `color-mix(in oklab, var(--verde) 55%, #fff)` para la cara clara y `color-mix(in oklab, var(--verde) 66%, #000)` para la oscura.
- El texto debe verse de 13 px o más al ancho real: con un `viewBox` de 900, usa `font-size` de 16 en adelante.
- Si animas, que la animación explique algo, como datos que se mueven o un orden. Pon los `@keyframes` en un `<style>` dentro del propio html, envueltos en `@media (prefers-reduced-motion: no-preference)`.
- No uses imágenes externas ni `</script>`. Si el html lleva comillas invertidas, escápalas.

## 14. Iconos y colores

**Iconos**
- Tecnología: `usuario`, `personas`, `navegador`, `movil`, `servidor`, `bd`, `nube`, `api`, `candado`, `llave`, `escudo`, `engranaje`, `codigo`, `contenedor`, `cola`, `rayo`, `red`, `archivo`, `correo`, `tarjeta`, `chip`, `ia`, `grafico`, `globo`, `rama`, `terminal`, `reloj`, `alerta`, `check`, `busqueda`, `mensaje`, `enviar`, `balanza`, `capas`, `ojo`, `funcion`, `wifi`, `lista`, `ubicacion`.
- Vida diaria: `carrito`, `tienda`, `dinero`, `casa`, `libro`, `camion`, `restaurante`, `banco`.
- También se aceptan alias en inglés y sinónimos:
  - `db`, `database` → `bd`
  - `docker` → `contenedor`
  - `cache` → `rayo`
  - `git` → `rama`
  - `lambda`, `serverless` → `funcion`
  - `token` → `llave`
  - `internet`, `dns` → `globo`
  - `balanceador` → `balanza`
  - `monitoreo` → `ojo`
- Un nombre desconocido dibuja un círculo genérico. No es un error, pero queda pobre.

**Colores:** `violeta`, `azul`, `verde`, `ambar`, `rosa`, `coral` y `gris`. Si no indicas color, se asignan en ese orden. `violeta` es el morado de la marca: dáselo a la pieza protagonista del tablero (tu sistema, tu app). Lo «activo» (el paso que suena en el reproductor, los paquetes que viajan) se pinta siempre en cian, que no es un color de categoría.

## 15. Errores frecuentes

- Un `id` que no existe en `de`, `a`, `actores`, `contiene` o en las `piezas` de un paso de simulación. El tablero lo indica en rojo dentro de la sección.
- En `simulacion`, un estado mal escrito («caído» en vez de `caida`) o un evento sin `con` o `sin` cuando hay `modo`. También se indica en rojo.
- Una coma de más o de menos, o comillas sin cerrar. Si el objeto entero falla, la página queda en «Cargando el tablero…». Revisa la consola del navegador.
- Comillas invertidas dentro de un texto que ya está entre comillas invertidas.
- Etiquetas largas en el 3D o en las flechas de secuencia: se pisan con sus vecinas. Acórtalas y lleva el detalle a `simple`.
- Bloques 3D en la misma `col` y en `fila` contiguas: el de adelante tapa al de atrás.
