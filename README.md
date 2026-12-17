# AulaCerca

Plantilla estática para conectar estudiantes con docentes que ofrecen clases a precios accesibles. Está hecha con HTML, CSS y JavaScript puro: no requiere instalación, compilación, dependencias ni configuración.

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub.
2. Sube **todos los archivos y carpetas** de este proyecto. `index.html` debe quedar en la raíz del repositorio.
3. En el repositorio entra a **Settings → Pages**.
4. En **Build and deployment**, selecciona **Deploy from a branch**.
5. Selecciona la rama `main` y la carpeta `/ (root)`, guarda y espera el enlace publicado.

## Personalizar

- Edita el arreglo `teachers` en `script.js` para añadir, quitar o modificar docentes.
- Cambia el correo `contacto@aulacerca.com` en `index.html` y `script.js` por tu correo real.
- Cambia nombre, textos, colores y estilos en `index.html` y `styles.css`.

## Importante: alcance de esta versión

Esta es una **demo frontend estática**. Los perfiles están cargados como datos de ejemplo dentro de `script.js`. El buscador y los filtros funcionan en el navegador. El botón de contacto prepara un correo mediante `mailto:`; no envía mensajes por sí solo.

GitHub Pages no proporciona una base de datos ni un servidor para guardar registros. Para recibir perfiles reales, autenticar usuarios, guardar solicitudes, mensajería o pagos, necesitarás conectar posteriormente un servicio externo (por ejemplo, Supabase o Firebase) o una API. No publiques datos personales reales sin consentimiento y medidas adecuadas de privacidad.
