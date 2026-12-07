# CV - Jorge Francisco Miguel

Curriculum vitae en React + Vite, publicado con GitHub Pages en:

**https://jorge-fm-cv.github.io/cv/**

## Requisitos

- Node.js 20 o superior
- npm

## Desarrollo local

```bash
npm install
npm run dev
```

Abre la URL que muestra la terminal (por defecto `http://localhost:5173/cv/`).

## Compilar y probar el build

```bash
npm run build     # genera la carpeta dist/
npm run preview   # sirve dist/ tal como se verá en GitHub Pages
```

> `npm run preview` es importante: respeta la ruta base `/cv/` y permite detectar
> problemas de rutas antes de publicar.

## Despliegue

El despliegue es automático con GitHub Actions
(`.github/workflows/deploy.yml`): cada push a `main` compila el proyecto y publica
`dist/` en GitHub Pages.

Configuración necesaria una sola vez en GitHub:

1. **Settings → Pages → Build and deployment**
2. En **Source** elige **GitHub Actions**.

El primer workflow puede fallar si Pages todavía no está activado; actívalo y
vuelve a lanzarlo desde la pestaña **Actions → Deploy CV to GitHub Pages → Run
workflow**.

## Estructura

```
index.html                  Punto de entrada de Vite
vite.config.js              Configuración (incluye base: '/cv/')
public/                     Archivos estáticos que se copian tal cual (PDF)
src/
  main.jsx                  Monta React en #root
  App.jsx                   Composición de la página
  styles.css                Estilos del CV (los mismos de antes)
  assets/profile.png        Foto de perfil
  data/cv.js                Datos editables: contacto, habilidades, formación...
  components/
    DownloadButton.jsx      Botón "Descargar PDF"
    Topbar.jsx              Email, teléfono y ubicación
    ProfileIntro.jsx        Foto + presentación
    Sidebar.jsx             Habilidades, formación, habilidades blandas, idiomas
    Experience.jsx          Experiencia laboral
legacy/                     Versión anterior en HTML/CSS/JS (solo referencia)
```

## Cómo actualizar el contenido

Casi todo el texto está en `src/data/cv.js` (contacto, presentación, habilidades,
formación e idiomas). La experiencia laboral está en
`src/components/Experience.jsx`, en el arreglo `jobs`.

Para actualizar el PDF, reemplaza `public/cv-jorge-francisco-miguel.pdf`
manteniendo el nombre, o cambia `pdfUrl` en `src/data/cv.js`.

## Ruta base

`vite.config.js` define `base: '/cv/'` porque el sitio se sirve en
`https://jorge-fm-cv.github.io/cv/`. Si el repositorio cambia de nombre, actualiza
ese valor.

## Volver a la versión anterior

La versión HTML original sigue intacta en la rama `main` (antes de fusionar esta
rama) y en `legacy/`. Si algo falla, puedes revertir el merge con `git revert`.
