---
title: Convierte una ruta de Komoot en arte de mapa con IA
description: Exporta un Tour o una ruta planificada de Komoot como GPX, súbelo a Cartosketch y crea un póster imprimible a partir de la ruta exacta de ciclismo, senderismo o running.
category: Guía de rutas
date: '2026-06-29'
updated: '2026-10-24'
author: Jack Pan
readingTime: 6 min de lectura
ctaHref: "/dash/chats"
---

:::lead
Komoot es excelente para planificar dónde vas a pedalear, caminar o correr. Cartosketch sirve para lo que viene después: convertir esa ruta en una pieza de arte que puedes imprimir, enmarcar o regalar.
:::

:::summary title="Flujo rápido"
- Abre la ruta o Tour de Komoot en la web.
- Expórtalo como archivo GPX.
- Describe la obra en el [chat de Cartosketch](/dash/chats), sube el GPX y revisa la propuesta. Ajusta los detalles en el editor, confirma la generación y descarga.
:::

## 1. Exporta el GPX desde Komoot

Abre la ruta o Tour completado en la app web de Komoot y usa el menú de exportación o más opciones para descargar el GPX. La redacción puede variar entre rutas planificadas y Tours completados, pero el objetivo es el mismo: guardar un archivo `.gpx` con la geometría de la ruta.

Si haces un póster para una aventura planificada, exporta la ruta planificada. Si haces un recuerdo después del viaje, exporta el Tour completado para que el póster refleje lo que ocurrió realmente.

## 2. Una ruta limpia gana a una ruta complicada

Antes de subirla, comprueba si la ruta tiene bucles duplicados, puntos de inicio erróneos o desvíos que no quieres en la obra final. Cartosketch conservará la forma de la ruta, así que vale la pena exportar una versión limpia.

## 3. Sube el GPX a Cartosketch

1. Abre el [chat de Cartosketch](/dash/chats), describe tu póster y adjunta el archivo GPX o FIT. El trazado procede del archivo; un nombre de lugar o una descripción no aportan la ruta por sí solos.
2. Revisa la vista previa, el estilo, la proporción, la resolución y el coste en créditos. Usa «Edit all settings» para ajustar la propuesta. Watercolor y Vintage Map funcionan como recuerdos; Comic y Blueprint ofrecen un acabado más atrevido.
3. Abre el editor de rutas enlazado para afinar el encuadre, el estilo del mapa, la iluminación y las etiquetas, y revisar las estadísticas importadas. El tiempo y el desnivel dependen de los datos del archivo. Después, confirma la generación en el chat o genera desde el editor.
4. Revisa el resultado y descárgalo desde el editor. También puedes pedir un cambio visual en el chat y confirmar su tarjeta de modificación antes de generar una nueva versión.

Cartosketch dibuja la ruta a partir de las coordenadas GPX o FIT como una capa separada y determinista sobre el mapa artístico generado por IA. La IA no redibuja ni inventa la línea. Los errores GPS del archivo siguen siendo relevantes; las calles, el terreno y la costa del fondo artístico pueden diferir de la realidad. No es un mapa de navegación.

:::compare before="/examples/route/marathon/input/vintage-map-lisbon-half-marathon.png" after="/examples/route/marathon/sketch/vintage-map-lisbon-half-marathon.jpg" alt="Ruta GPX en estilo de mapa vintage" caption="La línea GPX sigue siendo el sujeto; la IA cambia el acabado del mapa alrededor." beforeLabel="GPX on Mapbox"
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
