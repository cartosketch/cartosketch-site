---
title: Como exportar um GPX do Garmin e transformá-lo em arte de mapa
description: Exporte uma corrida, pedal, trilha ou prova do Garmin Connect e transforme o traçado GPX exato em arte de rota imprimível com a Cartosketch.
category: Guia de rota
date: '2026-06-29'
updated: '2026-12-26'
author: Jack Pan
readingTime: 6 min de leitura
ctaHref: "/dash/routes/new"
---

:::lead
O Garmin já tem a rota que importa: a maratona que você terminou, a subida para a qual treinou ou o pedal de que você sempre fala. Exporte o GPX, envie para a Cartosketch e essa linha exata pode virar um pôster de rota emoldurado.
:::

:::summary title="Fluxo rápido"
- Abra a atividade no Garmin Connect pela web.
- Exporte a atividade ou percurso como arquivo GPX.
- [Route](/dash/routes/new) · GPX / FIT
:::

## 1. Exporte o GPX pelo Garmin Connect

Use o Garmin Connect na web para o fluxo de exportação mais confiável. Abra a atividade ou percurso que deseja preservar, procure o menu de exportação ou configurações e escolha a opção GPX. A interface do Garmin muda com o tempo, então trate o nome exato do menu como flexível; o arquivo desejado termina em `.gpx`.

Se o Garmin oferecer vários formatos, escolha GPX para a Cartosketch. FIT também é aceito, mas GPX é mais fácil de inspecionar, compartilhar e arquivar.

## 2. Confira o arquivo antes de enviar

O GPX deve representar a rota que você quer colocar na parede. Um arquivo limpo de prova ou pedal costuma ser perfeito. Se a atividade inclui aquecimento, pontos GPS errados ou uma caminhada longa depois da chegada, corte isso em um editor de rota antes de exportar.

Para pôsteres de presente, a melhor fonte costuma ser o GPX oficial da prova ou uma atividade limpa da pessoa que a concluiu.

## 3. Envie para a Cartosketch

1. Importe um GPX ou FIT de até 25 MB em Route. Salve o projeto e confira o trajeto em Adjust map. A linha segue as coordenadas. Adicione as estatísticas da prova separadamente.
2. Em Artwork, escolha estilo e resolução. Confira o custo em Generate. Rótulos e edifícios podem diferir do mapa.
3. Escolha uma versão, descreva uma alteração em Edit selected version e confira o custo em Edit. Make current recupera uma versão anterior.

:::image src="/content-examples/2026-12/studio/route.png" alt="Route · GPX · Salvar projeto" size="compact"
:::

A Cartosketch desenha a rota a partir das coordenadas GPX ou FIT como uma camada separada e determinística sobre o mapa artístico gerado por IA. A IA não redesenha nem inventa a linha. Erros de GPS da fonte continuam relevantes; ruas, terreno e litoral do fundo artístico podem diferir da realidade. O resultado não é um mapa de navegação.

:::compare before="/examples/route/marathon/input/blueprint-nyc-marathon.png" after="/examples/route/marathon/sketch/blueprint-nyc-marathon.jpg" alt="Rota da Maratona de Nova York em estilo blueprint" caption="Uma rota GPX vira um pôster blueprint enquanto a geometria permanece fixa." beforeLabel="GPX no Mapbox"
:::

## 4. Escolha o estilo certo

- Watercolor: melhor para presentes, memórias de viagem e arte de parede suave.
- Blueprint: melhor para percursos de maratona, pôsteres técnicos e provas urbanas.
- Vintage Map: melhor para pedais longos, rotas costeiras e clima de expedição clássica.
- Comic: melhor para pôsteres fortes, de alto contraste, e posts sociais.

A rota continua igual. O estilo muda o clima.

## 5. Baixe e imprima

Contas gratuitas podem gerar em 1K por 1 crédito e escolher todas as dez proporções regulares. Uma assinatura Plus/Pro ativa ou saldo positivo de créditos pack libera o modelo de imagem de maior qualidade e 1K/2K por 1/2 créditos, respectivamente. Todos os níveis oferecem as mesmas dez proporções: 1:1, 2:3, 3:2, 3:4, 4:3, 4:5, 5:4, 9:16, 16:9 e 21:9.

Downloads gratuitos são JPEGs com marca-d’água. Com o direito ao download sem marca-d’água, você pode baixar o PNG original limpo. Uma versão já liberada com créditos pack mantém esse direito após o saldo acabar.

Calcule o tamanho de impressão com os pixels reais do arquivo e os PPI exigidos pela gráfica: pixels ÷ PPI × 2,54 dá os centímetros de cada lado. Por exemplo, 2048 pixels a 300 PPI equivalem a cerca de 17,3 cm. “2K” não garante impressão A3; considere recorte, margens e distância de visualização e confira uma prova.

## Perguntas frequentes

:::faq
### Devo exportar GPX ou FIT do Garmin?
Use GPX quando possível. A Cartosketch aceita GPX e FIT, mas GPX é mais fácil de visualizar, arquivar e mover entre ferramentas.

### Posso usar uma atividade de prova do Garmin em vez de uma rota planejada?
Sim. Uma atividade concluída costuma ser a melhor fonte porque é a linha exata que você correu ou pedalou. Apenas corte pontos GPS ruins antes de exportar.

### A Cartosketch muda o formato da rota?
A linha segue as coordenadas do arquivo, incluindo possíveis erros de GPS. Confira a correspondência com o fundo artístico antes de imprimir.
:::
