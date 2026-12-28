---
title: "Porque é que uma ponte pode parecer fechada numa maquete 3D?"
description: "Siga Ponte Vecchio de cima, depois caia para o nível do rio. Três estudos da cidade mostram onde o deck da ponte, os suportes e a água podem ser enganosos."
category: "Notas de campo"
date: "2026-12-15"
author: "Jack Pan"
readingTime: "3 min de leitura"
ctaHref: "/dash/dioramas/new?lat=43.768&lng=11.2531&size=512"
coverImage: "/content-examples/2026-12/diorama/ponte-vecchio-top.jpg"
aiDisclosure: "Essas visualizações vêm da primeira versão aprimorada de três modelos experimentais. Renderizamos novos ângulos de câmera a partir desses arquivos. Os números descrevem apenas a geometria do modelo."
updated: '2026-12-26'
---

:::lead
Você pode traçar uma rota através da ponte? Você pode ver a água passando por baixo? Eles soam como a mesma pergunta até você abaixar a câmera.
:::

Essas primeiras renderizações mostram como ler o modelo. Para sua própria cena, tente 256 m para uma esquina ou 512 m para os blocos circundantes.

## Florença · Siga os telhados, depois a água

:::image src="/content-examples/2026-12/diorama/ponte-vecchio-top.jpg" alt="Uma rua entre duas fileiras de telhados cruzando o Arno" caption="De cima, o caminho entre as lojas ingressa nos dois bancos. O telhado esconde a parte de baixo."
:::

:::image src="/content-examples/2026-12/diorama/ponte-vecchio-side.jpg" alt="Visão baixa do mesmo modelo de Florença com uma face marrom sólida acima da água" caption="Deste lado, uma longa parede parece encontrar o rio. O modelo perdeu os distintos vãos abertos desse ponto de vista."
:::

Parte do problema é como uma estrada mapeada cruza a água. Em uma exportação antecipada, encontramos uma faixa de estrada ao nível da água, bem como um deck elevado. A remoção dessa duplicata ajudou, mas outras formas ainda podem preencher a abertura. No modelo de Florença, uma amostra atingiu a geometria apenas **0.41 m** acima da água do modelo.

## Lucerna · Olhe entre os suportes

:::image src="/content-examples/2026-12/diorama/lucerne-side.jpg" alt="Uma passarela coberta com uma série regular de postes e uma faixa horizontal escura" caption="Olhe abaixo do telhado vermelho. Você pode ver a margem oposta entre os postes e uma faixa escura mais próxima da água."
:::

Fizemos cinco leituras verticais ao longo da metade do meio de uma travessia mapeada. Todos os cinco neste exemplo de Lucerna foram 2.45 m. Uma linha de amostras pode perder uma faixa contínua ao lado dela. Mova-se para os lados para verificar o que os números deixam de fora.

## Amsterdã · Encontre a abertura

:::image src="/content-examples/2026-12/diorama/amsterdam-side.jpg" alt="Uma abertura sob uma curta ponte de Amsterdã com um barco visível além" caption="Uma lacuna é visível entre os suportes. O barco do outro lado torna a profundidade mais fácil de ver."
:::

As cinco amostras aqui lêem 3.95 m. Uma amostra mede a primeira superfície acima da água em um ponto. Pode atingir um cais, um barco ou uma decoração. Nem essa leitura nem uma lacuna visível estabelecem o apuramento do mundo real.

Comece com [The Framing Guide](/guides/choose-a-diorama-area). Para o seu próprio [Waterfront Miniature](/dash/dioramas/new?lat=43.768&lng=11.2531&size=512), deixe água em ambos os lados da ponte. Encontre a estrada de cima, abaixe a câmera e gire até ver a margem oposta. Se você precisar de uma visão clara do cruzamento em uma impressão, compare [compare Map e Diorama](/blog/map-art-diorama-comparison).

Dados Map © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) Em ODbL. [Mapzen Credits de terreno](https://github.com/tilezen/joerd/blob/master/docs/attribution.md).
