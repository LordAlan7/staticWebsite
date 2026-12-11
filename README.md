# HOWL — Sitio y plantilla para negocios locales

Este repositorio contiene dos cosas que comparten el mismo motor:

1. **El sitio de HOWL** (la raíz): https://lordalan7.github.io/staticWebsite/
2. **La plantilla para clientes** (`plantilla/`): el sitio de una sola página que se entrega en el paquete Básico, con presets por giro.

```
staticWebsite/
├── index.html, servicios.html, nosotros.html, contacto.html, 404.html   ← sitio HOWL
├── config.js                ← contenido del sitio HOWL
├── assets/                  ← imágenes y video de HOWL
├── plantilla/               ← lo que se copia para cada cliente
│   ├── index.html           ← sitio de una sola página
│   ├── config.js            ← configuración genérica de ejemplo
│   ├── css/styles.css       ← estilos (también los usa el sitio HOWL)
│   ├── js/main.js           ← motor: construye todo desde config.js
│   ├── js/icons.js          ← íconos Lucide (se usan por nombre en config)
│   ├── js/whatsapp.js       ← botón flotante de WhatsApp
│   ├── js/maps.js           ← mapa de Google (sin clave de API)
│   ├── presets/             ← dental.js, clinica.js, inmobiliaria.js
│   └── assets/              ← favicon e imágenes del cliente
├── scripts/nuevo-cliente.ps1 ← crea la carpeta de un cliente nuevo
└── _docs/                   ← documentos internos (GitHub Pages no los publica)
```

## Ver los demos

| Demo | Enlace |
| --- | --- |
| Genérico | https://lordalan7.github.io/staticWebsite/plantilla/ |
| Consultorio dental | https://lordalan7.github.io/staticWebsite/plantilla/?demo=dental |
| Clínica | https://lordalan7.github.io/staticWebsite/plantilla/?demo=clinica |
| Inmobiliaria | https://lordalan7.github.io/staticWebsite/plantilla/?demo=inmobiliaria |

Los demos muestran el aviso "Sitio de demostración", piden a Google no indexarlos y su WhatsApp llega a HOWL.

## Probar en tu computadora

El sitio carga sus scripts por separado, así que conviene abrirlo con un servidor local y no con doble clic:

```powershell
cd staticWebsite
python -m http.server 8000
# Abre http://localhost:8000 (sitio HOWL) o http://localhost:8000/plantilla/?demo=dental
```

## Crear el sitio de un cliente

```powershell
cd staticWebsite
.\scripts\nuevo-cliente.ps1 -Carpeta dental-lopez -Giro dental `
    -Titulo "Dental López — Dentista en Durango" `
    -Descripcion "Limpiezas, resinas y ortodoncia en Durango. Agenda por WhatsApp."
```

