# Web de CognitIA

Sitio de CognitIA, un proyecto de AI+Equipo (SSCDI). Pensar antes de delegar.

## Cómo está armado

Todos los archivos están sueltos, sin carpetas, para que sea fácil subirlos desde el navegador.

| Archivo | Qué tiene |
| --- | --- |
| `index.html` | La estructura de todas las páginas |
| `contenido.js` | **Todos los textos, links y datos.** Es el único archivo que hace falta tocar para actualizar la web |
| `sitio.js` | Arma las páginas a partir del contenido. No hace falta tocarlo |
| `estilos.css` | Colores, tipografías y diseño |
| `.png` | Ilustraciones del equipo y colaboradores |
| `charla-1.jpg` a `charla-6.jpg` | Fotos de la charla "IA sin humo" |

## Cómo actualizar un texto

1. Entrá a `contenido.js` en GitHub y tocá el lápiz (Editar).
2. Buscá el texto que querés cambiar y cambialo entre las comillas.
3. Abajo, en "Commit changes", escribí qué cambiaste y confirmá.
4. En uno o dos minutos el cambio se ve en la web.

## Cómo sumar algo nuevo

Cada recurso, entrada de la bitácora o persona del equipo es una ficha entre llaves `{ }`. Copiá una ficha entera, pegala debajo, separada con una coma, y cambiá sus datos.

Ejemplo de recurso:

```js
{ tipo: "Lectura", titulo: "Título", descripcion: "Una línea sobre de qué trata.", fuente: "Medio", link: "https://..." },
```

Para sumar una imagen nueva, subila primero con "Add file" > "Upload files" y después escribí su nombre en la ficha (por ejemplo `nombre.png`). Usá nombres sin espacios ni tildes.

## Cuidado con

- Las comillas: si un texto lleva comillas adentro, van con barra invertida: `\"IA sin humo\"`.
- Las comas entre fichas: si falta una, la página deja de mostrar el contenido. Si pasa, revisá el último cambio.

## Tipografía

Cabinet Grotesk se descarga gratis de Fontshare. Se suben sueltos, como el resto, con estos nombres exactos:

- `CabinetGrotesk-Bold.woff2`
- `CabinetGrotesk-Extrabold.woff2`
- `CabinetGrotesk-Black.woff2`

Si no están, la web usa Archivo, que es parecida.

## Formulario del autodiagnóstico

Al final de `contenido.js` está `GOOGLE_FORM`. Mientras esté vacío, el formulario funciona en modo prueba y no envía nada.
