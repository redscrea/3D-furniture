# Montaje 3D

Guía de montaje de muebles en 3D, paso a paso, en **español, neerlandés, francés e inglés**, con un chat de **ayuda con IA**.

La portada es un **buscador de muebles**: se busca por nombre (KALLAX, LACK, ANKARUDDEN…), por tipo de mueble en cualquier idioma (estantería, armario, étagère, desk…) o por medida (77x147), y se abre su guía en 3D.

Muebles disponibles:
- **KALLAX 182 × 182 cm + INLÄGG + 2 patas OLOV** (estantería con escritorio)
- **KALLAX** en 6 tamaños: 2 × 2, 1 × 4, 2 × 4, 3 × 4, 4 × 4 y 5 × 5 cubos (salen de un único generador)
- **LACK** mesa auxiliar 55 × 55 cm
- **LACK** mueble de TV 90 × 36 × 45 cm
- **LAGKAPTEN + ADILS** escritorio 120 × 60 cm
- **BILLY** librería 80 × 28 × 202 cm
- **ANKARUDDEN** armario de puertas correderas con 2 cajones, 98 × 60 × 190 cm
- **RAST** cómoda de 3 cajones 60 × 35 × 59 cm
- **NEIDEN** cama 90 × 200 cm
- **PINNTORP** silla

Son 15 en total, que es el máximo por ahora (`MAX_MODELS` en `models/index.js`; `npm test` avisa si se supera).

La portada está dividida en 4 secciones (`SECTIONS` en `models/index.js`) y los tamaños de KALLAX van juntos en una sola ficha (`FAMILIES`).

> Proyecto independiente, sin relación con IKEA. Antes de publicarlo en abierto, consulta la sección «Antes de lanzar».

---

## Qué hay en el repositorio

```
montaje-3d/
├── index.html        Portada: catálogo con buscador
├── montaje.html      Guía 3D de un mueble (montaje.html?m=<id>)
├── legal.html        Aviso legal, privacidad, cookies y condiciones de uso (ES / NL / FR / EN)
├── base.css          Estilos comunes (tema oscuro, el único, fuentes, cabecera)
├── catalog.css       Estilos del catálogo
├── styles.css        Estilos de la guía
├── legal.css         Estilos de la página legal
├── models/
│   ├── index.js      Lista de muebles del catálogo (nombre, medidas, palabras de búsqueda…)
│   ├── kallax.js     Generador de KALLAX de cualquier tamaño
│   ├── kallax-escritorio.js  KALLAX 5 × 5 + INLÄGG + OLOV
│   ├── lack.js       Mesa LACK
│   ├── ankarudden.js Armario ANKARUDDEN (se monta tumbado y se pone de pie)
│   ├── billy.js, rast.js, lack-tv.js, lagkapten.js, neiden.js, pinntorp.js  Un archivo por mueble
│   └── comun.js      Iconos, nombres de herrajes y pie de página que comparten varios muebles
├── img/miniaturas/   Imagen de cada mueble para el catálogo (<id>.webp)
├── js/
│   ├── app.js        Motor de la guía: escena 3D, animaciones, pasos y chat (igual para todos los muebles)
│   ├── catalog.js    Catálogo y buscador
│   ├── search.js     Búsqueda (sin acentos, medidas, erratas, varios idiomas)
│   ├── i18n.js       Textos comunes en ES / NL / FR / EN
│   ├── legal.js      Idioma y secciones de la página legal
│   └── lang.js       Idioma elegido (compartido por las dos páginas)
├── vendor/three/     Three.js 0.160.0 (licencia MIT), servido desde la propia web
├── fonts/            Fuentes Barlow Condensed e IBM Plex Sans (licencia SIL OFL)
├── api/
│   └── ask.js        Servidor del chat con IA (guarda la clave de Anthropic)
├── test/
│   ├── api.test.js   Prueba del servidor (sin gastar créditos)
│   └── catalogo.test.js  Prueba de todos los muebles y del buscador
├── .env.example      Variables que necesita el servidor
├── .gitignore        Evita subir claves a GitHub
├── .vercelignore     Archivos que no se publican en la web
├── vercel.json       Cabeceras de seguridad (CSP y otras)
└── package.json
```

