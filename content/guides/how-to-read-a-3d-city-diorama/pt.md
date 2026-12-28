---
title: "Como interpretar uma maquete urbana em 3D"
description: "Arraste quatro controles deslizantes para ver quais detalhes vêm de um mapa e quais o artista infere, desde o horizonte de Frankfurt até as torres da Catedral de Milão."
category: "Notas de campo"
date: '2026-12-14'
updated: '2026-12-26'
author: Jack Pan
readingTime: "3 min de leitura"
ctaHref: "/dash/dioramas/new"
aiDisclosure: "Esses primeiros estudos Diorama mostram os modelos 3D construídos a partir de dados OpenStreetMap. Ai adicionou telhados, fachadas e detalhes da rua."
---

Pronto para fazer um? [Verifique um quadrado de Londres, crie um modelo e baixe-o](/guides/create-a-3d-city-diorama).

Essas primeiras renderizações mostram como ler o modelo. Para sua própria cena, tente 256 m para uma esquina ou 512 m para os blocos circundantes.

:::lead
Comece no gramado do lado de fora do Reichstag em Berlim. Arraste o controle deslizante de uma ponta a outra e siga um caminho diagonal pela grama. A junção permanece enquanto os blocos claros no final do caminho se tornam um prédio com uma cúpula de vidro. Arraste para trás novamente, desta vez apenas observando a cúpula.
:::

:::compare before="/content-examples/2026-12/diorama/berlin-base-1.jpg" after="/content-examples/2026-12/diorama/berlin-a-1.jpg" alt="O gramado, caminhos, quatro torres de canto e cúpula central do Reichstag em Berlim" caption="Berlim, uma visão próxima de um quadrado 512 m. Ambas as renderizações compartilham os mesmos volumes de construção e a posição da câmera." beforeLabel="Modelo básico" afterLabel="com detalhes"
:::

Construímos um modelo básico para cada um dos 12 bairros e geramos os detalhes duas vezes para cada local. Os três primeiros controles deslizantes mostram o que os detalhes adicionam. O último permite identificar as diferenças entre duas tomadas na mesma catedral.

## 1. Encontre as linhas que permanecem paradas

Nesta ampla vista de Frankfurt, encontre o espaço verde em primeiro plano e a estrada que corta diagonalmente sobre o quarteirão. Siga os cantos do edifício em ambos os lados dessa estrada. Eles ainda se alinham quando as janelas aparecem?

:::compare before="/content-examples/2026-12/diorama/frankfurt-base-0.jpg" after="/content-examples/2026-12/diorama/frankfurt-a-0.jpg" alt="Estradas diagonais, gramados e um conjunto de torres no distrito bancário de Frankfurt" caption="Frankfurt, um quadrado 512 m. Observe as lacunas entre as torres à direita e compare as faixas das janelas e os telhados." beforeLabel="Modelo básico" afterLabel="com detalhes"
:::

Se ambas as visualizações se alinharem, a etapa de detalhamento preservará o layout. O modelo básico ainda pode conter erros. Dos 256 volumes de edifícios aqui, 76 não tinham uma altura e uma contagem de pisos. Usamos uma altura padrão de 8 m para esses volumes. Verificar o horizonte contra a cidade real exige uma referência separada.

### Você consegue identificar uma altura estimada?

:::image src="/content-examples/2026-12/diorama/basel.png" alt="Telhados vermelhos e dois grandes telhados planos ao longo das ruas de uma miniatura de Basileia" caption="Basel, Suíça. A área de verificação para este estudo inicial 256 m estimou 127 de 218 alturas de edifícios, cerca de 58%."
:::

Escolha um telhado vermelho ao lado de um plano. Você poderia dizer qual altura veio do mapa? A pré-visualização fornece ambos o mesmo acabamento. A porcentagem descreve todo o quadrado e não pode informar em qual prédio confiar. Se a altura de uma torre for importante, verifique-a em uma foto de referência antes de [Sentar-se em um quadro](/guides/choose-a-diorama-area).

## 2. Procure os detalhes que fornecem um marco

Esconda o lado colorido do Panteão em Roma. Você consegue identificá-lo do corredor redondo e da varanda retangular que se projeta na frente? Revele lentamente o telhado. Qual detalhe faz com que o edifício se encaixe para você?

:::compare before="/content-examples/2026-12/diorama/rome-base-1.jpg" after="/content-examples/2026-12/diorama/rome-a-1.jpg" alt="O salão circular do Panteão em Roma com uma cúpula cinza e uma olheira na coroa" caption="Roma, um quadrado 256 m. O círculo escuro marca o óculo. Esta visão por si só não pode dizer se a malha tem uma abertura através do telhado." beforeLabel="Modelo básico" afterLabel="com detalhes"
:::

O modelo básico usa as pegadas mapeadas e os dados de altura disponíveis. AI então usa prédios próximos, nomes de locais públicos e dimensões locais para projetar telhados, fachadas e móveis de rua. Uma fileira nítida de janelas pode parecer convincente. A contagem de janelas e a cor da pedra ainda precisam de verificação independente.

## 3. Compare duas tomadas no mesmo lugar

Para a Catedral de Milão, ambos os lados do controle deslizante mostram um modelo totalmente decorado. Usamos os mesmos dados do mapa e as mesmas instruções para duas execuções independentes. Tente contar as torres ao longo do telhado e, em seguida, olhe para os blocos ao lado.

:::compare before="/content-examples/2026-12/diorama/milan-a-1.jpg" after="/content-examples/2026-12/diorama/milan-b-1.jpg" alt="Duas versões da Catedral de Milão com diferentes pináculos, detalhes do telhado e cores nos blocos vizinhos" caption="Milão, um quadrado 512 m. A catedral permanece no lugar enquanto o número e a forma das torres mudam. Nenhuma das versões foi verificada em relação às medidas no local." beforeLabel="Primeira execução" afterLabel="segunda corrida"
:::

Quando você olha para outra miniatura, trace uma rua, identifique um ponto de referência e escolha um detalhe cuja fonte você deseja saber. Para uma lembrança de viagem, o horizonte que você lembra da praça pode ser suficiente. Para uma reconstrução arquitetônica, verifique as alturas, as aberturas e as dimensões de peças individuais.

Dados Map © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), disponível sob o ODbL. Consulte [Mapzen Creditos do Tile de Terrain](https://github.com/tilezen/joerd/blob/master/docs/attribution.md) para fontes de elevação. Simplificamos áreas contendo água para uma superfície plana.
