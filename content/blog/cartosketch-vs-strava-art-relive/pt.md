---
title: 'Cartosketch vs. Strava Art e Relive: compartilhar uma rota online vs. pendurar
  na parede'
description: Heatmaps do Strava e flyovers do Relive foram feitos para rolar feed.
  O Cartosketch transforma a mesma rota — ou qualquer vista de mapa — em algo imprimível.
  Um olhar sobre para que cada ferramenta realmente serve.
category: Comparativo
date: '2026-05-22'
author: Jack Pan
readingTime: 6 min de leitura
ctaHref: "/dash/routes/new"
---

:::lead
Strava e Relive já fazem algo com suas rotas — heatmaps, flyovers, vídeos de fim de ano. Eles são afinados para o compartilhamento no feed: pequeno, rápido, no app. O Cartosketch é afinado para a parede: alta resolução, imprimível, emoldurável. Este guia compara os três para corredores, ciclistas e qualquer pessoa que quer fazer mais com o arquivo GPX além de passar por ele uma vez no feed.
:::

:::summary title="Em resumo"
- Strava e Relive são ferramentas de feed social — suas saídas são dimensionadas e estilizadas para o celular, não para a gráfica.
- Cartosketch é uma ferramenta de impressão — pronta para 2K, com estilos de arte curados, projetada para ser emoldurada.
- Use Strava para compartilhar, Relive para o vídeo de retrospectiva, Cartosketch para a lembrança na parede.
:::

## Onde o Strava brilha

O Strava é dono da camada social. Kudos, segmentos, leaderboards, o heatmap de fim de ano — nada disso tem a ver com impressão, e esse é justamente o ponto. O Strava é onde a corrida é compartilhada no momento. O preview de rota que aparece no feed está na resolução certa para a tela do celular e fica ótimo lá. Para o lado social do treino, nada concorre.

## Onde o Relive brilha

O Relive transformou a rota em narrativa. Os vídeos de flyover deles — a câmera deslizando ao longo da polilinha com cards de elevação e fotos — são excelentes para mostrar uma viagem. São vídeo primeiro, vertical e afinados para o Instagram. Se o objetivo é fazer um amigo querer fazer a rota, o Relive é difícil de bater.

## Onde o Cartosketch se encaixa

Nem Strava nem Relive foram feitos para imprimir. As imagens de mapa que você consegue exportar são dimensionadas para feed, e o visual é o da plataforma, não o seu. O Cartosketch pega o mesmo GPX que você já tem no Strava ou no Garmin e o transforma numa peça pronta para emoldurar em um de 22 estilos de arte — aquarela, quadrinhos, ghibli, blueprint, nanquim e mais — em até 2K. A linha na parede é a linha que você correu.

:::compare before="/examples/route/marathon/input/ghibli-jungfrau-marathon.png" after="/examples/route/marathon/sketch/ghibli-jungfrau-marathon.jpg" alt="Maratona da Jungfrau em estilo Ghibli" caption="Maratona da Jungfrau — o percurso alpino exato, restilizado em pastoral Ghibli. O Strava pode mostrar, o Relive pode sobrevoar, o Cartosketch deixa você emoldurar." beforeLabel="GPX on Mapbox"
:::

## E em mapas sem rota

Strava e Relive são só rotas. Eles não são exatamente ferramentas de arte cartográfica — são ferramentas de atividade que por acaso desenham um mapa por baixo. O Cartosketch também cobre o « só um lugar »: uma cidade, um bairro, um marco, uma costa. O mesmo pipeline de captura-e-restilização roda para qualquer entrada.

:::compare before="/examples/map/landmarks/input/comic-lower-manhattan-input.png" after="/examples/map/landmarks/sketch/comic-lower-manhattan-sketch.jpg" alt="Lower Manhattan em estilo de quadrinhos" caption="Lower Manhattan — um lugar, não uma rota. O mesmo workflow restiliza uma quadra urbana para a parede." beforeLabel="Mapbox"
:::

## Dimensão a dimensão

| Dimensão | Strava Art / Heatmap | Relive | Cartosketch |
| --- | --- | --- | --- |
| Saída principal | Imagem no feed / heatmap anual | Vídeo de flyover | Arte imprimível (imagem fixa) |
| Suporte a rota GPS | Nativo (é a fonte) | Nativo | Nativo (upload GPX / FIT) |
| Só lugar (sem rota) | Não | Não | Sim (fluxo Novo mapa) |
| Variedade de estilos | Estilo de marca Strava | Estilo de flyover Relive | 22 estilos de arte curados |
| Resolução para impressão | Tamanho de celular | Frames de vídeo | Até 2K |
| Sobreposição de estatísticas | Nativa no feed | Nativa no vídeo | Cartão de estatísticas embutido na impressão |
| Uso comercial | Uso pessoal/social | Uso pessoal/social | Incluído em todos os planos pagos |

## Quando usar qual

:::callout title="Use os três"
O Strava captura a corrida, o Relive faz o flyover, o Cartosketch faz a lembrança na parede. O pipeline é: treinar e registrar no Strava → reviver os melhores momentos no Relive → emoldurar a rota no Cartosketch. O arquivo GPX é o mesmo o tempo todo.
:::

## Como o Cartosketch trata uma rota

1. Exporte o GPX do Strava (Atividade → ⋯ → Exportar GPX) ou do Garmin Connect, ou use o arquivo oficial do percurso da prova.
2. Abra o Cartosketch → Nova rota e arraste o arquivo. A polilinha exata é renderizada num canvas do Mapbox com distância e elevação parseadas.
3. Escolha um estilo — Ghibli, aquarela e nanquim se leem como lembranças; quadrinhos, blueprint e cyberpunk soam ousados e modernos.
4. Gere. O formato da rota é preservado pela captura do canvas; só o visual muda.
5. Baixe em até 2K e emoldure ou imprima. O uso comercial está incluído em todos os planos pagos.

## Perguntas frequentes

:::faq
### Posso só exportar a imagem do Strava e imprimir?
Pode, mas a exportação é tamanho-de-feed — boa no celular, embaçada numa moldura. O Cartosketch gera em resolução de impressão e restiliza a rota em um de 22 estilos de arte.

### O Cartosketch anima a rota como o Relive?
Não — o Cartosketch é uma ferramenta de imagem fixa. Os dois são complementares: Relive para o highlight reel, Cartosketch para a peça emoldurada.

### Preciso de conta no Strava para usar o Cartosketch?
Não. O Cartosketch aceita qualquer arquivo GPX ou FIT. O Strava é uma fonte comum; Garmin Connect, arquivos oficiais de prova e trilhas auto-gravadas também funcionam.

### Posso fazer um pôster só-de-lugar (sem rota)?
Sim. Use Novo mapa para uma cidade, bairro ou marco sem rota. Nova rota é para pôsteres baseados em GPX/FIT.
:::
