// Ejemplo de referencia: un tablero que usa TODOS los tipos de sección.
// Un tablero real usa 4-6 secciones; este muestra el catálogo completo para copiar formas de datos.
window.TABLERO = {
  titulo: "Cómo funciona **una API**",
  idea: "Una API es un **contrato**: tu app pide algo con un formato acordado y otro sistema responde, sin que tengas que saber cómo funciona por dentro.",
  nivel: "simple",
  publico: "Para equipos de producto y negocio",
  secciones: [
    {
      tipo: "mapa",
      titulo: "Todo lo que hay detrás de una API",
      texto: "Cinco ramas: qué se pide, qué se responde, quién puede pedir, de qué estilos hay y cómo se documenta. Toca cualquier nodo.",
      datos: {
        label: "API", icono: "api",
        simple: "Una puerta de entrada ordenada a los datos o funciones de otro sistema.",
        tecnico: "Interfaz de programación de aplicaciones: operaciones expuestas, normalmente sobre HTTP, con un formato de petición y respuesta definido en un contrato.",
        hijos: [
          { label: "Petición", icono: "enviar", simple: "Lo que tu app pide.", hijos: [
            { label: "Método", simple: "Qué quieres hacer: leer, crear, cambiar o borrar.", tecnico: "Verbos HTTP: `GET`, `POST`, `PUT`, `PATCH`, `DELETE`." },
            { label: "Ruta", simple: "Sobre qué cosa actúas.", tecnico: "El endpoint, por ejemplo `/pedidos/4521`." },
            { label: "Cabeceras", simple: "Datos sobre la petición, como quién eres.", tecnico: "`Authorization`, `Content-Type: application/json`, `Accept-Language`." },
            { label: "Cuerpo", simple: "El contenido que envías, como los platos del pedido.", tecnico: "Normalmente JSON; solo en métodos que envían datos (`POST`, `PUT`, `PATCH`)." }
          ]},
          { label: "Respuesta", icono: "mensaje", simple: "Lo que el sistema te devuelve.", hijos: [
            { label: "Código de estado", simple: "Un número que dice si salió bien.", tecnico: "`2xx` éxito, `4xx` error de quien pide, `5xx` error del servidor." },
            { label: "Datos", simple: "La información pedida, en un formato estándar.", tecnico: "JSON en la mayoría de APIs web; XML o Protobuf en algunas." },
            { label: "Tiempo de respuesta", simple: "Cuánto tarda en contestar.", tecnico: "Latencia; una API interna rápida responde en decenas de milisegundos." }
          ]},
          { label: "Seguridad", icono: "candado", simple: "Quién puede pedir qué.", hijos: [
            { label: "Autenticación", simple: "Demostrar quién eres.", tecnico: "API keys, tokens JWT, OAuth 2.0." },
            { label: "Autorización", simple: "Qué te está permitido hacer.", tecnico: "Permisos o scopes asociados al token." },
            { label: "Límite de uso", simple: "Cuántas peticiones puedes hacer por minuto.", tecnico: "Rate limiting; al pasarte, la API responde `429 Too Many Requests`." }
          ]},
          { label: "Estilos", icono: "capas", simple: "Distintas formas de diseñar una API.", hijos: [
            { label: "REST", simple: "Una dirección por cada cosa.", tecnico: "Recursos con URL propia y verbos HTTP; el estilo más común." },
            { label: "GraphQL", simple: "Una sola dirección donde describes exactamente qué quieres.", tecnico: "Consultas tipadas sobre un esquema; el cliente elige los campos." },
            { label: "Webhooks", simple: "La API te avisa a ti cuando pasa algo.", tecnico: "Peticiones HTTP salientes hacia una URL que registras." }
          ]},
          { label: "Documentación", icono: "libro", simple: "El manual que dice qué se puede pedir y cómo.", hijos: [
            { label: "OpenAPI", simple: "Un formato estándar para escribir ese manual.", tecnico: "Especificación YAML o JSON de endpoints, parámetros y esquemas." },
            { label: "Versiones", simple: "Cambios sin romper a quien ya la usa.", tecnico: "`/v1/`, `/v2/` o cabeceras de versión." }
          ]}
        ]
      }
    },
    {
      tipo: "secuencia",
      titulo: "Un pedido, mensaje por mensaje",
      texto: { simple: "Así conversan los sistemas cuando tocas «Pedir». Dale a Reproducir.", tecnico: "Flujo de un `POST /pedidos` autenticado con token Bearer y persistido en una transacción." },
      datos: {
        actores: [
          { id: "app", label: "App del cliente", icono: "movil", color: "azul" },
          { id: "api", label: "API de pedidos", icono: "api", color: "verde" },
          { id: "auth", label: "Servicio de identidad", icono: "llave", color: "violeta" },
          { id: "bd", label: "Base de datos", icono: "bd", color: "ambar" }
        ],
        pasos: [
          { de: "app", a: "api", label: "POST /pedidos", simple: "La app envía el pedido: qué platos y a qué dirección.", tecnico: "Petición HTTP `POST` con cuerpo JSON y cabecera `Authorization: Bearer <token>`." },
          { de: "api", a: "auth", label: "¿Token válido?", simple: "La API comprueba que quien pide sea un cliente real.", tecnico: "Valida la firma del JWT con la clave pública del proveedor de identidad, o usa introspección OAuth 2.0." },
          { de: "auth", a: "api", label: "Sí: usuario 812", respuesta: true, simple: "Identidad confirmada.", tecnico: "Claims del token: `sub=812`, scopes `pedidos:crear`." },
          { de: "api", a: "bd", label: "Guardar pedido", simple: "La API guarda el pedido.", tecnico: "Transacción SQL: si algo falla se revierte y no queda un pedido a medias." },
          { de: "bd", a: "api", label: "Pedido #4521", respuesta: true, simple: "La base de datos confirma y asigna un número.", tecnico: "Devuelve el id generado por la secuencia." },
          { de: "api", a: "app", label: "201 Created", respuesta: true, simple: "La app recibe el número de pedido y el tiempo estimado.", tecnico: "Código `201`, cabecera `Location: /pedidos/4521` y el recurso en JSON." }
        ]
      }
    },
    {
      tipo: "flujo",
      titulo: "Lo que revisa la API antes de aceptar un pedido",
      texto: "Seis controles en orden. Si uno falla, la API corta ahí y responde con un error.",
      datos: {
        nodos: [
          { id: "llega", label: "Llega la petición", icono: "enviar", col: 0, fila: 0, color: "azul" },
          { id: "limite", label: "Límite de uso", icono: "reloj", col: 1, fila: 0, color: "violeta" },
          { id: "id", label: "Identidad", icono: "llave", col: 2, fila: 0, color: "violeta" },
          { id: "formato", label: "Formato de datos", icono: "lista", col: 3, fila: 0, color: "violeta" },
          { id: "reglas", label: "Reglas del negocio", icono: "engranaje", col: 3, fila: 1, color: "verde" },
          { id: "guarda", label: "Guardar", icono: "bd", col: 2, fila: 1, color: "ambar" },
          { id: "responde", label: "Responder", icono: "mensaje", col: 1, fila: 1, color: "azul" }
        ],
        enlaces: [
          { de: "llega", a: "limite", label: "1", simple: "Primero mira si este cliente no está pidiendo demasiado rápido.", tecnico: "Rate limiter por token o IP; si se excede, `429`." },
          { de: "limite", a: "id", label: "2", simple: "Luego confirma quién pide.", tecnico: "Sin token o con token vencido, `401 Unauthorized`." },
          { de: "id", a: "formato", label: "3", simple: "Revisa que el pedido venga bien escrito.", tecnico: "Validación contra el esquema JSON; si falta un campo, `400` o `422`." },
          { de: "formato", a: "reglas", label: "4", simple: "Comprueba reglas como que el restaurante esté abierto.", tecnico: "Lógica de dominio; un conflicto devuelve `409`." },
          { de: "reglas", a: "guarda", label: "5", simple: "Guarda el pedido.", tecnico: "Escritura transaccional en la base de datos." },
          { de: "guarda", a: "responde", label: "6", simple: "Contesta a la app con la confirmación.", tecnico: "`201 Created` con el recurso." }
        ]
      }
    },
    {
      tipo: "iso",
      titulo: "Las piezas, **en el espacio**",
      texto: "La API es la única puerta: la app nunca habla directo con la base de datos ni con el banco. Los puntos que viajan son peticiones.",
      datos: {
        // col = izquierda→derecha en pantalla, fila = fondo→frente. Las zonas envuelven solas a sus bloques.
        zonas: [
          { label: "Nube de la empresa", contiene: ["gw", "pedidos", "bd", "pagos"], color: "verde" },
          { label: "Proveedor de pagos", contiene: ["banco"], color: "rosa" }
        ],
        bloques: [
          { id: "cliente", label: "Cliente", forma: "persona", col: -0.2, fila: 0.5, w: 1, d: 1, h: 1.3, color: "azul", simple: "La persona con la app en el celular." },
          { id: "gw", label: "API", icono: "api", col: 1, fila: 0.5, h: 1, color: "verde", simple: "La puerta de entrada: recibe todas las peticiones.", tecnico: "API Gateway: enrutamiento, autenticación y límite de uso." },
          { id: "pedidos", label: "Servicio de pedidos", forma: "servidor", icono: "servidor", col: 2, fila: 0, h: 1.7, color: "verde", simple: "El programa que sabe crear y consultar pedidos.", tecnico: "Microservicio con su propia lógica y base de datos." },
          { id: "pagos", label: "Servicio de pagos", forma: "servidor", icono: "tarjeta", col: 2, fila: 1, h: 1.7, color: "violeta", simple: "El programa que cobra.", tecnico: "Nunca guarda el número de tarjeta: usa tokens del proveedor (PCI DSS)." },
          { id: "bd", label: "Base de datos", forma: "cilindro", icono: "bd", col: 3, fila: 0, h: 1.2, color: "ambar", simple: "Donde quedan guardados los pedidos.", tecnico: "PostgreSQL con réplicas de lectura." },
          { id: "banco", label: "Pasarela", icono: "banco", col: 3.5, fila: 1.5, h: .8, color: "rosa", simple: "La empresa externa que mueve el dinero.", tecnico: "Se integra por su propia API; responde por webhook." }
        ],
        enlaces: [
          { de: "cliente", a: "gw", label: "HTTPS" },
          { de: "gw", a: "pedidos" },
          { de: "gw", a: "pagos" },
          { de: "pedidos", a: "bd", label: "SQL", doble: true },
          { de: "pagos", a: "banco", label: "API externa" }
        ]
      }
    },
    {
      tipo: "capas",
      titulo: "Por dónde viaja cada petición",
      texto: "Cada mensaje baja por estas capas al salir del celular y sube por ellas al llegar al servidor. Toca una capa.",
      datos: {
        capas: [
          { label: "HTTP: el pedido en sí", icono: "api", color: "verde", simple: "El mensaje que entienden la app y la API.", tecnico: "Capa de aplicación: HTTP/1.1, HTTP/2 o HTTP/3, con método, ruta, cabeceras y cuerpo." },
          { label: "TLS: el sobre sellado", icono: "candado", color: "violeta", simple: "Cifra el mensaje para que nadie en el camino lo lea.", tecnico: "TLS 1.3; por eso la dirección empieza con `https`." },
          { label: "TCP: entrega en orden", icono: "lista", color: "azul", simple: "Parte el mensaje en trozos y garantiza que lleguen todos y en orden.", tecnico: "Transporte con acuse de recibo y reenvío; HTTP/3 usa QUIC sobre UDP." },
          { label: "IP: la dirección", icono: "ubicacion", color: "ambar", simple: "Lleva cada trozo a la dirección correcta en internet.", tecnico: "Enrutamiento por direcciones IPv4 o IPv6." },
          { label: "Red física", icono: "wifi", color: "gris", simple: "El wifi, los datos móviles o la fibra.", tecnico: "Capas de enlace y física: Wi-Fi 802.11, 4G/5G, Ethernet." }
        ]
      }
    },
    {
      tipo: "casos",
      titulo: "Quién usa la API y para qué",
      texto: "Cuatro actores distintos usan la misma API. Pasa el cursor por un actor para ver sus casos.",
      datos: {
        sistema: "App de domicilios",
        actores: [
          { id: "cliente", label: "Cliente", lado: "izq", color: "azul", simple: "Quien pide comida." },
          { id: "rest", label: "Restaurante", lado: "izq", color: "verde", simple: "Quien prepara el pedido." },
          { id: "rep", label: "Repartidor", lado: "der", color: "ambar", simple: "Quien lo lleva." },
          { id: "pasarela", label: "Pasarela de pagos", lado: "der", tipo: "sistema", icono: "tarjeta", color: "rosa", simple: "Un sistema externo, no una persona." }
        ],
        casos: [
          { id: "pedir", label: "Hacer un pedido", actores: ["cliente"], simple: "Elegir platos y dirección.", tecnico: "`POST /pedidos`" },
          { id: "pagar", label: "Pagar en línea", actores: ["cliente", "pasarela"], simple: "Cobrar con tarjeta.", tecnico: "Tokenización y cobro vía la API del proveedor." },
          { id: "seguir", label: "Ver el estado del pedido", actores: ["cliente"], tecnico: "`GET /pedidos/{id}` o notificaciones push." },
          { id: "confirmar", label: "Confirmar el pedido", actores: ["rest"], tecnico: "`PATCH /pedidos/{id}` con estado `aceptado`." },
          { id: "asignar", label: "Aceptar una entrega", actores: ["rep"], tecnico: "`POST /entregas/{id}/aceptar`" },
          { id: "entregar", label: "Marcar como entregado", actores: ["rep"], tecnico: "`PATCH /entregas/{id}` con estado `entregado`." }
        ],
        relaciones: [ { de: "pedir", a: "pagar", tipo: "incluye" } ]
      }
    },
    {
      tipo: "analogia",
      titulo: "Es como pedir en un restaurante",
      texto: "Cada pieza técnica tiene su equivalente en la sala.",
      datos: {
        escena: "un restaurante",
        pares: [
          { tec: "Tu app", vida: "El comensal", icono_tec: "movil", icono_vida: "usuario", texto: "Pide desde el menú; nunca entra a la cocina." },
          { tec: "La API", vida: "El mesero", icono_tec: "api", icono_vida: "restaurante", texto: "Lleva el pedido en un formato que la cocina entiende y trae el plato." },
          { tec: "La documentación", vida: "El menú", icono_tec: "libro", icono_vida: "lista", texto: "Dice qué se puede pedir y cómo." },
          { tec: "Servidores y base de datos", vida: "La cocina y la despensa", icono_tec: "servidor", icono_vida: "casa", texto: "Donde se hace el trabajo; el comensal no ve cómo." },
          { tec: "El código de estado", vida: "«Enseguida» o «se nos acabó»", icono_tec: "check", icono_vida: "mensaje", texto: "La respuesta corta que dice si tu pedido va o no." }
        ],
        falla: "Un mesero entiende si pides «lo de siempre»; una API solo acepta pedidos con el formato exacto del contrato y responde igual a todos, sin criterio propio."
      }
    },
    {
      tipo: "simulacion",
      titulo: "¿Y si llega **la hora pico**?",
      texto: "Quita o pon la caché y el límite de peticiones, provoca una situación y compara qué pasa.",
      datos: {
        modo: { label: "Caché y límite de peticiones", sin: "Sin protección", con: "Con caché y límite", inicial: "sin" },
        metrica: "tiempo de respuesta",
        inicio: { texto: "Un martes normal: unas 50 peticiones por segundo. Elige una situación.", semaforo: "verde", aviso: "Todo responde a tiempo", metrica: "120 ms" },
        grupos: [
          { label: "Quién pide", color: "azul", piezas: [
            { id: "apps", label: "Apps de clientes", icono: "personas", simple: "Las apps y webs que usan la API para mostrar el menú y crear pedidos." },
            { id: "bot", label: "Bot abusivo", icono: "alerta", color: "coral", estado: "oculta", simple: "Un programa que repite la misma petición miles de veces por segundo, por error o para tumbar el servicio." }
          ] },
          { label: "La API", color: "violeta", piezas: [
            { id: "limite", label: "Límite de peticiones", icono: "escudo", solo: "con", simple: "Cada cliente puede hacer un número máximo de peticiones por minuto; el exceso se rechaza con un aviso.", tecnico: "Rate limiting por token o IP: responde `429 Too Many Requests` con la cabecera `Retry-After`." },
            { id: "cache", label: "Caché", icono: "rayo", solo: "con", simple: "Guarda las respuestas más pedidas para no ir a buscarlas cada vez.", tecnico: "Caché en memoria (por ejemplo Redis) con un tiempo de vida (TTL) por respuesta." },
            { id: "api", label: "Servidor de la API", icono: "servidor", simple: "Recibe cada petición, aplica las reglas y prepara la respuesta." }
          ] },
          { label: "Detrás", color: "verde", piezas: [
            { id: "bd", label: "Base de datos", icono: "bd", simple: "Donde viven el menú, los clientes y los pedidos. Es la pieza más lenta de escalar." }
          ] }
        ],
        eventos: [
          { label: "Hora pico: 10 veces más pedidos", icono: "personas",
            sin: [
              { texto: "Llegan diez veces más pedidos de lo normal y todos van directo al servidor.", piezas: { apps: { estado: "activa", nota: "500/s" }, api: "saturada" }, semaforo: "ambar", aviso: "Respuestas lentas", metrica: "900 ms" },
              { texto: "Cada pedido le pregunta lo mismo a la base de datos: el menú del día. Se forma una fila.", piezas: { bd: { estado: "saturada", nota: "en fila" } }, semaforo: "ambar", aviso: "La base de datos no da abasto", metrica: "3 s" },
              { texto: { simple: "La base de datos deja de responder y la API devuelve errores. Los clientes ven «Algo salió mal».", tecnico: "Se agotan las conexiones a la base de datos; la API responde `500` y los clientes reintentan, lo que empeora la carga." }, piezas: { bd: { estado: "caida", nota: "sin respuesta" }, api: { estado: "caida", nota: "error 500" } }, semaforo: "rojo", aviso: "Servicio caído", metrica: "—" }
            ],
            con: [
              { texto: "Llegan diez veces más pedidos. La caché ya tiene guardado el menú del día.", piezas: { apps: { estado: "activa", nota: "500/s" }, cache: { estado: "activa", nota: "9 de 10" } }, semaforo: "verde", aviso: "Todo responde a tiempo", metrica: "40 ms" },
              { texto: "Solo lo que cambia datos (crear un pedido) llega a la base de datos. Trabaja más, pero sin fila.", piezas: { api: { estado: "ok", nota: "más trabajo" }, bd: { estado: "ok", nota: "50/s" } }, semaforo: "verde", aviso: "Más carga, sin problemas", metrica: "60 ms" }
            ] },
          { label: "Un bot abusivo", icono: "alerta",
            sin: [
              { texto: "Un programa empieza a repetir la misma petición 5.000 veces por segundo.", piezas: { bot: { estado: "nueva", nota: "5.000/s" } }, semaforo: "ambar", aviso: "Tráfico extraño", metrica: "400 ms" },
              { texto: "El servidor atiende al bot igual que a los clientes reales y se satura.", piezas: { api: "saturada", bd: "saturada" }, semaforo: "rojo", aviso: "Clientes reales sin servicio", metrica: "8 s" },
              { texto: "Los clientes reales esperan y abandonan. El bot tumbó el servicio sin romper nada.", piezas: { apps: { estado: "apagada", nota: "abandonan" }, api: { estado: "caida", nota: "sin respuesta" } }, semaforo: "rojo", aviso: "Servicio caído", metrica: "—" }
            ],
            con: [
              { texto: "Un programa empieza a repetir la misma petición 5.000 veces por segundo.", piezas: { bot: { estado: "nueva", nota: "5.000/s" } }, semaforo: "ambar", aviso: "Tráfico extraño", metrica: "130 ms" },
              { texto: { simple: "El límite de peticiones lo detecta: pasada su cuota, cada intento se rechaza en la puerta y no llega al servidor.", tecnico: "Superada la cuota del token, cada petición recibe `429` en el gateway; el servidor y la base de datos no notan el ataque." }, piezas: { limite: { estado: "activa", nota: "rechaza" }, bot: { estado: "apagada", nota: "bloqueado" } }, semaforo: "verde", aviso: "Bot contenido", metrica: "120 ms" }
            ] },
          { label: "La base de datos se reinicia", icono: "bd",
            sin: [
              { texto: "La base de datos se reinicia por mantenimiento durante un minuto.", piezas: { bd: { estado: "caida", nota: "reiniciando" } }, semaforo: "rojo", aviso: "Sin datos", metrica: "—" },
              { texto: "Toda petición falla: hasta consultar el menú da error.", piezas: { api: { estado: "caida", nota: "error 503" }, apps: { estado: "apagada", nota: "sin servicio" } }, semaforo: "rojo", aviso: "Servicio caído", metrica: "—" }
            ],
            con: [
              { texto: "La base de datos se reinicia por mantenimiento durante un minuto.", piezas: { bd: { estado: "caida", nota: "reiniciando" } }, semaforo: "ambar", aviso: "Funcionamiento parcial", metrica: "45 ms" },
              { texto: "Lo que está en la caché se sigue mostrando: los clientes ven el menú. Solo crear pedidos falla hasta que vuelve.", piezas: { cache: { estado: "activa", nota: "responde" }, api: { estado: "ok", nota: "solo lectura" } }, semaforo: "ambar", aviso: "Se puede ver, no pedir", metrica: "45 ms" }
            ] }
        ]
      }
    },
    {
      tipo: "linea",
      titulo: "Un segundo y medio, paso a paso",
      texto: "Todo lo anterior ocurre entre tocar «Pedir» y ver la confirmación.",
      datos: {
        empresa: "Caso ilustrativo",
        contexto: "Una app de domicilios en una red móvil normal.",
        hitos: [
          { tiempo: "0 ms", label: "Tocas «Pedir»", icono: "movil", texto: "La app arma la petición con tu pedido y tu token." },
          { tiempo: "≈80 ms", label: "La petición llega", icono: "globo", texto: { simple: "Viaja cifrada por internet hasta la API.", tecnico: "DNS ya en caché; negociación TLS reutilizada con HTTP/2." } },
          { tiempo: "≈150 ms", label: "Controles superados", icono: "escudo", texto: "Límite, identidad, formato y reglas." },
          { tiempo: "≈300 ms", label: "Pedido guardado", icono: "bd", texto: "Queda registrado con el número 4521." },
          { tiempo: "≈1,5 s", label: "Confirmación", icono: "check", texto: "La app muestra el número y el restaurante recibe el aviso." }
        ],
        nota: "Tiempos aproximados para mostrar el orden de los pasos; cambian con la red y el servicio."
      }
    },
    {
      tipo: "comparar",
      titulo: "REST y GraphQL, frente a frente",
      texto: "Los dos estilos que más vas a encontrar.",
      datos: {
        columnas: ["REST", "GraphQL"],
        filas: [
          { label: "Cómo pides", valores: ["Una dirección por cada cosa: `/pedidos`, `/restaurantes`", "Una sola dirección; describes los campos que quieres"] },
          { label: "Una pantalla con varios datos", valores: ["Suele requerir varias peticiones", "Una consulta trae todo"] },
          { label: "Caché", valores: ["Sencilla: el estándar HTTP la resuelve", "Requiere herramientas adicionales"] },
          { label: "Cuándo conviene", valores: ["APIs públicas y operaciones simples", "Apps con pantallas que combinan muchos datos"] }
        ],
        veredicto: "REST es el punto de partida habitual; GraphQL compensa cuando el cliente necesita combinar muchos datos en cada pantalla."
      }
    }
  ],
  fuentes: [
    { texto: "MDN: Generalidades del protocolo HTTP", url: "https://developer.mozilla.org/es/docs/Web/HTTP/Overview" },
    { texto: "RFC 6749: el estándar OAuth 2.0", url: "https://www.rfc-editor.org/rfc/rfc6749" }
  ]
};
