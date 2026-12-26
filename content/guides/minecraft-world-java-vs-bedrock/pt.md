---
title: 'Java, Bedrock ou Luanti: escolha e importe seu mundo'
description: Importe ZIP Java, .mcworld Bedrock ou ZIP Luanti e entenda os limites de versão
  e conversão.
category: Guia de Mundos
date: '2026-07-15'
updated: '2026-10-24'
author: Jack Pan
readingTime: 4 min de leitura
ctaHref: "/dash/chats"
---

:::lead
Importe ZIP Java, .mcworld Bedrock ou ZIP Luanti e entenda os limites de versão e conversão.
:::

O modo de geração não muda o método de importação. Escolha o formato antes de gerar em [um novo chat](/dash/chats).

## Escolha conforme seu jogo

- **Java → `.zip`**: Minecraft: Java Edition no computador; alvo de exportação **Java 1.20.4**.
- **Bedrock → `.mcworld`**: Minecraft Bedrock no Windows ou celular; consoles precisam de uma etapa adicional de transferência. Alvo **Bedrock 1.20.50+**.
- **Luanti → `.zip`**: Luanti com **Mineclonia instalado**, não o cliente Minecraft. Suporta Creative e Survival, mas não Spectator.

## Importe o download

**Java:** extraia o ZIP. Copie a pasta que contém diretamente `level.dat` e `region/` para `saves` da instalação ativa. Os caminhos padrão são `%appdata%\.minecraft\saves` no Windows, `~/Library/Application Support/minecraft/saves` no macOS e `~/.minecraft/saves` no Linux. Outros launchers podem usar diretórios próprios. Abra Singleplayer; se o mundo não aparecer, confira se você copiou uma pasta externa a mais.

**Bedrock:** abra o `.mcworld` baixado com Minecraft no Windows. No celular, use Abrir com ou Compartilhar no gerenciador de arquivos, se disponível. Aguarde a confirmação e confira a lista de mundos. Se abrir um programa de arquivos compactados, escolha Minecraft. Renomear um ZIP Java não converte o mundo. Consoles não oferecem esse mesmo import direto; pode ser possível transferir por um Realm após importar em Windows ou celular compatível, conforme requisitos de conta, assinatura e plataforma.

**Luanti:** instale Mineclonia, extraia o download e coloque a pasta com `world.mt` e `map.sqlite` em `worlds/`, dentro do diretório de dados do usuário do Luanti. Reinicie ou atualize a lista. Se houver problemas, confira os níveis de pastas, o caminho de dados e a instalação do Mineclonia.

## Compatibilidade de versões

Os alvos de exportação indicados não garantem compatibilidade com toda versão, dispositivo ou modpack. Faça backup antes de abrir em outra versão. Materiais e estados de blocos podem ser aproximados entre formatos; não espere conversão sem perdas de entidades, redstone ou contêineres, nem resultados idênticos em gerações separadas.

Cada geração na faixa atual de **0.01–1 km²**, com **até 1024 metros em cada lado**, custa **2 créditos**, em qualquer formato ou modo.

**Guias relacionados**: [Transforme um pequeno lugar real em um mundo de Minecraft jogável](/pt/guides/turn-any-location-into-a-minecraft-world) · [Escolha a área certa para seu mundo de Minecraft](/pt/guides/choose-the-right-area-for-your-minecraft-world)
