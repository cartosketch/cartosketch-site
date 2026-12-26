---
title: 'Java, Bedrock o Luanti: elige e importa tu mundo'
description: Importa un ZIP de Java, un .mcworld de Bedrock o un ZIP de Luanti y conoce los
  límites de versiones y conversión.
category: Guía de mundos
date: '2026-07-15'
updated: '2026-10-24'
author: Jack Pan
readingTime: 4 min de lectura
ctaHref: "/dash/chats"
---

:::lead
Importa un ZIP de Java, un .mcworld de Bedrock o un ZIP de Luanti y conoce los límites de versiones y conversión.
:::

El modo de generación no cambia el método de importación. Elige el formato antes de generar en [un chat nuevo](/dash/chats).

## Elige según tu juego

- **Java → `.zip`**: Minecraft: Java Edition en ordenador; versión objetivo **Java 1.20.4**.
- **Bedrock → `.mcworld`**: Minecraft Bedrock en Windows o móvil; las consolas necesitan una vía de transferencia adicional. Versión objetivo **Bedrock 1.20.50+**.
- **Luanti → `.zip`**: Luanti con **Mineclonia instalado**, no el cliente de Minecraft. Admite Creative y Survival, pero no Spectator.

## Importa la descarga

**Java:** descomprime el ZIP. Copia la carpeta que contiene directamente `level.dat` y `region/` a `saves` de la instalación activa. Las rutas habituales son `%appdata%\.minecraft\saves` en Windows, `~/Library/Application Support/minecraft/saves` en macOS y `~/.minecraft/saves` en Linux. Otros lanzadores pueden usar carpetas propias. Abre Singleplayer; si el mundo no aparece, comprueba que no hayas copiado una carpeta exterior adicional.

**Bedrock:** abre el `.mcworld` descargado con Minecraft en Windows. En móvil, usa Abrir con o Compartir desde el gestor de archivos si está disponible. Espera la confirmación de importación y revisa la lista de mundos. Si se abre un descompresor, selecciona Minecraft como aplicación. Cambiar la extensión de un ZIP de Java no lo convierte. Las consolas no permiten este mismo método directo; puede ser posible transferir mediante un Realm tras importar en Windows o móvil compatible, sujeto a los requisitos de cuenta, suscripción y plataforma.

**Luanti:** instala Mineclonia, descomprime la descarga y coloca la carpeta del mundo con `world.mt` y `map.sqlite` en `worlds/`, dentro del directorio de datos de usuario de Luanti. Reinicia o actualiza la lista. Si no aparece, revisa los niveles de carpetas y la ruta de datos; si falta el juego, comprueba Mineclonia.

## Compatibilidad de versiones

Los objetivos de exportación indicados no garantizan compatibilidad con toda versión, dispositivo o paquete de mods. Haz una copia antes de abrir en otra versión. Los materiales y estados de bloques pueden aproximarse entre formatos; no esperes conversión sin pérdidas de entidades, redstone o contenedores, ni resultados idénticos de generaciones separadas.

Cada generación en el rango actual de **0.01–1 km²**, con **un máximo de 1024 metros por lado**, cuesta **2 créditos**, en cualquier formato o modo.

**Guías relacionadas**: [Convierte un lugar real pequeño en un mundo de Minecraft jugable](/es/guides/turn-any-location-into-a-minecraft-world) · [Elige el área adecuada para tu mundo de Minecraft](/es/guides/choose-the-right-area-for-your-minecraft-world)
