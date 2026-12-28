---
title: "Por qué un puente puede parecer cerrado en una maqueta 3D"
description: "Siga a Ponte Vecchio desde arriba, luego suba al nivel del río. Tres estudios de la ciudad muestran dónde la cubierta del puente, los soportes y el agua pueden ser engañosos."
category: "Notas de campo"
date: "2026-12-15"
author: "Jack Pan"
readingTime: "3 min de lectura"
ctaHref: "/dash/dioramas/new?lat=43.768&lng=11.2531&size=512"
coverImage: "/content-examples/2026-12/diorama/ponte-vecchio-top.jpg"
aiDisclosure: "Estas vistas provienen de la primera versión mejorada de tres modelos experimentales. Renderizamos nuevos ángulos de cámara a partir de esos archivos. Los números describen únicamente la geometría del modelo."
updated: '2026-12-26'
---

:::lead
¿Puedes trazar una ruta a través del puente? ¿Puedes ver el agua pasando por debajo? Suenan como la misma pregunta hasta que bajas la cámara.
:::

Estos primeros renders muestran cómo leer el modelo. Para su propia escena, pruebe 256 m para una esquina de la calle o 512 m para los bloques circundantes.

## Florencia · Sigue los tejados, luego el agua

:::image src="/content-examples/2026-12/diorama/ponte-vecchio-top.jpg" alt="Una calle entre dos filas de techos cruzando el Arno" caption="Desde arriba, el camino entre las tiendas se une a ambos bancos. El techo esconde la parte inferior."
:::

:::image src="/content-examples/2026-12/diorama/ponte-vecchio-side.jpg" alt="Vista baja del mismo modelo de Florencia con una cara marrón sólida sobre el agua" caption="Desde este lado, una larga pared parece encontrarse con el río. El modelo ha perdido los tramos abiertos distintivos desde este punto de vista."
:::

Parte del problema es cómo un camino mapeado cruza el agua. En una exportación temprana encontramos una franja de carretera a nivel del agua, así como una cubierta elevada. Quitar ese duplicado ayudó, pero otras formas aún pueden llenar la abertura. En el modelo de Florencia, una muestra de geometría de impacto solo **0.41 m** sobre el agua del modelo.

## Lucerna · Mira entre los soportes

:::image src="/content-examples/2026-12/diorama/lucerne-side.jpg" alt="Una pasarela cubierta con una serie regular de postes y una tira horizontal oscura" caption="Mira debajo del techo rojo. Puedes ver la orilla más lejana entre los postes y una franja oscura más cerca del agua."
:::

Tomamos cinco lecturas verticales a lo largo de la mitad central de un cruce mapeado. Los cinco en este ejemplo de Lucerna fueron 2.45 m. Una línea de muestras puede pasar por alto una tira continua a su lado. Muévase hacia los lados para comprobar lo que dejan los números fuera.

## Ámsterdam · Encuentra la apertura

:::image src="/content-examples/2026-12/diorama/amsterdam-side.jpg" alt="Una abertura debajo de un puente corto de Ámsterdam con un barco visible más allá" caption="Se ve una brecha entre los soportes. El barco en el otro lado hace que la profundidad sea más fácil de ver."
:::

Las cinco muestras aquí leen 3.95 m. Una muestra mide la primera superficie sobre el agua en un punto. Podría golpear un muelle, un bote o una decoración. Ni que la lectura ni una brecha visible establezcan una holgura del mundo real.

Empieza con [la guía de encuadre](/guides/choose-a-diorama-area). Para crear tu [maqueta junto al río](/dash/dioramas/new?lat=43.768&lng=11.2531&size=512), deja agua a ambos lados del puente. Localiza la carretera desde arriba, baja la cámara y gira hasta ver la otra orilla. Para mostrar el cruce en una lámina, [compara Map y Diorama](/blog/map-art-diorama-comparison).

DATOS Map © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) en ODbL. [Créditos de terreno Mapzen](https://github.com/tilezen/joerd/blob/master/docs/attribution.md).
