---
title: 'Cartosketch vs. MapSmith: la misma base Arnis, por qué Cartosketch es la mejor opción'
description: 'MapSmith y Cartosketch usan el motor open source Arnis para crear mundos de Minecraft a partir de mapas reales. Cartosketch ofrece más funciones, mejor entrega y más valor.'
category: Comparativa
date: '2026-07-16'
author: Jack Pan
readingTime: 7 min de lectura
ctaHref: "/dash/worlds/new"
---

:::lead
Si buscas llevar tu barrio real a Minecraft sin instalar nada, probablemente encontrarás dos opciones en el navegador: MapSmith y Cartosketch. Por debajo son más parecidas de lo que parece: ambas usan el proyecto open source Arnis. La diferencia real está en el producto: funciones, precio, entrega y todo lo que puedes hacer con la cuenta. La conclusión es clara: si quieres un servicio alojado, Cartosketch es la opción más completa y rentable.
:::

:::callout title="Fuentes y fecha de revisión"
Los datos de MapSmith se revisaron el 16 de julio de 2026 en su [página oficial](https://arnismc.com/mapsmith/). El motor compartido es el [proyecto Arnis en GitHub](https://github.com/louis-e/arnis). Las funciones de Cartosketch se explican en la página del [generador de Minecraft para lugares reales](/real-world-minecraft-generator). Este artículo no está patrocinado y los precios pueden cambiar.
:::

:::summary title="En resumen"
- Ambas herramientas convierten datos geográficos reales de OpenStreetMap en mundos jugables de Minecraft desde el navegador y usan la misma base open source, Arnis.
- **MapSmith** vende cada mundo por tramos de superficie, desde 3 € para un barrio, y envía el enlace de descarga por correo.
- **Cartosketch** cobra 1 crédito fijos por mundo dentro del rango admitido de 0,01–1 km², unos $1 con el paquete de créditos de $5; el estado, la vista previa y la descarga aparecen en el dashboard.
- Cartosketch también exporta mundos **Luanti (Mineclonia)** y comparte los créditos con las herramientas de arte cartográfico y rutas GPS.
:::

*Los mundos de Minecraft de Cartosketch se generan con datos de OpenStreetMap (datos © colaboradores de OpenStreetMap) y un motor basado en Arnis. Ninguna de las dos herramientas está afiliada a Mojang o Microsoft.*

## La base común

Ambos productos usan Arnis, un generador open source escrito en Rust que transforma calles, edificios, parques, ríos y elevación de OpenStreetMap en bloques de Minecraft. MapSmith pertenece al ecosistema de Arnis; Cartosketch ejecuta su propio fork del motor en el servidor. Por eso las opciones principales son parecidas: seleccionar un área real, elegir Objects + Terrain, Objects only o Terrain only, configurar el modo de juego y la hora, y obtener un mundo jugable.

También comparten la misma limitación: el nivel de detalle depende de la calidad de los datos de OpenStreetMap. Las ciudades bien cartografiadas funcionan muy bien en ambos; un valle rural con pocos datos produce sobre todo terreno. MapSmith no ofrece una tecnología de conversión más avanzada: la diferencia importante está en el producto.

## Comparativa

:::matrix left="Cartosketch" right="MapSmith"
- Funciona en el navegador, sin instalación | yes | yes
- Calles, edificios y terreno reales de OSM | yes | yes
- Salida para Java Edition | yes | yes
- Salida Bedrock (.mcworld) | yes | yes
- Salida Luanti (Mineclonia) | yes | no
- Modos Objects / Terrain | yes | yes
- Modo de juego y hora del día | yes | yes
- Descarga inmediata en el dashboard | yes | limited
- Punto de aparición opcional | yes | limited
- Crédito gratis al registrarse | yes | no
- Créditos compartidos con arte de mapas y rutas | yes | no
:::

**Precio.** MapSmith cobra 3 € por un barrio, 5 € por un distrito, 10 € por el centro de una ciudad, 15 € por una ciudad y 25 € por un área metropolitana. Cartosketch cobra 1 crédito fijos por mundo; unos $1 con el paquete de créditos de $5, y las generaciones fallidas se reembolsan automáticamente.

**Entrega.** MapSmith envía un enlace por correo. Cartosketch muestra el estado en tiempo real, una vista previa superior con marca de agua y la descarga directamente en el dashboard; además, conserva el mundo en tu biblioteca.

**Formatos.** Ambos exportan Java y Bedrock. Cartosketch también genera mundos para [Luanti](https://www.luanti.org/) con Mineclonia.

## Por qué elegir Cartosketch

Aunque ambos se basan en Arnis, Cartosketch ofrece más valor en el nivel de producto:

- **Más funciones:** Java, Bedrock y Luanti, punto de aparición opcional, tres modos de generación y ajustes de modo de juego y hora.
- **Mejor entrega:** estado en vivo, vista previa, descarga inmediata y redescarga desde la biblioteca, sin esperar un correo.
- **Menor coste inicial:** cada mundo de Cartosketch cuesta 1 crédito fijos, unos $1 con el paquete de $5; MapSmith empieza en 3 €.
- **Precio más simple:** 1 crédito fijos por mundo, sin tramos de superficie, así que puedes ajustar el área y la configuración.
- **Créditos más útiles:** también sirven para crear arte de mapas con IA y arte de rutas GPS.

Consulta la [guía paso a paso](/guides/turn-any-location-into-a-minecraft-world) y la comparación [Java vs. Bedrock](/guides/minecraft-world-java-vs-bedrock).

## Preguntas frecuentes

:::faq
### ¿Las dos herramientas generan mundos diferentes?
Ambas usan OpenStreetMap y motores basados en Arnis, así que calles, edificios y terreno pertenecen a la misma categoría de resultados. Las diferencias dependen de las versiones del motor y de la configuración del producto.

### ¿Cuál es más barata?
Cartosketch ofrece mejor relación calidad-precio: cada mundo cuesta 1 crédito fijos sea cual sea su tamaño (unos $1 con el paquete de créditos de $5), y los mismos créditos sirven para arte de mapas y rutas. MapSmith empieza en 3 € y usa tramos fijos.

### ¿Puedo usar ambas sin instalar nada?
Sí. Las dos son servicios alojados en el navegador; Arnis también es open source y se puede ejecutar por cuenta propia.

### ¿Cartosketch devuelve los créditos de una generación fallida?
Sí, automáticamente, al mismo saldo de créditos usado para pagarla.

### Si ambas usan Arnis, ¿por qué no elegir MapSmith?
Compartir motor no significa ofrecer el mismo producto. Cartosketch añade Luanti, precios por superficie, vistas previas en el dashboard, descargas inmediatas, biblioteca y créditos compartidos con arte de mapas y rutas. Para la mayoría de usuarios es una opción más completa y rentable.
:::
