---
title: Convierte una ruta de Komoot en arte de mapa con IA
description: Exporta un Tour o una ruta planificada de Komoot como GPX, súbelo a Cartosketch y crea un póster imprimible a partir de la ruta exacta de ciclismo, senderismo o running.
category: Guía de rutas
date: '2026-06-29'
updated: '2026-12-26'
author: Jack Pan
readingTime: 6 min de lectura
ctaHref: "/dash/routes/new"
---

:::lead
Komoot es excelente para planificar dónde vas a pedalear, caminar o correr. Cartosketch sirve para lo que viene después: convertir esa ruta en una pieza de arte que puedes imprimir, enmarcar o regalar.
:::

:::summary title="Flujo rápido"
- Abre la ruta o Tour de Komoot en la web.
- Expórtalo como archivo GPX.
- [Route](/dash/routes/new) · GPX / FIT
:::

## 1. Exporta el GPX desde Komoot

Abre la ruta o Tour completado en la app web de Komoot y usa el menú de exportación o más opciones para descargar el GPX. La redacción puede variar entre rutas planificadas y Tours completados, pero el objetivo es el mismo: guardar un archivo `.gpx` con la geometría de la ruta.

Si haces un póster para una aventura planificada, exporta la ruta planificada. Si haces un recuerdo después del viaje, exporta el Tour completado para que el póster refleje lo que ocurrió realmente.

## 2. Una ruta limpia gana a una ruta complicada

Antes de subirla, comprueba si la ruta tiene bucles duplicados, puntos de inicio erróneos o desvíos que no quieres en la obra final. Cartosketch conservará la forma de la ruta, así que vale la pena exportar una versión limpia.

## 3. Sube el GPX a Cartosketch

1. Importa un GPX o FIT de hasta 25 MB en Route. Guarda el proyecto y revisa el recorrido en Adjust map. La línea sigue las coordenadas. Añade las estadísticas de carrera aparte.
2. En Artwork elige el estilo y la resolución. Revisa el coste en Generate. Los rótulos y edificios pueden diferir del mapa.
3. Elige una versión, describe un cambio en Edit selected version y revisa el precio en Edit. Make current recupera una versión anterior.

:::image src="/content-examples/2026-12/studio/route.png" alt="Route · GPX · Guardar proyecto" size="compact"
:::

Cartosketch dibuja la ruta a partir de las coordenadas GPX o FIT como una capa separada y determinista sobre el mapa artístico generado por IA. La IA no redibuja ni inventa la línea. Los errores GPS del archivo siguen siendo relevantes; las calles, el terreno y la costa del fondo artístico pueden diferir de la realidad. No es un mapa de navegación.

:::compare before="/examples/route/marathon/input/vintage-map-lisbon-half-marathon.png" after="/examples/route/marathon/sketch/vintage-map-lisbon-half-marathon.jpg" alt="Ruta GPX en estilo de mapa vintage" caption="La línea GPX sigue siendo el sujeto; la IA cambia el acabado del mapa alrededor." beforeLabel="GPX en Mapbox"
:::

## Mejores estilos para rutas de Komoot

- Vintage Map para touring, gravel y viajes de varios días.
- Watercolor para caminatas escénicas y recuerdos de viaje.
- Topographic cuando la elevación y el terreno son parte de la historia.
- Blueprint para rutas urbanas y bucles de ciudad.

## Imprime o comparte la ruta final

Usa formato cuadrado para redes sociales, vertical para arte enmarcado y horizontal para rutas largas punto a punto.

Las cuentas gratuitas pueden generar en 1K por 1 crédito y elegir las diez proporciones habituales. Una suscripción Plus/Pro activa o un saldo positivo de créditos pack desbloquea el modelo de imagen de mayor calidad y 1K/2K por 1/2 créditos respectivamente. Todos los niveles ofrecen las mismas diez proporciones: 1:1, 2:3, 3:2, 3:4, 4:3, 4:5, 5:4, 9:16, 16:9 y 21:9.

Las descargas gratuitas son JPEG con marca de agua. Con el derecho de descarga sin marca de agua puedes obtener el PNG original limpio. Una versión ya desbloqueada con créditos pack conserva ese derecho cuando se agota el saldo.

Calcula el tamaño de impresión con los píxeles reales del archivo y los PPI que pida la imprenta: píxeles ÷ PPI × 2,54 da los centímetros de cada lado. Por ejemplo, 2048 píxeles a 300 PPI son unos 17,3 cm. «2K» no garantiza una impresión A3; considera recorte, márgenes y distancia de observación y revisa una prueba.

## Preguntas frecuentes

:::faq
### ¿Puedo usar una ruta planificada de Komoot?
Sí. Exporta la ruta planificada como GPX y súbela a Cartosketch. Para un póster de recuerdo, un Tour completado suele ser mejor porque refleja la ruta que realmente hiciste.

### ¿Cartosketch necesita mi cuenta de Komoot?
No. Cartosketch solo necesita el archivo GPX exportado. No conectas tu cuenta de Komoot.

### ¿Qué pasa si la ruta es muy larga?
Las rutas largas funcionan, pero elige formato horizontal o vertical alto para que la línea completa tenga espacio. Si tiene muchos desvíos pequeños, límpiala antes de exportar.
:::
