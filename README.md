# Basshalla – visor satélite, perímetros MITECO y descarga offline

## Novedades de esta versión

- **Vista 3D** (botón «Vista 3D»): mapa inclinable con relieve real sobre la ortofoto PNOA (MapLibre GL + teselas de elevación Terrarium). Control de exageración del relieve, sombreado, botón Norte y perímetro del embalse dibujado sobre el terreno.
- **Curvas de nivel** (botón «Curvas»): se activan y desactivan tanto en el mapa 2D como en la vista 3D (servicio MDT del IGN).
- La descarga offline puede incluir el relieve 3D (zoom 13-15) y las curvas (zoom 13-17). Casilla «Incluir relieve 3D y curvas».

- Almacenamiento persistente solicitado al navegador, para que Android no borre las teselas descargadas.
- La pantalla se mantiene encendida durante la descarga (Wake Lock).
- Botón para cancelar la descarga (el botón de descarga pasa a «Cancelar n/N»). Lo ya guardado se conserva.
- Reintento automático de teselas fallidas (hasta 2 rondas extra). Si quedan errores, al repetir la descarga solo se piden las que faltan.
- shpjs y los iconos PNG (192 y 512, también maskable) incluidos en el precaché del service worker.
- Iconos PNG y apple-touch-icon para que Android ofrezca «Instalar app».

- Visor satélite PNOA con navegación libre, zoom hasta 19 y pantalla completa.
- Importación en el navegador del Shapefile oficial de embalses del MITECO (ZIP).
- Conversión local del Shapefile a GeoJSON mediante shpjs, conservando geometrías con varias partes (MultiPolygon).
- Visualización de los polígonos oficiales y asignación manual del polígono correcto al embalse seleccionado.
- Perímetros guardados localmente para cada embalse.
- Dibujo de una zona libre sobre el mapa para descargarla sin conexión.
- Descarga offline del perímetro del embalse o de una zona libre, desde zoom 13 hasta el máximo elegido (16, 17, 18 o 19).
- La descarga cubre teselas que intersectan el polígono, no solo el rectángulo de la pantalla.
- Límite de seguridad de 9.000 teselas por operación para evitar llenar el almacenamiento del navegador.

## Añadir embalses de toda España

1. Abre la aplicación con conexión a Internet desde HTTPS o localhost.
2. Pulsa **Importar MITECO**, descarga el archivo oficial desde el enlace del panel (`egis_embalse_geoetrs89.zip`) y selecciónalo. Solo se hace una vez: el inventario queda guardado en el móvil (IndexedDB) y funciona sin conexión.
3. **Buscar** (cabecera): escribe parte del nombre; al elegir un resultado el mapa vuela al embalse y aparece su ficha con **Añadir embalse**.
4. **Ver todos**: muestra sobre el mapa todos los embalses del inventario (puntos con zoom lejano, contornos al acercar). Toca uno para abrir su ficha. Los ya añadidos se ven en turquesa.
5. Al añadir un embalse se guarda con su perímetro oficial del MITECO, listo para **Offline embalse**, la vista 3D, etc.
6. **Asignar al seleccionado** (en la ficha) sustituye el perímetro de un embalse ya existente por el contorno oficial tocado.

**Importante:** el ZIP oficial no se incluye dentro de este paquete; se descarga desde la fuente del Ministerio al pulsar el enlace. Los polígonos se importan y procesan en el propio navegador y se simplifican ligeramente (≈1 m) para que ocupen menos. El nombre se toma del primer campo de texto reconocible del Shapefile. Se conservan las distintas partes de los polígonos multiparte.

## Puntos con ficha de pesca

0. **Pulsación larga:** deja el dedo apoyado ~medio segundo sobre cualquier zona del mapa (en el modo «Ver» o «Marcar») y se crea la chincheta con un pequeño vibrado. Si mueves el dedo, se interpreta como desplazar el mapa y no se crea.
1. O bien pulsa **Marcar** y toca el mapa: se crea un punto y se abre su ficha al instante (fecha y hora de ese momento por defecto).
2. Campos: nombre, fecha, hora, estructura, profundidad (m), señuelo y color. Estructura, señuelo y color sugieren valores habituales y los que ya has usado antes.
3. Todo se guarda automáticamente al escribir (localStorage). Toca un punto en cualquier momento para ver o editar su ficha.
4. **Borrar** elimina el punto (pide confirmación).
5. **Mis puntos** abre la lista (del más reciente al más antiguo). Filtra por texto libre, señuelo, color, estructura o rango de fechas; los filtros también ocultan los pines del mapa que no coinciden (el botón queda resaltado mientras hay un filtro activo). Tocar un punto de la lista te lleva a él.
6. **Exportar CSV** descarga los puntos que se ven en la lista (separador `;`, decimales con coma y codificación UTF-8, listo para abrir en Excel o Google Sheets en español).

## Comparar el nivel del agua (PNOA 2011 y actual)

