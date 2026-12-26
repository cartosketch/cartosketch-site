---
title: 'Cartosketch vs. Midjourney para arte de mapas y rutas: una comparativa honesta'
description: Midjourney es el generador de imágenes con IA más popular, pero ¿puede
  dibujar la planta real de tu ciudad o el trazado exacto de tu maratón? Una mirada
  en paralelo a cómo tratan mapas y rutas GPS.
category: Comparativa
date: '2026-05-05'
author: Jack Pan
readingTime: 7 min de lectura
ctaHref: "/dash/maps/new"
---

:::lead
Midjourney es el generador de imágenes con IA más fácil de admirar y el más difícil de controlar. Te pinta una ciudad espléndida al óleo a partir de tres palabras y una vibra, pero pídele que dibuje tu barrio real, o el trazado exacto de tu maratón, y se ven las costuras. Esta guía compara Cartosketch y Midjourney en lo que los generadores de IA rara vez clavan: la geografía real.
:::

:::summary title="Resumen rápido"
- Midjourney genera imágenes con estilo a partir de prompts de texto; no entiende ni una vista cartográfica real ni un archivo GPX.
- Cartosketch parte de un lienzo real de Mapbox (para lugares) o de una traza GPX real (para rutas), y después la reestiliza, de modo que calles, costas y forma de la ruta se conservan.
- Usa Midjourney para escenas imaginadas y arte conceptual. Usa Cartosketch cuando el lugar tiene que ser el lugar real.
:::

## Dónde gana Midjourney

La fuerza de Midjourney es la imaginación abierta. Si quieres una ciudad ficticia, un paisaje onírico, un cuadro conceptual para una presentación o una portada de disco, es difícil de superar. El modelo tiene un sentido inusualmente fuerte de la luz, la composición y la textura pictórica, y el ciclo prompt-imagen es rápido. Para cualquier cosa que no necesite encajar con un lugar real de un mapa, esa flexibilidad es una ventaja real.

## Dónde se rompe con los mapas

En cuanto el lugar tiene que ser real, Midjourney choca con un problema estructural: no tiene mapa. Pedirle «mapa cenital de Central Park en acuarela» te da algo que parece un parque —árboles, senderos, un estanque—, pero la red de caminos es inventada. La Bethesda Terrace no estará donde realmente está. El Reservoir puede tener otra forma. Las referencias por imagen (--cref / --sref) sesgan el aspecto, no el trazado. No existe nada equivalente a anclar el modelo a una verdad cartográfica real.

Cartosketch funciona al revés. El punto de partida es un lienzo de Mapbox que tú mismo encuadras —Standard o Satellite, con zoom, orientación e inclinación—, y ese lienzo se captura y se envía al modelo como base geométrica. La IA reestiliza lo que ya está ahí; no inventa las calles. La comparación de abajo muestra la captura real de Mapbox junto al resultado generado para el mismo encuadre de Central Park.

:::compare before="/examples/map/styles/oil-painting-central-park-input.png" after="/examples/map/styles/oil-painting-central-park-sketch.jpg" alt="Central Park, Nueva York, en estilo de pintura al óleo" caption="Central Park, Nueva York — la captura de Mapbox a la izquierda es la verdad de partida; solo cambia el aspecto." beforeLabel="Mapbox"
:::

## Y con rutas GPS

Las rutas son aún más difíciles para herramientas guiadas por prompts. Un trazado de maratón es una polilínea concreta —cada giro, cada bucle, cada ida y vuelta— y no hay manera de pasarle un GPX a Midjourney. Lo máximo que puedes hacer es describirla con palabras («un trazado de maratón por el centro de Boston, cenital, estilo cómic») y aceptar que el garabato resultante no tiene nada que ver con la carrera que de verdad corriste.

Cartosketch ingiere el GPX directamente. El navegador lo analiza, dibuja la traza real sobre un lienzo de Mapbox, y ese lienzo —con la ruta, la distancia y el desnivel ya colocados— es lo que la IA reestiliza. La línea que cuelgas en la pared es la línea que corriste.

:::compare before="/examples/route/marathon/input/comic-boston-marathon.png" after="/examples/route/marathon/sketch/comic-boston-marathon.jpg" alt="Trazado del Maratón de Boston en estilo cómic" caption="Maratón de Boston — la traza GPX exacta, reestilizada en cómic. La geometría de la ruta es real, no imaginada." beforeLabel="GPX on Mapbox"
:::

## Marcador: dimensión a dimensión

Cada herramienta gana en ejes distintos: Cartosketch en geografía real y flujo de trabajo, Midjourney en calidad de imagen abierta. Este es el recuento honesto.

:::matrix left="Cartosketch" right="Midjourney"
## Geografía real
- Trazado real de calles y costas conservado | yes | no
- Importación de ruta GPS (GPX / FIT) | yes | no
- Tarjeta de estadísticas de ruta (distancia, desnivel, tiempo) | yes | no
## Calidad de imagen y creatividad
- Rango creativo abierto | limited | yes
- Fotorrealismo y textura pictórica | limited | yes
- Estilos comisariados para la legibilidad del mapa | yes | limited
## Salida, impresión y coste
- Salida a 2K | yes | yes
- Sin tarifas por imagen | yes | yes
- Uso comercial incluido en planes de pago | yes | limited
- Curva de aprendizaje baja (sin arte del prompt) | yes | no
:::

## Cuándo usar cada uno

:::callout title="Una regla sencilla"
Si la imagen tiene que ser de un lugar real —tu ciudad, tu ruta, un lugar de boda, una línea de meta—, usa Cartosketch. Si la imagen busca evocar un lugar que no tiene por qué existir, usa Midjourney. En realidad no compiten: resuelven problemas distintos.
:::

## Cómo lo hace Cartosketch

1. Para un lugar: abre Nuevo mapa, busca la ubicación y encuádrala en Standard o Satellite.
2. Para una ruta: abre Nueva ruta y suelta un archivo GPX o FIT (de Strava, Garmin o el archivo oficial del recorrido).
3. Elige uno de los estilos comisariados: acuarela, cómic, tinta, ligne claire, blueprint y más.
4. Genera. La geografía real queda fijada por la captura del lienzo; la IA reestiliza lo que ya está ahí.
5. Descarga hasta 2K e imprime. El uso comercial está incluido en todos los planes de pago.

## Preguntas frecuentes

:::faq
### ¿Puede Midjourney dibujar el mapa real de una ciudad si afino bien el prompt?
Puede producir una imagen que se lea como esa ciudad, con monumentos reconocibles más o menos en el sitio adecuado. Lo que no puede es reproducir el trazado real de las calles: el modelo no incorpora un condicionamiento basado en mapas. Cartosketch mantiene el trazado exacto usando una captura real de Mapbox como entrada.

### ¿Puedo subir un archivo GPX a Midjourney?
No. Midjourney acepta prompts de texto y referencias de imagen; no entiende GPX ni FIT. Cartosketch los ingiere de forma nativa y dibuja la traza real sobre un mapa antes de reestilizar.

### ¿Qué herramienta es mejor para arte mural?
Depende de qué quieres en la pared. Un lugar real —tu barrio, tu carrera, una costa de luna de miel— es para lo que está Cartosketch. Una escena puramente imaginada es para lo que está Midjourney.

### ¿Cartosketch ejecuta de verdad su propio modelo?
Cartosketch funciona con Gemini por debajo, pero el valor está en la canalización que lo rodea: captura de Mapbox, renderizado de GPX, una biblioteca de estilos comisariada, marca de agua y salida lista para imprimir a 2K. El acceso directo al modelo, por sí solo, no te da nada de eso.
:::