La web no necesita instalar nada ni carga nada de servidores externos: Three.js y las fuentes están en el propio repositorio.

---

## 1. Subirlo a GitHub (sin usar la terminal)

1. Entra en <https://github.com> → botón **New** (nuevo repositorio).
2. Nombre: `montaje-3d`. Puedes dejarlo **privado**. Pulsa **Create repository**.
3. En la página del repositorio vacío, pulsa **uploading an existing file**.
4. Descomprime el zip y **arrastra el contenido de la carpeta** (no la carpeta en sí) a la página.
   - Los archivos que empiezan por punto (`.gitignore`, `.env.example`) pueden estar ocultos en tu ordenador. En Windows: Explorador → Vista → Mostrar → Elementos ocultos. En Mac: `Cmd + Shift + .`
5. Abajo, pulsa **Commit changes**.

Con terminal sería:

```bash
cd montaje-3d
git init && git add . && git commit -m "Primera versión"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/montaje-3d.git
git push -u origin main
```

## 2. Publicar la web en Vercel

1. Entra en <https://vercel.com> con tu cuenta de GitHub.
2. **Add New → Project** → elige `montaje-3d` → **Import**.
3. *Framework Preset*: **Other**. No cambies nada más → **Deploy**.
4. En un minuto tendrás una dirección del tipo `montaje-3d.vercel.app`. La web ya funciona; el botón de IA todavía no aparece.

## 3. Activar el chat con IA

1. Crea una cuenta en <https://console.anthropic.com>, añade un método de pago y crea una **API key**.
2. **Pon un límite de gasto mensual** en la consola de Anthropic. Es tu red de seguridad.
3. En Vercel: tu proyecto → **Settings → Environment Variables** y añade:

| Variable | Valor | ¿Obligatoria? |
|---|---|---|
| `ANTHROPIC_API_KEY` | tu clave | Sí |
| `ANTHROPIC_MODEL` | `claude-haiku-5-5` (rápido y barato) | No |
| `AI_LIMIT_PER_HOUR` | preguntas por persona y hora (por defecto 20) | No |
| `AI_GLOBAL_LIMIT_PER_HOUR` | preguntas en total por hora, sumando a todos (por defecto 200) | No |
| `ALLOWED_ORIGIN` | tu dirección, p. ej. `https://montaje-3d.vercel.app` | Recomendada |

4. **Deployments → ⋯ → Redeploy**. Ahora aparece «¿Algo no está claro? → Pregunta a la IA».

⚠️ **La clave nunca va en el código ni se sube a GitHub.** Solo en las variables de Vercel. Si alguna vez la pegas por error en un archivo o en un chat, bórrala en la consola de Anthropic y crea otra.

## 4. Probar en tu ordenador (opcional)

Solo la web, sin IA:

```bash
npx serve .
```

