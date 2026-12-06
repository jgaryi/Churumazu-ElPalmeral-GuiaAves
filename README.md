# Aves del Bosque de Churumazu y El Palmeral

Guía acústica del proyecto en Perú. El sitio está listo para GitHub Pages. En la entrega inicial hay **161 especies, 39 familias, 278 fragmentos confirmados y nueve puntos de escucha**. La búsqueda acepta nombres comunes y científicos. Cada ficha reúne la evidencia local y las referencias disponibles.

**Ver la guía antes de publicarla.** Descomprime todo el ZIP y abre `index.html` con tu navegador. En la franja superior, selecciona juntos los cuatro archivos de `datos/`: `especies.csv`, `registros.csv`, `fichas.json` y `puntos.json`. En Windows mantén Ctrl al seleccionarlos y en macOS usa ⌘. Se leen en tu computadora. En GitHub Pages la guía carga directamente. 

## Aplicar la actualización del 5 de diciembre de 2026

Descomprime el ZIP de actualización dentro de la carpeta del sitio anterior, junto a `index.html`. Acepta reemplazar los archivos del mismo nombre y conserva las carpetas existentes. Si trabajas con GitHub Desktop, registra el cambio con **Commit to main** y publícalo con **Push origin**. La configuración previa de GitHub Pages sigue sirviendo. En GitHub web respeta también las subcarpetas `datos/` e `identidad/`.

### Cambiar las horas, las fechas y las categorías

El equipo del proyecto confirmó **990 horas grabadas** y un único período de campaña, **24 de set. – 27 de oct. de 2026**. Para editar estos datos, abre **`datos/inventario.js`**. Escribe el total en `horasGrabadas` como número y conserva en `periodosGrabacion` la fecha inicial y final de cada período en formato `AAAA-MM-DD`. Cambia `actualizacion` cada vez que publiques una revisión. Los campos correspondientes de la portada se calculan a partir de esos valores.

El contador **Especies vulnerables** usa solo la categoría mundial **VU** de la Lista Roja de la UICN y considera las especies confirmadas que están publicadas. La actualización cotejó 158 de las 161 especies con evaluaciones mundiales, a partir de los datos de la UICN publicados en GBIF el 28 de julio de 2026. Ninguna de las 158 cotejadas figura como VU. Quedaron sin asignación *Colibri cyanotus*, *Troglodytes musculus* y *Ocreatus underwoodii*, por falta de evaluación inequívoca para el mismo concepto taxonómico del inventario. Cada entrada de `conservacion` incluye su categoría y un enlace a la evaluación y, cuando corresponde, el nombre empleado en ella. Para un ave nueva, añade su categoría solo después de verificar una evaluación mundial aplicable. La guía recalcula el conteo y su cobertura al publicar u ocultar especies.

