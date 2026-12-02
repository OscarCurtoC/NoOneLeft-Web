# Web de No One Left

Web estática (HTML + CSS + JS, sin build). Se abre con doble clic en `index.html`, aunque para verla igual que online conviene un servidor local:

```powershell
python -m http.server 8765 --directory "E:\VJ OCC\NoOneLeft-Web"
```

y abrir http://127.0.0.1:8765/

## Qué hay

| Archivo | Para qué |
|---|---|
| `index.html` | Toda la página (textos en inglés) |
| `main.js` | Traducción ES (`I18N.es`), menú, animaciones, tráiler |
| `style.css` | Estilo |
| `assets/img/` | Imágenes en WebP (`og.jpg` = imagen al compartir en redes) |
| `assets/fonts/` | No One Left Rough (solo latín, WOFF) + su licencia OFL |
| `.nojekyll` | Le dice a GitHub Pages que no procese nada |

## Cambios típicos

- **Poner el tráiler**: en `index.html`, `data-youtube=""` → `data-youtube="ID_DEL_VIDEO"` (el ID es lo que va tras `v=` en la URL de YouTube). El vídeo solo carga al pulsar play (youtube-nocookie).
- **Cambiar un texto**: el inglés en `index.html`; el castellano con la misma clave en `main.js`.
- **Cambiar una imagen**: sustituir el `.webp` con el mismo nombre (ancho recomendado 1200 px para features, 1920 px para el hero).
- **Fecha de lanzamiento**: clave `press.releaseVal` (HTML y `main.js`).
- **Al tener el dominio** (nooneleftgame.com): cambiar `og:image` por la URL completa (`https://nooneleftgame.com/assets/img/og.jpg`) para que la vista previa en redes funcione.

## Publicar en GitHub Pages (GitHub Desktop)

### 1. Crear el repositorio
1. GitHub Desktop ▸ **File ▸ Add local repository…**
2. **Local path**: `E:\VJ OCC\NoOneLeft-Web` ▸ **Add repository**.
3. Saldrá «This directory does not appear to be a Git repository». Pulsa el enlace **create a repository**.
4. En la ventana **Create a new repository**:
   - **Name**: `nooneleft` (será parte de la URL)
   - **Description**: `No One Left — official website`
   - **Local path**: `E:\VJ OCC` (sin tocar)
   - **Initialize this repository with a README**: ❌ desmarcado (ya hay uno)
   - **Git ignore**: None · **License**: None
   - **Create repository**.
5. En la pestaña **Changes** verás todos los archivos. Abajo a la izquierda, **Summary**: `First version of the website` ▸ **Commit to main**.

### 2. Subirlo a GitHub
1. Botón superior **Publish repository**.
2. **Name**: `nooneleft` · **Description**: igual que antes.
3. **Keep this code private**: ❌ **desmarcado** (GitHub Pages gratis solo funciona con repos públicos).
4. **Organization**: None ▸ **Publish repository**.

### 3. Activar GitHub Pages
1. GitHub Desktop ▸ **Repository ▸ View on GitHub** (se abre el navegador).
2. Pestaña **Settings** (arriba a la derecha del repo) ▸ menú izquierdo **Pages**.
3. **Build and deployment ▸ Source**: `Deploy from a branch`.
4. **Branch**: `main` · carpeta `/ (root)` ▸ **Save**.
5. Espera 1–2 minutos y recarga: arriba saldrá **«Your site is live at https://TU_USUARIO.github.io/nooneleft/»**.
6. Activa **Enforce HTTPS** si aparece la casilla.

Esa URL es la que va en Steamworks (enlaces externos / sitio web).

### 4. Actualizar la web
Editas archivos ▸ GitHub Desktop ▸ **Commit to main** ▸ **Push origin**. Pages se actualiza solo en ~1 minuto.

### 5. Más adelante: dominio propio
Con nooneleftgame.com comprado: **Settings ▸ Pages ▸ Custom domain** ▸ `nooneleftgame.com` ▸ Save, y en el panel del registrador los registros DNS que indica GitHub (4 registros `A` a 185.199.108–111.153 y un `CNAME` de `www` a `TU_USUARIO.github.io`). Después, marcar **Enforce HTTPS**.

## Licencias de lo usado
- Fuente No One Left Rough: SIL OFL 1.1 (basada en Bebas Neue), licencia en `assets/fonts/OFL.txt`.
- Imágenes: arte propio del juego (capturas del proyecto, cápsulas de Steam e iconos del HUD).
- Icono de Steam del botón: trazado SVG simple dentro del HTML (uso para enlazar a la tienda).
- Sin fuentes de Google, sin analítica, sin cookies.
