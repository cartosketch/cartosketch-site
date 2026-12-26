---
title: Transforme uma rota do Komoot em arte de mapa com IA
description: Exporte um Tour ou rota planejada do Komoot como GPX, envie para a Cartosketch e crie um pôster imprimível a partir da linha exata de bike, trilha ou corrida.
category: Guia de rota
date: '2026-06-29'
updated: '2026-10-24'
author: Jack Pan
readingTime: 6 min de leitura
ctaHref: "/dash/chats"
---

:::lead
O Komoot é ótimo para planejar onde você vai pedalar, caminhar ou correr. A Cartosketch entra depois: transformar essa rota em uma peça de arte para imprimir, emoldurar ou dar de presente.
:::

:::summary title="Fluxo rápido"
- Abra a rota ou Tour do Komoot na web.
- Exporte como arquivo GPX.
- Descreva a obra no [chat da Cartosketch](/dash/chats), envie o GPX e confira a proposta. Ajuste os detalhes no editor, confirme a geração e baixe.
:::

## 1. Exporte o GPX pelo Komoot

Abra a rota ou Tour concluído no app web do Komoot e use o menu de exportação ou mais opções para baixar o arquivo GPX. A redação pode variar entre rotas planejadas e Tours concluídos, mas o objetivo é o mesmo: salvar um arquivo `.gpx` com a geometria da rota.

Se você está fazendo um pôster para uma aventura planejada, exporte a rota planejada. Se está fazendo uma lembrança depois da viagem, exporte o Tour concluído para que o pôster reflita o que realmente aconteceu.

## 2. Rota limpa vence rota complicada

Antes de enviar, confira se a rota tem loops duplicados, pontos de partida errados ou desvios que você não quer na arte final. A Cartosketch preserva o formato da rota, então vale a pena exportar a versão limpa.

## 3. Envie o GPX para a Cartosketch

1. Abra o [chat da Cartosketch](/dash/chats), descreva seu pôster e anexe o arquivo GPX ou FIT. O traçado vem do arquivo; um nome de lugar ou prompt sozinho não fornece a rota.
2. Confira a prévia, o estilo, a proporção, a resolução e o custo em créditos. Use “Edit all settings” para ajustar a proposta. Watercolor e Vintage Map combinam com lembranças; Comic e Blueprint dão um resultado mais marcante.
3. Abra o editor de rotas vinculado para ajustar enquadramento, estilo do mapa, iluminação e rótulos e conferir as estatísticas importadas. Tempo e elevação dependem dos dados do arquivo. Depois, confirme a geração no chat ou gere pelo editor.
4. Confira o resultado e baixe pelo editor. Você também pode pedir uma mudança visual no chat e confirmar o cartão de modificação antes de gerar uma nova versão.

A Cartosketch desenha a rota a partir das coordenadas GPX ou FIT como uma camada separada e determinística sobre o mapa artístico gerado por IA. A IA não redesenha nem inventa a linha. Erros de GPS da fonte continuam relevantes; ruas, terreno e litoral do fundo artístico podem diferir da realidade. O resultado não é um mapa de navegação.

:::compare before="/examples/route/marathon/input/vintage-map-lisbon-half-marathon.png" after="/examples/route/marathon/sketch/vintage-map-lisbon-half-marathon.jpg" alt="Rota GPX em estilo de mapa vintage" caption="A linha GPX continua sendo o assunto; a IA muda o acabamento do mapa ao redor." beforeLabel="GPX on Mapbox"
:::

## Melhores estilos para rotas do Komoot

- Vintage Map para touring, gravel e viagens de vários dias.
- Watercolor para trilhas cênicas e memórias de viagem.
- Topographic quando altimetria e terreno fazem parte da história.
- Blueprint para pedais urbanos e voltas na cidade.

## Imprima ou compartilhe a rota final

Use imagem quadrada para redes sociais, proporção vertical para arte emoldurada e horizontal para rotas longas ponto a ponto.

Contas gratuitas podem gerar em 1K por 1 crédito e escolher todas as dez proporções regulares. Uma assinatura Plus/Pro ativa ou saldo positivo de créditos pack libera o modelo de imagem de maior qualidade e 1K/2K por 1/2 créditos, respectivamente. Todos os níveis oferecem as mesmas dez proporções: 1:1, 2:3, 3:2, 3:4, 4:3, 4:5, 5:4, 9:16, 16:9 e 21:9.

Downloads gratuitos são JPEGs com marca-d’água. Com o direito ao download sem marca-d’água, você pode baixar o PNG original limpo. Uma versão já liberada com créditos pack mantém esse direito após o saldo acabar.

Calcule o tamanho de impressão com os pixels reais do arquivo e os PPI exigidos pela gráfica: pixels ÷ PPI × 2,54 dá os centímetros de cada lado. Por exemplo, 2048 pixels a 300 PPI equivalem a cerca de 17,3 cm. “2K” não garante impressão A3; considere recorte, margens e distância de visualização e confira uma prova.

## Perguntas frequentes

:::faq
### Posso usar uma rota planejada do Komoot?
Sim. Exporte a rota planejada como GPX e envie para a Cartosketch. Para um pôster de memória, um Tour concluído costuma ser melhor porque reflete a rota que você realmente fez.

### A Cartosketch precisa da minha conta do Komoot?
Não. A Cartosketch só precisa do arquivo GPX exportado. Você não conecta sua conta do Komoot.

### E se a rota for muito longa?
Rotas longas funcionam, mas escolha uma proporção horizontal ou vertical alta para dar espaço à linha inteira. Se a rota tem muitos pequenos desvios, limpe antes de exportar.
:::