Esto crea la carpeta `clientes\dental-lopez\` junto al repositorio (fuera de él), con:
- la plantilla sin los presets,
- el preset del giro como `config.js`, con `demo: false`,
- el título y la descripción ya puestos en `index.html`.

Giros disponibles: `generico`, `dental`, `clinica`, `inmobiliaria`.

Después:
1. Edita `config.js`. **Cambia el WhatsApp y el teléfono**: traen el número de HOWL.
2. Pon el logo y las fotos en `assets/` y escribe sus rutas en `config.js`.
3. Pruébalo con `python -m http.server 8000`.
4. Súbelo a un repositorio propio del cliente y publícalo en GitHub Pages o Netlify.

Si la consola de PowerShell no deja ejecutar el script, ejecuta una vez:
`Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`

## Cómo funciona `config.js`

Todo el contenido sale de `config.js`. Las páginas HTML solo tienen tres contenedores vacíos (menú, contenido y pie) y los metadatos para compartir el enlace.

### Qué secciones lleva cada página

```js
pages: {
  index: ["hero", "services", "whyUs", "about", "contact", "cta"],
}
```

- El orden de la lista es el orden en la página.
- **Quitar una sección de la lista la oculta.**
- Una sección con lista vacía (por ejemplo, `testimonials.items: []`) tampoco se muestra.
- Se pueden poner textos propios para una página en particular: `{ type: "cta", title: "Otro título" }`.

| Tipo | Qué muestra | Contenido en |
| --- | --- | --- |
| `hero` | Portada con título, beneficios, botones e imagen o video | `hero` |
| `stats` | Frase y cifras (solo cifras reales) | `stats` |
| `services` | Tarjetas de servicios | `services` |
| `servicesDetail` | Servicios con detalle desplegable | `services.items` |
| `whyUs` | Por qué elegirnos | `whyUs` |
| `testimonials` | Reseñas (solo reales) | `testimonials` |
| `gallery` | Galería con vista ampliada | `gallery` |
| `about` | Historia, misión, visión y valores | `about` |
| `team` | Equipo (solo personas reales) | `team` |
| `contact` | Formulario, datos de contacto y mapa | `contactSection` y `contact` |
| `cta` | Llamada a la acción final | `cta` |
| `pageHero` | Encabezado de una página interna | se escribe en `pages` |
| `pricing` | Tarjetas de paquetes con precio, lista y botón | `pricing.plans` |
| `compare` | Tabla comparativa (`true` = ✓, `false` = —, o texto) | `compare` |
| `useCases` | Ejemplos por giro en pestañas | `useCases.tabs` |
| `chatDemo` | Conversación de WhatsApp animada, en pestañas | `chatDemo.conversations` |
| `steps` | Pasos o línea de tiempo | `steps.items` |
| `faq` | Preguntas frecuentes (también se publican para Google) | `faq.items` |

### Botones

```js
{ text: "Ver servicios", href: "#servicios" }               // enlace normal
{ text: "Agendar cita", whatsapp: "Hola, quiero una cita" }  // abre WhatsApp con ese mensaje
{ text: "...", href: "...", style: "outline" }               // estilos: primary, outline, whatsapp, dark
```

### Formato de textos

- `[texto]` → resaltado con el degradado del tema
- `*texto*` → cursiva y negrita
- `\n` → salto de línea

### Íconos

Se usan los íconos de [Lucide](https://lucide.dev/icons) por nombre, en `services`, `whyUs`, `hero.features` y en las pestañas (`useCases.tabs`, `chatDemo.conversations`):

```js
{ icon: "map-pin", title: "Local en Durango", description: "..." }
features: [{ icon: "bot", text: "Asistente de WhatsApp 24/7" }]
{ icon: "house", label: "Inmobiliaria", ... }   // pestaña
```

Disponibles: los que están en `plantilla/js/icons.js`. Para agregar uno, búscalo en lucide.dev, copia lo que va **dentro** de su `<svg>` y agrégalo a ese archivo con su nombre. Si un nombre no existe, se muestra el texto tal cual.

### Otras opciones

- `demo`: texto del aviso de demostración, o `false` para un cliente real.
- `contact.formspreeId`: si tiene valor, el formulario envía un correo con Formspree. Si está vacío, abre WhatsApp con el mensaje.
- `contactSection.fields`: campos propios del formulario (texto, teléfono, lista de opciones, área de texto). Con `sendVia: "whatsapp"` siempre se envía por WhatsApp, una línea por respuesta. Ver el formulario de diagnóstico en `config.js` de HOWL.
- En las tarjetas de `services` cada elemento puede llevar su propio `button`.
- En `gallery`, cada imagen puede llevar `caption` (pie de foto).
- `seo.schemaType`: tipo de negocio para Google (`Dentist`, `MedicalClinic`, `RealEstateAgent`, `Restaurant`, `LocalBusiness`…).
- `cookies`: `null` para no mostrar el aviso. Solo hace falta si el sitio usa cookies, por ejemplo Google Analytics.
- `theme`: colores del sitio. Básicos: `primaryColor`, `primaryLight`, `primaryDark`, `accentColor`, `gradientStart`/`gradientEnd` (botones y resaltados), `surfaceColor`, `textPrimary`, `textSecondary`. Opcionales: `heroStart`/`heroEnd` (fondo del hero y de las secciones oscuras), `surfaceAlt`, `borderColor`, `textLight`, `darkColor` (pie de página), `onDarkBg`/`onDarkText` (botón principal sobre fondo oscuro).
- `business.logo`: si está vacío, se muestra el nombre como texto.

## Publicar cambios del sitio HOWL

```powershell
git add -A
git commit -m "Describe el cambio"
git push
```

GitHub Pages actualiza el sitio en uno o dos minutos.
