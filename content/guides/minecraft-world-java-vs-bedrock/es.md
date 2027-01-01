---
title: Importa un ZIP de World en Minecraft Java Edition
description: "Los nuevos mundos son archivos ZIP para Minecraft Java Edition 1.20.4. Localiza la carpeta saves y abre partidas antiguas de Bedrock o Luanti."
category: Guía de mundos
date: '2026-07-15'
updated: '2027-01-01'
author: Jack Pan
ctaHref: /dash/worlds/new
coverImage: /content-examples/2026-12/world/lucerne.webp
aiDisclosure: "Antes de crear tu mundo, revisa todo el mapa visible. La vista 3D muestra la superficie de la partida terminada."
---

Para un ZIP nuevo, sigue los pasos de Java. Si ya tienes una partida de Bedrock o Luanti, [consulta los formatos antiguos](#bedrock-luanti).

## Minecraft Java Edition 1.20.4

Conserva el ZIP como copia de seguridad. Si ya existe la carpeta `Cartosketch`, cambia el nombre de la nueva. Prueba otras versiones con una copia.

Extrae la carpeta Cartosketch del ZIP en la carpeta saves y abre el mundo en Minecraft Java Edition 1.20.4. El modo predeterminado es Creativo. También puedes elegir Supervivencia o Espectador antes de generar el mundo.

**Java:** descomprime el ZIP. Copia la carpeta que contiene directamente `level.dat` y `region/` a `saves` de la instalación activa. Las rutas habituales son `%appdata%\.minecraft\saves` en Windows, `~/Library/Application Support/minecraft/saves` en macOS y `~/.minecraft/saves` en Linux. Otros lanzadores pueden usar carpetas propias. Abre Singleplayer; si el mundo no aparece, comprueba que no hayas copiado una carpeta exterior adicional.

## Bedrock / Luanti

**Importación de partidas antiguas**

Estos pasos solo sirven para archivos que ya tienes. World V3 no exporta ninguno de estos dos formatos.

**Bedrock:** abre el `.mcworld` descargado con Minecraft en Windows. En móvil, usa Abrir con o Compartir desde el gestor de archivos si está disponible. Espera la confirmación de importación y revisa la lista de mundos. Si se abre un descompresor, selecciona Minecraft como aplicación. Cambiar la extensión de un ZIP de Java no lo convierte. Las consolas no permiten este mismo método directo; puede ser posible transferir mediante un Realm tras importar en Windows o móvil compatible, sujeto a los requisitos de cuenta, suscripción y plataforma.

**Luanti:** instala Mineclonia, descomprime la descarga y coloca la carpeta del mundo con `world.mt` y `map.sqlite` en `worlds/`, dentro del directorio de datos de usuario de Luanti. Reinicia o actualiza la lista. Si no aparece, revisa los niveles de carpetas y la ruta de datos; si falta el juego, comprueba Mineclonia.

- [Crea un mundo de Minecraft a partir de un lugar real](/guides/turn-any-location-into-a-minecraft-world)
- [¿Qué tamaño de mundo te conviene en Minecraft?](/guides/choose-the-right-area-for-your-minecraft-world)