Web + IA (necesita [Vercel CLI](https://vercel.com/docs/cli) y un archivo `.env.local` copiado de `.env.example`):

```bash
npx vercel dev
```

Pruebas (no necesitan instalar nada):

```bash
npm test                 # todo
npm run test:catalogo    # que cada mueble tenga sus pasos, textos y piezas, y que el buscador encuentre lo que debe
npm run test:api         # servidor del chat, sin gastar créditos
```

---

## Cómo añadir un mueble

1. **Crea el modelo** en `models/<nombre>.js`. Lo más fácil es copiar `models/lack.js` (mueble sencillo) o, para otro tamaño de KALLAX, no hace falta archivo nuevo (ver paso 2). El archivo exporta `build(ctx, params)` y devuelve:
   - `steps`: la lista de pasos. Cada uno con `sec` (sección), `cam` (cámara `[x, y, z, mirarX, mirarY, mirarZ]` en cm), `hw` (lo que necesitas: `[icono, clave, cantidad]`) y, si es la vista previa o la de piezas, `mode: 'final'` o `'explode'`.
   - `texts`: por idioma (`es`, `en`, `fr`, `nl`), `title`, `chips`, `footer`, `sec`, `pn` (nombres de piezas), `hw` (nombres de herrajes) y `steps` (`[título, texto, consejo, aviso]` de cada paso).
   - `ai`: `about` (qué se está montando, en inglés) y `notes` (reglas de seguridad para la IA).
   - `bounds`: medidas aproximadas `{ w, h, d }`.

   Las piezas se crean con `ctx.box`, `ctx.cyl`, `ctx.group` y se añaden con `ctx.addPart({ key, obj, step, sub, enter })`. Para algo que se monta aparte y luego se gira (un tablero boca abajo), usa `ctx.assembly(...)`; si hay que girarlo más de una vez, añade posturas intermedias con `via`. En `js/app.js` está explicado cada parámetro.
2. **Añádelo al catálogo** en `models/index.js`: `id`, `file`, `cats`, `name`, `sub` en los 4 idiomas, `size`, `steps`, `articles` y palabras de búsqueda en `kw`. Un KALLAX de otro tamaño es una sola línea: `kallax(columnas, filas, ancho, alto)`.
   Si es un **tipo de mueble nuevo** (como pasó con los armarios, `wardrobe`): añádelo a `CATS` en `models/index.js`, a `cats` y `catOne` de cada idioma y a `CAT_KEYWORDS` en `js/i18n.js`, su dibujo genérico en `ICON_PLACEHOLDER` de `js/catalog.js`, y a una sección de la portada en `SECTIONS`.
   Si es **otro tamaño de un mueble que ya está**, ponle `family` y `variant`: a partir de 3 tamaños, la portada los junta en una ficha.
3. **Haz la miniatura**: abre `montaje.html?m=<id>&miniatura=1`, pulsa «Descargar miniatura» y guarda la imagen como `img/miniaturas/<id>.webp`. Si no hay miniatura, el catálogo muestra un dibujo genérico.
4. **Comprueba** con `npm run test:catalogo`: avisa si faltan textos en algún idioma, si el número de pasos no coincide, etc.

---

## Cómo funciona el chat con IA

- La web envía la pregunta, el historial y una descripción de todos los pasos a `/api/ask`.
- `api/ask.js` añade sus propias reglas (solo ayudar con el montaje), llama a Anthropic con tu clave y devuelve la respuesta poco a poco.
- Las fotos se reducen en el móvil antes de enviarse y **no se guardan**.
- Ver la sección «Seguridad» más abajo.
- La misma web también funciona como artifact dentro de claude.ai; ahí usa la IA de Claude directamente y no necesita el servidor.

## Seguridad

**En la web**
- Política de seguridad de contenido (CSP) estricta en `vercel.json`: solo se ejecutan scripts, estilos y fuentes de la propia web; no se puede incrustar en otras páginas (protege contra *clickjacking*).
- Sin dependencias externas en el navegador: nadie más recibe la IP de los visitantes ni puede cambiar el código que se ejecuta.
- Todo lo que viene del chat se escapa antes de mostrarse (no se puede inyectar HTML).
- Otras cabeceras: `nosniff`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`, `COOP`/`CORP`. HTTPS lo fuerza Vercel.

**En el servidor del chat (`api/ask.js`)**
- La clave solo existe en las variables de entorno de Vercel; nunca llega al navegador ni a los registros.
- Solo acepta peticiones de la propia web (`Origin` y `Sec-Fetch-Site`) y en formato JSON.
- Límites: 20 preguntas por IP y hora, 200 en total por hora, ~10 preguntas de historial, tamaño máximo por mensaje e imagen, respuesta máxima de 700 tokens y 60 s de espera.
- Las imágenes se comprueban por su contenido (solo JPEG, PNG, WebP o GIF).
- Reglas fijas que el visitante no puede cambiar: solo ayuda con el montaje.
- Las preguntas y fotos no se guardan; los registros solo anotan códigos de error.

**Límites conocidos**
- Los contadores están en memoria: cada instancia del servidor lleva su cuenta. Un atacante con muchas IPs podría superarlos. La protección definitiva es el **límite de gasto mensual en Anthropic** (obligatorio antes de poner la clave). Si un día hay tráfico real, añade una regla de *rate limiting* en el Firewall de Vercel para `/api/ask` o mueve los contadores a una base de datos (por ejemplo Upstash Redis desde el Marketplace de Vercel).
- Las direcciones de vista previa de Vercel tienen activada la protección por inicio de sesión; la barra de herramientas de Vercel en esas vistas puede no funcionar por la CSP.

---

## Antes de lanzar

- [ ] **Revisar los pasos del KALLAX con el manual oficial (AA-2730792).** Ahora son una reconstrucción simplificada; los de INLÄGG y OLOV salen de sus manuales.
- [ ] **Tamaños nuevos de KALLAX**: se ha supuesto la misma estructura que en el 5 × 5 (baldas largas horizontales + separadores cortos) y, en los de 1 columna, que las baldas se fijan primero a un lateral. Comparar con el manual de cada tamaño. Tampoco está comprobado cuántas fijaciones a la pared trae cada uno (por eso no se muestra la cantidad).
- [ ] **LACK**: medidas aproximadas (tablero de 5 cm, patas de 5 × 5 cm) y orden reconstruido (en algunas cajas los tornillos de doble rosca ya vienen en las patas). Comparar con su manual.
- [ ] **ANKARUDDEN** (manual AA-2615997): la guía agrupa los 58 pasos del manual en 21 pasos de montaje (23 contando «Revisa las piezas» y «¡Listo!») y dice en cada paso cuáles son. Medidas de las piezas aproximadas (tableros de 1,6 cm, zócalo de 5 cm, cajones de unos 20 cm de alto). Supuestos: dónde van exactamente los 2 travesaños y los 2 zócalos, la posición de las 6 patas de plástico (en la guía van después del lateral derecho; en el manual, paso 23, antes) y que la trasera son dos mitades unidas en el centro. Los topes de las puertas (paso 45) solo se mencionan, no se dibujan.
- [ ] **BILLY, RAST, LACK TV, LAGKAPTEN + ADILS, NEIDEN y PINNTORP**: los pasos resumen los manuales oficiales (AA-1823127-9, AA-2551057-4, AA-837205-7, AA-844478-7, AA-2044866-4 y AA-2423708-2) y cada paso dice cuáles cubre. Las medidas exteriores son las de ikea.com (diciembre de 2026); grosores, alturas de baldas y secciones de las maderas son aproximados. En LACK TV los 4 soportes se ven a la vez (en el manual, de dos en dos). En NEIDEN se dibuja un somier que no viene incluido.
- [ ] Revisión de las traducciones NL y FR por hablantes nativos.
- [ ] Probarlo montando el mueble de verdad, con el móvil.
- [ ] Hablar con IKEA. Los manuales y los nombres de producto son suyos.
- [x] Aviso legal, política de privacidad (RGPD), política de cookies y condiciones de uso en `legal.html` (ES/NL/FR/EN), enlazados desde el pie del catálogo, de la guía y desde el chat. Falta poner el email de contacto en lugar de `{{EMAIL}}` y que un hablante nativo revise NL y FR.
- [ ] Si añades estadísticas (también Vercel Analytics), publicidad o cualquier servicio externo: antes hay que poner un banner de cookies con «Aceptar» y «Rechazar» al mismo nivel y actualizar `legal.html`.
- [ ] Si la web pasa a ser un negocio (anuncios, pagos, empresa): añadir dirección postal, número de empresa (BCE) y, si toca, IVA en el aviso legal. Vercel Hobby es solo para uso no comercial.
- [ ] Si añades muebles de otras marcas o productos, añade sus nombres a la frase de marcas de `legal.html` (cuatro idiomas).
- [ ] Elegir una licencia para el código (o dejarlo como «todos los derechos reservados»).

## Próximos pasos técnicos

1. ~~Separar el mueble del código~~ (hecho: `models/`).
2. ~~Generador de KALLAX para varios tamaños~~ (hecho: 2 × 2, 1 × 4, 2 × 4, 3 × 4, 4 × 4, 5 × 5). Faltan 1 × 3 (42 × 112) y 2 × 3 (77 × 112): una línea cada uno en `models/index.js`.
3. ~~Catálogo con buscador~~ (hecho: `index.html`).
4. Buscar por número de artículo IKEA (el de la etiqueta de la caja). Cambia según el color, así que hay que guardar varios por mueble.
5. Flujo PDF del manual → propuesta de modelo con IA → revisión humana.