Los textos de los bosques se basan en las páginas oficiales de [Churumazú](https://bosquedechurumazu.com/conservacion) y [El Palmeral](https://www.elpalmeral.pe/sobre-el-palmeral). La sección institucional usa información de [Ecosonus](https://www.ecosonus.org/). El equipo del proyecto proporcionó el logotipo de Ecosonus y el crédito de apoyo a MINCETUR. El logotipo del ministerio se extrajo de la portada de su [Plan Operativo Institucional 2024, Modificado, Versión 1](https://transparencia.mincetur.gob.pe/documentos/newweb/Portals/0/transparencia/Anexo_RM_111_2024_MINCETUR.pdf). Fuente de las evaluaciones mundiales: [Lista Roja de la UICN en GBIF](https://doi.org/10.15468/0qnb58).

## 1. Publicar por primera vez en GitHub

El paquete contiene cientos de archivos pequeños entre imágenes y audios. GitHub Desktop permite subir el conjunto en una sola operación.

1. Descarga y descomprime el ZIP en tu computadora. Abre la carpeta que contiene `index.html`, `README.md` y los directorios `datos`, `fotos`, `audio` y `vendor`.
2. Entra en tu cuenta de GitHub y pulsa **+ → New repository**. El nombre propuesto es **churumazu-palmeral-aves**. Elige **Public**, activa **Add a README file** para crear la rama inicial y pulsa **Create repository**. Este es un repositorio nuevo para la guía de ambos bosques.
3. Instala GitHub Desktop, inicia sesión con esa misma cuenta y abre el repositorio recién creado en GitHub. En el botón verde **Code**, elige **Open with GitHub Desktop**, selecciona una carpeta local y pulsa **Clone**. También puedes usar **File → Clone repository** en GitHub Desktop.
4. Abre la carpeta clonada (**Repository → Show in Explorer** en Windows o **Show in Finder** en macOS). Copia dentro **todo el contenido descomprimido**, aceptando reemplazar el README inicial. Comprueba que `index.html` esté junto a `README.md` en la raíz del repositorio. Conserva las carpetas y los nombres de archivo tal como están.
5. Vuelve a GitHub Desktop. En **Changes**, deja seleccionados los archivos, escribe **Publicar inventario acústico** en **Summary**, pulsa **Commit to main** y después **Push origin**.
6. En GitHub, abre **Settings → Pages** del nuevo repositorio. En **Build and deployment → Source** elige **Deploy from a branch**. Selecciona **main**, carpeta **/(root)**, y pulsa **Save**.
7. Abre la pestaña **Actions** y espera a que termine **pages build and deployment**. Vuelve a **Settings → Pages → Visit site**. Para la cuenta y el nombre propuestos, la dirección será <https://jgaryi.github.io/churumazu-palmeral-aves/>.
8. Comprueba que aparezcan 161 especies en la entrega inicial. Busca **Trogon personatus**, abre su ficha y comprueba sus tres campos de evidencia (fragmento, fecha local y punto). En el mapa, selecciona **P02** y pulsa **Ver especies**. Después usa **Limpiar filtros** para recuperar el inventario completo.

Si eliges otro usuario o nombre de repositorio, antes del primer envío reemplaza `https://jgaryi.github.io/churumazu-palmeral-aves/` en las dos etiquetas `og:url` y `og:image` de `index.html`. Conserva `portada.jpg` al final de `og:image`. El sitio utiliza rutas relativas para los demás archivos.

**Alternativa desde el navegador.** En el repositorio elige **Add file → Upload files**. Sube primero los archivos de la raíz y las carpetas pequeñas, preservando su estructura. GitHub admite hasta 100 archivos por carga. Para `fotos` y `audio`, puedes crear cada carpeta con **Add file → Create new file** y el nombre `fotos/LEEME.txt` o `audio/LEEME.txt`, con una línea de descripción. Entra luego en esa carpeta y sube sus archivos en tandas de hasta 100. Pulsa **Commit changes** en cada tanda y sigue desde el paso 6.

[GitHub Desktop](https://desktop.github.com/) · [Subir archivos en GitHub](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository) · [Configurar GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 2. Agregar, retirar o corregir especies

Para un cambio pequeño puedes editar directamente en GitHub. Abre el archivo desde la pestaña **Code**, pulsa el ícono del lápiz **Edit this file**, haz el cambio y selecciona **Commit changes** en la rama **main**. Pages actualizará el sitio después del despliegue. Para editar varios archivos a la vez, usa la carpeta clonada y haz un solo **Commit** y **Push origin**. Si editaste antes en la web, pulsa **Fetch origin** y, si aparece, **Pull origin** antes de editar tu copia local.

| Lo que quieres hacer | Archivo y cambio |
| --- | --- |
| Retirar temporalmente una especie | En `datos/especies.csv`, cambia su campo `publicar` de `si` a `no`. Desaparecerá de la guía y de los conteos por punto. |
| Volver a mostrarla | Cambia `no` a `si`. Se recuperan sus registros y su ficha. |
| Retirar una confirmación | Elimina únicamente la fila de ese `clip` en `datos/registros.csv`. Si era su último fragmento confirmado, la especie deja de mostrarse. |
| Agregar una confirmación a una especie existente | Añade una fila a `datos/registros.csv` con un identificador nuevo, el nombre científico exacto, la fecha y hora local y el punto. |
| Agregar una especie nueva | Añade su fila a `datos/especies.csv` con `publicar=si` y al menos un fragmento confirmado a `datos/registros.csv`. Se publica aunque todavía no tenga foto, sonido, traducciones o rasgos. |
| Corregir un nombre común o una familia | Edita las columnas correspondientes en `datos/especies.csv`. La búsqueda, la ficha y los filtros se actualizan al cargar la página. |
| Corregir un nombre científico | Sustituye el binomio en los dos CSV. Si sigue siendo la misma especie, cambia también la clave de su entrada en `datos/fichas.json`. Si cambió la identificación, verifica los recursos antes de reasignarlos. |
| Eliminar una especie de los archivos actuales | Borra su fila en `especies.csv`, sus filas en `registros.csv`, su entrada opcional en `fichas.json` y los recursos y créditos asociados. GitHub conserva el historial de commits. |

### Columnas y ejemplo práctico

**especies.csv** contiene una fila por nombre científico. Las columnas son `cientifico,publicar,nombre_es,nombre_en,familia`. Los nombres comunes y la familia pueden quedar vacíos. El sitio usa el nombre científico en ausencia de un nombre común. Se aceptan `si` y `no` en la columna de publicación. Por ejemplo, para ocultar el Trogón Enmascarado, localiza su fila y déjala así:

```csv
Trogon personatus,no,Trogón Enmascarado,Masked Trogon,Trogonidae
```

**registros.csv** contiene una fila por fragmento confirmado. Las columnas son `clip,cientifico,fecha,punto,audio_local`. Ejemplo real de la entrega:

```csv
CPB002,Catharus ustulatus,2026-10-01 17:30:18,P08,
```

Para añadir una detección usa un identificador único, el nombre exacto de `especies.csv`, la fecha local en formato `AAAA-MM-DD HH:MM:SS` y un punto existente de `P01` a `P09`. La coma final deja vacío el audio opcional. Conserva la primera fila de encabezados en cada CSV y el formato **UTF-8 separado por comas**. Si un nombre incluye una coma, enciérralo entre comillas dobles. Al usar Excel, verifica que haya exportado comas y que las fechas mantengan el formato indicado. Para cambios puntuales, el lápiz de GitHub conserva el formato original.

Al guardar, **especies, familias, fragmentos y conteos por punto se recalculan**. La cifra de puntos corresponde a los puntos definidos en `datos/puntos.json`.

## 3. Fotos, sonidos y fichas

- **Añadir tu propio audio confirmado.** Crea la subcarpeta `audio/local/`, sube allí el archivo y escribe una ruta como `audio/local/CPB002.mp3` en la columna `audio_local` del fragmento correspondiente. La ficha mostrará el reproductor en su fila de evidencia. Si queda vacía, mostrará únicamente los datos del registro. Los clips WAV mencionados en el CSV de revisión no formaban parte del material recibido.
- **Añadir una foto o un sonido de referencia.** Consulta una entrada existente de `datos/fichas.json`. La clave es el nombre científico. En `foto` o `audio`, completa `archivo`, `autor`, `licencia`, `url_licencia` y `fuente`; en `audio` también puedes incluir `origen`. Guarda el archivo en `fotos/` o `audio/`, respectivamente. Respeta los derechos de cada recurso y mantén sus créditos en `datos/FUENTES.txt`. Para enlazar una grabación individual de xeno-canto, añade a la ficha `xc` con su URL. Sigue el flujo siguiente si quieres mostrar también la calificación, el autor y la licencia.
- **Elegir el audio que se escucha en una ficha.** La selección editorial está en `datos/audios-calidad.js`, con una entrada por nombre científico. Busca grabaciones de la especie ordenadas por calidad en xeno-canto. Escoge A cuando esté disponible y pasa a B, C, D o E únicamente si falta una grabación reproducible de la categoría anterior. Si hay empate, prefiere la grabación local o regional en la que la especie se distinga mejor. Comprueba autor, licencia y especie en la página de la grabación.
- **Cambiar una grabación de referencia.** Dentro de su entrada en `datos/audios-calidad.js`, actualiza `id`, `calidad`, `autor`, `origen`, `licencia`, `url_licencia` y `archivoRemoto` (la URL del archivo de audio). Conserva `anterior`, que identifica la referencia de la ficha original. Para una especie nueva con un enlace `xc` en `fichas.json`, copia ese identificador en `anterior`. Las entradas se pueden agregar o quitar por separado. Una grabación distinta elegida posteriormente en `fichas.json` conserva prioridad. Si hay campos `audio` y `xc`, la guía usa primero `audio`. Los archivos locales de la misma grabación se aprovechan para escucharla sin conexión. Las referencias transmitidas por xeno-canto necesitan internet.

- **Completar la información de una especie nueva.** Su entrada en `fichas.json` puede incluir `de`, `zh`, `ebird` y los recursos anteriores. Sin una traducción, se muestra el nombre disponible. La información sobre hábitat y dieta procede de AVONET cuando hay correspondencia verificada. El campo `nota` permite documentar una salvedad taxonómica.
- **Cambiar la foto de portada.** La página usa inicialmente *Trogon personatus*. Si retiras esta especie, la portada del sitio escogerá otra especie publicada con fotografía. Para cambiar también la vista previa que se comparte en redes, sustituye `portada.jpg` (1200 × 630), revisa la fotografía inicial y sus créditos en `index.html`, las etiquetas `og:image` y `og:image:alt` y el crédito en `datos/FUENTES.txt`. Para elegir una especie inicial distinta, edita también la selección en la función `portada()` de `guia.js`.

## 4. Cómo se seleccionaron los datos y se preparó el mapa

Se contaron 525 filas en `review_results.csv`. De ellas, 278 tenían `decision=confirmed` y 247 tenían `decision=uncertain`. Se incorporaron únicamente las confirmadas, usando `target_species`; `reported_species` estaba vacío en todas las filas. Se mantuvieron los binomios del archivo original. Los 278 fragmentos confirmados corresponden a la campaña de 2026. Por indicación del equipo, se corrigió el año de 12 registros en el CSV publicado. El número de fragmentos tampoco mide la abundancia de cada especie. La ficha de *Ocreatus underwoodii* conserva la identificación original e indica el cambio de tratamiento taxonómico.

Los nueve puntos se designan **P01 a P09**, en el orden de las coordenadas facilitadas. Especies y registros se enlazan al mapa por coordenada UTM. Se conserva el valor original en `datos/puntos.json`. Para proyectar los puntos se asumió **WGS 84 / UTM zona 18 sur (EPSG:32718)**. La letra L corresponde a la banda de latitud. Los puntos próximos se agrupan al alejar el mapa. El relieve, los límites de su imagen y las fuentes cartográficas se documentan en `vendor/CARTOGRAFIA.txt`. El botón **Ver límite · Bosque de Churumazú** acerca el mapa al perímetro de la ACP registrada como ACP123. El control de capas permite ocultar o mostrar ese contorno. La geometría y su fuente están en `datos/limites.js`. [Capa oficial SERNANP de áreas de conservación privada](https://www.idep.gob.pe/geoportal/rest/services/INSTITUCIONALES/SERNANP/FeatureServer/4)

**Agregar el límite de El Palmeral cuando esté disponible.** Consigue el perímetro del proyecto en GeoJSON WGS 84. Si lo recibes como KML o KMZ, puedes abrirlo en QGIS y exportar la capa de polígonos como GeoJSON con el sistema de referencia EPSG:4326. En `datos/limites.js`, añade su objeto `Feature` a la lista `features`, separado por una coma del objeto anterior. Conserva la geometría `Polygon` o `MultiPolygon` original con sus anillos cerrados y coordenadas en orden longitud, latitud. En `properties`, escribe `"nombre": "El Palmeral"`, indica quién proporcionó el polígono en `fuente` y añade `url` si tiene una fuente pública. La guía mostrará el borde y un botón para acercar el mapa. Los puntos de escucha se editan por separado en `datos/puntos.json`.

## 5. Revisar el sitio y resolver problemas

- **Vista local opcional.** Si tienes Python 3, abre una terminal en la carpeta de `index.html` y ejecuta `python -m http.server 8000` (en macOS suele ser `python3`; en Windows también puedes usar `py`). Abre <http://localhost:8000/>. Para cerrar el servidor, pulsa Ctrl+C. Mediante el servidor local se cargan los archivos automáticamente. Al abrir el HTML con doble clic, selecciónalos en la franja superior.
- **Aparece un 404.** Comprueba que el despliegue haya terminado, que Pages use `main / (root)` y que `index.html` esté en la raíz, con minúsculas. Abre la URL que muestra **Visit site**.
- **El catálogo quedó vacío o hay un error de datos.** Revisa encabezados, separadores, fechas y comillas de los CSV. Cada fragmento necesita un ID único, un punto válido y un nombre científico idéntico en ambos archivos. Si una especie no aparece, comprueba `publicar=si`, que tenga algún registro y que los filtros estén limpios.
- **Veo una versión anterior.** Comprueba el último despliegue en **Actions** y recarga la página. La web revalida los archivos de datos al abrirse. Las redes sociales pueden guardar en caché la imagen de portada.
- **Quiero recuperar una edición.** En GitHub, abre el archivo y consulta **History**. Abre la versión anterior, copia el contenido correcto y guárdalo como un nuevo cambio.

## Referencia de diseño

Se consultó la versión de Villa Tusán publicada en la revisión [7829a6e del 2 de diciembre de 2026](https://github.com/jgaryi/villa-tusan-aves/commit/7829a6e1289124bf7c5cb768c4ec6143f8c3166e). El sitio incorpora la vista previa para compartir (Open Graph), los controles en cuatro idiomas, las imágenes y los sonidos con créditos y licencia, y la separación de los recursos de referencia y los datos del proyecto. Los detalles de autoría y licencia de los materiales incorporados se encuentran en [datos/FUENTES.txt](datos/FUENTES.txt).
