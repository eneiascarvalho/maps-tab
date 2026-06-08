# Chrome Web Store — Listing copy

This file contains every text field you have to paste into the
Chrome Web Store Developer Dashboard when publishing this extension.

---

## 1. Item name (max 75 chars)

**EN**
```
Maps Tab — Quick Maps button for Search
```

**ES**
```
Maps Tab — Botón de mapas en los resultados
```

> ⚠️ Branding: We deliberately avoid putting "Google" or "Google Maps"
> in the item name to comply with the Chrome Web Store branding rules.
> Compatibility with Google Search and Google Maps is explained in the
> description using the allowed pattern "for ... ™".

---

## 2. Summary / Short description (max 132 chars)

**EN**
```
Brings back the Maps tab in the search results bar. One click and your query opens in a map.
```

**ES**
```
Recupera la pestaña “Maps” en la barra de resultados. Un clic y tu búsqueda se abre en un mapa.
```

---

## 3. Detailed description

**EN**
```
Remember when the search results page had a Maps tab right next to Images, Videos, News and Shopping?
This extension brings that button back.

Whenever you run a search, a small "Maps" button is added to the filter bar at the top of the
results page. Click it and your exact query opens in a new tab in a map — perfect for finding
restaurants, shops, addresses or anything geographic without retyping anything.

✦ Features
• Restores a familiar one-click shortcut from the search results to a map.
• The injected button matches the look and feel of the native filter bar
  (it clones an existing tab so it always blends in even if the site's UI changes).
• Opens the map in a new tab — your original results stay where they are.
• Works on dozens of regional Google domains (.com, .es, .com.mx, .com.ar, .com.br,
  .co.uk, .de, .fr, .it, and many more).
• Localized into English and Spanish.

✦ Privacy first
• Does not collect, store, transmit or share any data.
• Does not make any network request of its own.
• Does not load remote code.
• Requests no Chrome permissions — only the minimum site access required
  to inject the button on search result pages.

✦ How it works
The extension reads the search query that is already in the address bar of the
results page (the standard "q" URL parameter) locally inside your browser, and
uses it to build a normal map URL of the form:
https://www.google.com/maps/search/?api=1&query=YOUR+QUERY

Nothing is sent anywhere — the URL is only opened when YOU click the button.

✦ Compatibility
Compatible with Google Chrome™ and Chromium-based browsers (Edge, Brave, Opera,
Arc, Vivaldi).

—
Google, Google Chrome, Google Search and Google Maps are trademarks of Google LLC.
This extension is not affiliated with, sponsored by, or endorsed by Google.
Use of these trademarks is subject to Google Permissions.
```

**ES**
```
¿Recuerdas cuando la página de resultados tenía una pestaña “Maps” justo al lado de
Imágenes, Vídeos, Noticias o Shopping? Esta extensión vuelve a poner ese botón en su sitio.

Cada vez que haces una búsqueda, se añade un pequeño botón “Maps” en la barra de filtros
superior. Al pulsarlo, tu misma búsqueda se abre en una pestaña nueva en un mapa — ideal
para encontrar restaurantes, tiendas, direcciones o cualquier cosa geográfica sin tener
que reescribir nada.

✦ Características
• Recupera un atajo familiar de un clic desde los resultados hasta el mapa.
• El botón inyectado imita el aspecto nativo de la barra de filtros (clona una pestaña
  existente, así se ve bien aunque la web cambie su diseño).
• Abre el mapa en una pestaña nueva — tus resultados originales se quedan donde están.
• Funciona en decenas de dominios regionales de Google (.com, .es, .com.mx, .com.ar,
  .com.br, .co.uk, .de, .fr, .it y muchos más).
• Disponible en inglés y español.

✦ Privacidad primero
• No recopila, almacena, transmite ni comparte ningún dato.
• No hace ninguna petición de red por su cuenta.
• No carga código remoto.
• No pide permisos de Chrome — solo el acceso mínimo a los sitios necesarios para
  inyectar el botón en las páginas de resultados.

✦ Cómo funciona
La extensión lee la consulta que ya está en la URL de la página de resultados (el
parámetro estándar “q”) de forma local en tu navegador, y la usa para construir un
enlace normal al mapa con la forma:
https://www.google.com/maps/search/?api=1&query=TU+CONSULTA

Nada se envía a ningún sitio — la URL solo se abre cuando TÚ haces clic en el botón.

✦ Compatibilidad
Compatible con Google Chrome™ y navegadores basados en Chromium (Edge, Brave, Opera,
Arc, Vivaldi).

—
Google, Google Chrome, Google Search y Google Maps son marcas de Google LLC. Esta
extensión no está afiliada ni patrocinada ni respaldada por Google. El uso de estas
marcas está sujeto a Google Permissions.
```

---

## 4. Category

`Productivity` (alt: `Search Tools`)

## 5. Language

Primary: `English`
Additional: `Spanish (Spain)` or `Spanish (Latin America)`

---

## 6. Privacy practices

### "Single purpose" justification

```
The single purpose of this extension is to add a "Maps" shortcut button to the search
results filter bar so the user can open their current search query in a map with one click.
```

### Permission justifications

Only `host_permissions` via `content_scripts.matches` are used. There are NO
sensitive permissions to justify (no `storage`, `tabs`, `scripting`, `cookies`,
`webRequest`, `activeTab`, etc.). When the dashboard asks about each one, leave
them blank or answer:

```
Not requested.
```

### Host permission justification (only field you actually need to fill)

```
The extension needs to read and modify the search results page in order to insert a
"Maps" button into the existing filter bar (next to All, Images, Videos, News, etc.).
The list of matched hosts is limited to Google Search result pages on the regional
Google domains that the extension supports. No data is collected or transmitted.
```

### "Are you using remote code?"

```
No.
```

### Data usage certification (the checkbox section)

Tick **all** of the following as **NOT collected**:

- Personally identifiable information — NO
- Health information — NO
- Financial and payment information — NO
- Authentication information — NO
- Personal communications — NO
- Location — NO
- Web history — NO
- User activity — NO
- Website content — NO

And tick ALL three certification checkboxes:

- ✅ I do not sell or transfer user data to third parties, outside of the approved use cases.
- ✅ I do not use or transfer user data for purposes that are unrelated to my item's single purpose.
- ✅ I do not use or transfer user data to determine creditworthiness or for lending purposes.

### Privacy policy URL

Host the file `PRIVACY.md` (or a copy as `privacy.html`) at a public URL — for example a
GitHub Pages site or a Gist — and paste that URL in the privacy policy field.
A GitHub repository link to `PRIVACY.md` is accepted by the reviewers.

---

## 7. Distribution

- **Visibility**: Public
- **Regions**: All
- **Pricing**: Free
- **Mature content**: No

---

## 8. Test instructions for the reviewer

```
1. Install the extension from the uploaded ZIP.
2. Open https://www.google.com and search for any term, e.g. "pizza near me".
3. On the results page, observe a new "Maps" tab in the filter bar at the top
   (next to All, Images, Videos, News, ...).
4. Click the "Maps" tab. A new tab opens at
   https://www.google.com/maps/search/?api=1&query=pizza+near+me
   showing a map for that query.

The extension does not require any login, payment or configuration.
```