Por defecto el deslizador mezcla la ortofoto actual (100 %) con la histórica PNOA 2011 (0 %). Bajo el deslizador se ve qué imagen hay en cada extremo; el botón ⇄ las intercambia y los dos selectores permiten elegir cualquier otro año (2004-2019 u OLISTAT 1997-98). Los vuelos históricos no cubren todo el territorio cada año: si al mover el deslizador no cambia nada, ese año no tiene imagen en la zona; prueba otro. Las capas elegidas también se incluyen en la descarga offline.

## Descargar un embalse completo

1. Selecciona el embalse.
2. Comprueba que tiene un perímetro asignado.
3. Elige el zoom máximo offline (16–19).
4. Pulsa **Offline embalse** y confirma.

## Descargar cualquier zona que elijas

1. Desplázate y amplía el mapa hasta la zona que te interese.
2. Pulsa **Zona offline**.
3. Haz clic siguiendo el contorno de la zona; se admiten tantos vértices como necesites.
4. Pulsa **Descargar zona**.
5. Elige el zoom máximo y confirma.

## Zoom y aspecto tipo Google Earth

- La navegación, el desplazamiento, la rueda del ratón, el zoom táctil y la pantalla completa funcionan como en un visor satélite.
- El PNOA Máxima Actualidad del IGN publica teselas hasta nivel 19. La resolución efectiva depende de la cobertura y de la ortofoto disponible.
- Esta versión es un visor 2D satélite. No incorpora todavía inclinación, edificios 3D ni terreno tridimensional como Google Earth.

## Limitaciones y atribución

- El Inventario de Embalses MITECO está a escala 1:25.000 y su ficha indica actualización 31/12/2021; no debe interpretarse como una línea de agua en tiempo real.
- Los polígonos pueden incluir la delimitación cartográfica del embalse, no necesariamente la lámina de agua observada en la fecha de la ortofoto.
- PNOA/IGN necesita conexión para visualizar o descargar teselas nuevas.
- El almacenamiento offline depende de la cuota del navegador y del dispositivo. La estimación de tamaño es orientativa.
- Si el servicio de mapas no permite CORS o limita peticiones, algunas teselas pueden fallar.
- Los perímetros, puntos y preferencias se guardan en localStorage; no se sincronizan entre dispositivos.
- Para uso sin conexión, abre primero la PWA con conexión y descarga las zonas necesarias.
- Atribución de perímetros: **Fuente: © Ministerio para la Transición Ecológica y el Reto Demográfico (MITECO)**.
- Atribución de ortofotografía: **PNOA © IGN**.

## Dependencias externas

- Leaflet 1.9.4 para el mapa.
- shpjs 6.2.0 para importar Shapefiles en el navegador.


## Mejoras añadidas en v8

- **Tiempo y viento:** consulta horaria por coordenadas del embalse mediante Open-Meteo. Permite elegir día y hora, muestra temperatura, nubosidad, lluvia, viento y rachas, y dibuja una flecha hacia donde se desplaza el aire. La previsión llega hasta 16 días y pierde fiabilidad cuanto más lejos está la fecha. Requiere conexión.
- **Isóbatas:** nuevo panel para importar un GeoJSON batimétrico georreferenciado, mostrarlo/ocultarlo y eliminarlo. Las profundidades de las entidades pueden mostrarse al tocar las líneas si el archivo usa propiedades `depth`, `profundidad`, `elevation` o `cota`.
- **Documentos batimétricos:** el panel enlaza informes públicos de la Confederación Hidrográfica del Ebro para Escarra, Respomuso, el Ibón de Ip y Bachimaña Alto.

### Límites de datos y resolución

- La ortofoto PNOA actual ya utiliza el servicio de máxima actualidad del IGN y llega al nivel de tesela 19. No se puede recuperar detalle real adicional ampliando más allá de la resolución nativa; un zoom digital no equivale a más resolución.
- Las curvas del botón «Curvas» son curvas topográficas del terreno del IGN, no profundidades del vaso inundado.
- No se ha encontrado un servicio público nacional homogéneo de isóbatas para todos los embalses. Las batimetrías publicadas son puntuales y, en muchos casos, informes PDF, no capas vectoriales listas para superponer. Para verlas como capa interactiva hay que importar un GeoJSON batimétrico del embalse correspondiente.
- La previsión meteorológica se obtiene de Open-Meteo y no sustituye una predicción local de alta resolución ni una observación en tiempo real. La flecha representa el movimiento del viento (opuesto a la dirección meteorológica «desde dónde viene»).


## Actualización PNOA v10

- Se amplía el selector de ortofotografía histórica desde PNOA 2004 hasta PNOA 2024.
- Se incorporan las capas anuales PNOA 2020, 2021, 2022, 2023 y 2024 mediante el WMS oficial del IGN.
- La aplicación consulta las imágenes en línea; no descarga ni almacena mosaicos nacionales dentro del ZIP.
- La cobertura anual depende de los vuelos y publicaciones disponibles para cada territorio. La capa 2024 no cubre por sí sola toda España.
- Se incrementa la versión de caché del service worker para forzar la actualización de la aplicación instalada.

Servicio WMS: https://www.ign.es/wms/pnoa-historico?Request=GetCapabilities&Service=WMS
