# BASSHALLA v5.3 · Perfiles batimétricos

## Novedades v5.3 (correcciones)
- Perfil: la distancia al tramo se calcula en metros (antes usaba grados y distorsionaba el corredor de 150 m).
- Perfil: se elimina la línea que unía los puntos, que sugería profundidades intermedias. Ahora solo puntos, con ejes y escala.
- Perfil: se marcan los extremos y el tramo en el mapa, y los clics ya no activan a la vez otras herramientas.
- CSV: las celdas vacías ya no cuentan como 0 y los sondeos duplicados se omiten al reimportar.
- Service worker: la app se actualiza con red primero (antes la caché podía dejar versiones antiguas).

## Novedades v5.2
- Herramienta de perfil batimétrico: activa «Elegir extremos en el mapa» y marca dos extremos.
- El perfil utiliza exclusivamente sondeos CSV guardados localmente que estén a un máximo de 150 m del tramo.
- Se muestran puntos individuales observados; no se trazan profundidades intermedias ni se extrapola el fondo.
- Informa del número de sondeos utilizados y del rango de profundidades observado.
- Conserva la importación CSV, la visualización de puntos, las fuentes hidrológicas y todas las funciones anteriores.

## Formato CSV
Cabeceras obligatorias: `lat,lon,depth_m`.
- Coordenadas geográficas decimales WGS84.
- Profundidad positiva en metros.
- Se acepta coma o punto y coma como separador de columnas.
- Los datos quedan guardados en el navegador del dispositivo.

## Fuentes y limitaciones
- El inventario MITECO y los servicios WMS de embalses describen la geometría de masas de agua, no una batimetría de sus fondos.
- El IGN publica información hidrográfica de referencia, pero no equivale a un modelo batimétrico interior de cada embalse.
- Las batimetrías de embalses suelen proceder de levantamientos específicos (ecosonda y topografía), por lo que su disponibilidad es desigual.
- Los perfiles generados aquí son visualizaciones de los sondeos aportados por el usuario. No son cartas náuticas ni datos oficiales certificados.
- No se generan isóbatas automáticas en esta versión porque los puntos dispersos, sin densidad y control de calidad suficientes, no justifican una superficie continua.

## Referencias
- MITECO, Inventario de Presas y Embalses: https://www.miteco.gob.es/es/cartografia-y-sig/ide/descargas/agua/inventario-presas-embalses.html
- IGN, IGR Hidrografía: https://www.ign.es/web/ign/portal/seccion-hidrografia
- Confederación Hidrográfica del Guadiana, Geoportal: https://www.chguadiana.es/cuenca-hidrografica/informacion-cartografica/geoportal
- MITECO, Anuario de Aforos: https://www.miteco.gob.es/es/cartografia-y-sig/ide/descargas/agua/anuario-de-aforos.html

## Instalación
Servir esta carpeta desde HTTPS o localhost y abrir `index.html`. Para instalar como PWA, usar la opción «Instalar aplicación» del navegador compatible.
