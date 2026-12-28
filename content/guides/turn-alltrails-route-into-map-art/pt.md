---
title: Transforme uma rota do AllTrails em arte de mapa imprimível
description: Baixe uma rota GPX do AllTrails, envie para a Cartosketch e transforme uma trilha, trail run ou rota de backpacking em arte de parede gerada por IA.
category: Guia de rota
date: '2026-06-29'
updated: '2026-12-26'
author: Jack Pan
readingTime: 6 min de leitura
ctaHref: "/dash/routes/new"
---

:::lead
Muitas trilhas começam no AllTrails. A Cartosketch é onde a trilha concluída vira memória: crista, loop, lago, cume e retorno transformados em arte de rota imprimível.
:::

:::summary title="Fluxo rápido"
- Abra o mapa, trilha ou atividade do AllTrails que deseja preservar.
- Baixe ou exporte a rota como GPX pela interface web.
- [Route](/dash/routes/new) · GPX / FIT
:::

## 1. Baixe o GPX pelo AllTrails

Use o AllTrails na web quando precisar de um arquivo GPX. Abra a trilha, mapa salvo ou atividade gravada, procure o menu de download, exportação ou mais opções e escolha GPX. A redação exata pode variar por tipo de página e estado da conta, mas o arquivo deve terminar em `.gpx`.

Se você tem tanto uma rota recomendada quanto sua própria atividade gravada, escolha a que conta melhor a história. Um loop oficial limpo é melhor para um pôster geral; sua atividade gravada é melhor para uma memória pessoal.

## 2. Mantenha a trilha legível

Rotas de trilha podem incluir muitas curvas e pequenos tremores de GPS. Isso faz parte do charme, mas o pôster final ainda precisa ser claro. Se o GPX tem picos ruidosos ou pontos acidentais fora da trilha, limpe antes do envio.

## 3. Envie para a Cartosketch

1. Importe um GPX ou FIT de até 25 MB em Route. Salve o projeto e confira o trajeto em Adjust map. A linha segue as coordenadas. Adicione as estatísticas da prova separadamente.
2. Em Artwork, escolha estilo e resolução. Confira o custo em Generate. Rótulos e edifícios podem diferir do mapa.
3. Escolha uma versão, descreva uma alteração em Edit selected version e confira o custo em Edit. Make current recupera uma versão anterior.

:::image src="/content-examples/2026-12/studio/route.png" alt="Route · GPX · Salvar projeto" size="compact"
:::

A Cartosketch desenha a rota a partir das coordenadas GPX ou FIT como uma camada separada e determinística sobre o mapa artístico gerado por IA. A IA não redesenha nem inventa a linha. Erros de GPS da fonte continuam relevantes; ruas, terreno e litoral do fundo artístico podem diferir da realidade. O resultado não é um mapa de navegação.

:::compare before="/examples/route/marathon/input/ink-wash-china-coast-marathon.png" after="/examples/route/marathon/sketch/ink-wash-china-coast-marathon.jpg" alt="Rota costeira tipo trilha em estilo ink wash" caption="Rotas com terreno e litoral funcionam bem como arte de lembrança quando a linha GPS permanece precisa." beforeLabel="GPX no Mapbox"
:::

## Melhores estilos para trilhas

- Ink Wash para montanhas, litorais e terreno dramático.
- Watercolor para lagos, florestas e presentes mais suaves.
- Topographic para trilhas em que a altimetria é a história.
- Vintage Map para backpacking e memórias de parques nacionais.

## Dicas de presente e impressão

Para um cume, loop de lago ou trilha em parque nacional, adicione o nome da trilha e a data no layout depois de baixar. Use proporção vertical para subidas, quadrada para loops e horizontal para travessias de crista.

Contas gratuitas podem gerar em 1K por 1 crédito e escolher todas as dez proporções regulares. Uma assinatura Plus/Pro ativa ou saldo positivo de créditos pack libera o modelo de imagem de maior qualidade e 1K/2K por 1/2 créditos, respectivamente. Todos os níveis oferecem as mesmas dez proporções: 1:1, 2:3, 3:2, 3:4, 4:3, 4:5, 5:4, 9:16, 16:9 e 21:9.

Downloads gratuitos são JPEGs com marca-d’água. Com o direito ao download sem marca-d’água, você pode baixar o PNG original limpo. Uma versão já liberada com créditos pack mantém esse direito após o saldo acabar.

Calcule o tamanho de impressão com os pixels reais do arquivo e os PPI exigidos pela gráfica: pixels ÷ PPI × 2,54 dá os centímetros de cada lado. Por exemplo, 2048 pixels a 300 PPI equivalem a cerca de 17,3 cm. “2K” não garante impressão A3; considere recorte, margens e distância de visualização e confira uma prova.

## Perguntas frequentes

:::faq
### Posso usar uma atividade do AllTrails em vez da página de uma trilha?
Sim. Se você gravou sua própria trilha, esse GPX costuma ser mais pessoal que a rota recomendada porque é a linha exata que você caminhou.

### A Cartosketch se conecta diretamente ao AllTrails?
Não. Exporte o GPX pelo AllTrails e depois envie o arquivo para a Cartosketch.

### O mapa incluirá terreno?
Sim. A IA cria o fundo artístico; a linha é desenhada separadamente a partir das coordenadas enviadas. Os detalhes ao redor podem diferir da realidade.
:::
