---
title: "Cómo interpretar una maqueta urbana en 3D"
description: "Arrastre cuatro controles deslizantes para ver qué detalles provienen de un mapa y cuáles infiere el artista, desde el horizonte de Frankfurt hasta las torres de la Catedral de Milán."
category: "Notas de campo"
date: '2026-12-14'
updated: '2026-12-26'
author: Jack Pan
readingTime: "3 min de lectura"
ctaHref: "/dash/dioramas/new"
aiDisclosure: "Estos primeros estudios Diorama muestran modelos 3D construidos a partir de datos OpenStreetMap. AI agregado techo, fachada y detalles de la calle."
---

¿Listo para hacer uno? [Compruebe una plaza de Londres, cree un modelo y descárguelo](/guides/create-a-3d-city-diorama).

Estos primeros renders muestran cómo leer el modelo. Para su propia escena, pruebe 256 m para una esquina de la calle o 512 m para los bloques circundantes.

:::lead
Comience en el césped fuera del Reichstag en Berlín. Arrastre el control deslizante de un extremo al otro y siga un camino diagonal a través del césped. El cruce permanece puesto a medida que los bloques pálidos al final del camino se convierten en un edificio con una cúpula de vidrio. Arrastra de nuevo, esta vez viendo solo la cúpula.
:::

:::compare before="/content-examples/2026-12/diorama/berlin-base-1.jpg" after="/content-examples/2026-12/diorama/berlin-a-1.jpg" alt="El césped, los caminos, las cuatro torres de esquina y la cúpula central del Reichstag en Berlín" caption="Berlín, una vista cercana de una plaza 512 m. Ambos renders comparten los mismos volúmenes de construcción y la posición de la cámara." beforeLabel="modelo base" afterLabel="con detalles"
:::

Construimos un modelo base para cada uno de los 12 barrios y generamos los detalles dos veces para cada ubicación. Los primeros tres controles deslizantes muestran lo que agregan los detalles. El último te permite ver las diferencias entre dos tomas de la misma catedral.

## 1. Encuentra las líneas que se quedan

En esta amplia vista de Frankfurt, encuentre el espacio verde en primer plano y el camino que atraviesa en diagonal la cuadra al lado. Siga las esquinas del edificio a ambos lados de esa carretera. ¿Todavía se alinean cuando aparecen las ventanas?

:::compare before="/content-examples/2026-12/diorama/frankfurt-base-0.jpg" after="/content-examples/2026-12/diorama/frankfurt-a-0.jpg" alt="Caminos diagonales, césped y un grupo de torres en el distrito bancario de Frankfurt" caption="Frankfurt, un cuadrado 512 m. Observe los espacios entre las torres de la derecha, luego compare las bandas de las ventanas y los techos." beforeLabel="modelo base" afterLabel="con detalles"
:::

Si ambas vistas se alinean, el paso de detalle conservó el diseño. El modelo base aún puede contener errores. De los 256 volúmenes de construcción aquí, 76 carecían de altura y de piso. Usamos una altura predeterminada de 8 m para esos volúmenes. Verificar el horizonte contra la ciudad real requiere una referencia separada.

### ¿Puedes detectar una altura estimada?

:::image src="/content-examples/2026-12/diorama/basel.png" alt="Tejados inclinados rojos y dos grandes techos planos a lo largo de las calles de una miniatura de Basilea" caption="Basilea, Suiza. La verificación de área para este estudio 256 m temprano estimó 127 de 218 alturas de edificios, alrededor del 58%."
:::

Elija un techo rojo junto a uno plano. ¿Podría decir qué altura vino del mapa? La vista previa da el mismo acabado. El porcentaje describe todo el cuadrado y no puede decirle en qué edificio confiar. Si la altura de una torre importa, compruébala con una foto de referencia antes de [Acomodarte en un marco](/guides/choose-a-diorama-area).

## 2. Busque el detalle que le da un punto de referencia

Ocultar el lado coloreado del Panteón en Roma. ¿Puedes identificarlo desde la sala redonda y el porche rectangular que se proyecta al frente? Revela lentamente el techo. ¿Qué detalle hace que el edificio encaje en su lugar para usted?

:::compare before="/content-examples/2026-12/diorama/rome-base-1.jpg" after="/content-examples/2026-12/diorama/rome-a-1.jpg" alt="La sala circular del Panteón en Roma con una cúpula gris y un círculo oscuro en la corona" caption="Roma, un cuadrado 256 m. El círculo oscuro marca el oculus. Esta vista por sí sola no puede decirle si la malla tiene una abertura a través del techo." beforeLabel="modelo base" afterLabel="con detalles"
:::

El modelo base utiliza huellas mapeadas y datos de altura disponibles. Luego, AI utiliza edificios cercanos, nombres de lugares públicos y dimensiones locales para diseñar techos, fachadas y muebles de calle. Una fila de ventanas nítida puede parecer convincente. El conteo de ventanas y el color de la piedra aún necesitan verificación independiente.

## 3. Compara dos tomas en el mismo lugar

Para la Catedral de Milán, ambos lados del control deslizante muestran un modelo totalmente decorado. Usamos los mismos datos de mapas y las mismas instrucciones para dos ejecuciones independientes. Intente contar las agujas a lo largo del techo, luego mire los bloques de al lado.

:::compare before="/content-examples/2026-12/diorama/milan-a-1.jpg" after="/content-examples/2026-12/diorama/milan-b-1.jpg" alt="Dos versiones de la Catedral de Milán con diferentes agujas, detalles de techo y colores en bloques vecinos" caption="Milán, una plaza 512 m. La catedral permanece en su lugar mientras cambian el número y la forma de las torres. Ninguna versión ha sido comprobada con medidas en el sitio." beforeLabel="estreno" afterLabel="segunda carrera"
:::

Cuando mires otra miniatura, traza una calle, identifica un punto de referencia y elige un detalle cuya fuente quieres saber. Para un recuerdo de viaje, el horizonte que recuerdas de la plaza podría ser suficiente. Para una reconstrucción arquitectónica, verifique las alturas, las aberturas y las dimensiones de las piezas individuales.

DATOS Map © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), disponible bajo ODbL. Vea [Mapzen Créditos de mosaico de terreno](https://github.com/tilezen/joerd/blob/master/docs/attribution.md) para fuentes de elevación. Simplificamos las áreas que contenían agua a una superficie nivelada.
