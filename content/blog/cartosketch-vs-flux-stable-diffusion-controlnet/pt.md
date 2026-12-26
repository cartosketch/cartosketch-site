---
title: 'Cartosketch vs. Flux e Stable Diffusion + ControlNet: a pilha DIY vale a pena?'
description: Você pode auto-hospedar Flux ou Stable Diffusion, mascarar uma tile do
  Mapbox com ControlNet e restilizar o resultado. Funciona — mas o tempo e a conta
  de GPU valem a pena para arte de mapas e rotas? Um comparativo honesto.
category: Comparativo
date: '2026-05-15'
author: Jack Pan
readingTime: 8 min de leitura
ctaHref: "/dash/maps/new"
---

:::lead
Para leitores com perfil técnico existe uma alternativa real a um produto hospedado como o Cartosketch: rodar sua própria pilha de imagens open source. Flux.1 ou Stable Diffusion XL, mais ControlNet para manter a geometria, mais um pipeline de dados customizado para alimentar uma vista de mapa real ou uma trilha GPX parseada. Funciona. A pergunta é se o tempo, a conta de GPU e a manutenção contínua valem a pena para o trabalho específico de pendurar um mapa ou uma rota na parede.
:::

:::summary title="Em resumo"
- Uma pilha DIY (Flux ou SDXL + ControlNet) consegue preservar a geometria do mapa — condicionamento Canny ou depth é o análogo open source mais próximo do que o Cartosketch faz internamente.
- Você ainda tem que construir o resto: captura de tiles do Mapbox, parse de GPX, renderização de rota, biblioteca de prompts de estilo, marca d'água, resolução por plano, saída para impressão.
- Cartosketch é mais rápido e mais barato por pôster para quem não constrói. A pilha DIY ganha quando você precisa de controle fino do modelo, LoRAs customizadas ou propriedade total dos dados.
:::

## Onde a pilha DIY brilha

Se você já hospeda seus próprios modelos de difusão, os workflows do ComfyUI são uma forma de primeira classe de compor um pipeline de arte cartográfica. Os modos Canny edge ou depth do ControlNet permitem condicionar numa tile do Mapbox para que as ruas continuem intactas. IP-Adapter permite enviesar por referência de estilo. LoRAs treinadas permitem empurrar uma estética específica. Você é dono dos pesos, dos prompts, dos dados e dos direitos de saída sem termos de serviço de terceiros. Para projetos de pesquisa, trabalho de agência com requisitos rígidos de PI ou experimentos que vão além do que um seletor de estilos curado consegue expressar, esse controle é genuinamente útil.

## O que você de fato tem que construir

Para mapas, o ControlNet cuida da parte « manter as ruas » assim que você o alimenta com uma tile do Mapbox. Conseguir essa tile é o trabalho: uma conta Mapbox, um renderizador, um jeito de deixar usuários enquadrarem zoom/orientação/inclinação, uma captura de canvas e então um workflow que conecta a tile ao pré-processador do ControlNet. Nada disso é difícil individualmente. Tudo junto é um projeto.

Cartosketch esconde tudo isso. Você enquadra um lugar, escolhe um estilo e o sistema trava a geometria enviando o canvas Mapbox capturado ao modelo. O comparativo abaixo mostra o tipo de saída que esse fluxo produz — a mesma ideia que você construiria com ControlNet, com a construção já feita.

:::compare before="/examples/map/landmarks/input/da-vinci-sagrada-familia-input.png" after="/examples/map/landmarks/sketch/da-vinci-sagrada-familia-sketch.jpg" alt="Sagrada Família, Barcelona, em estilo da Vinci" caption="Sagrada Família, Barcelona — o quadro satélite do Mapbox à esquerda é o que condiciona o modelo. O Cartosketch empacota isso; na pilha DIY, você constrói." beforeLabel="Mapbox"
:::

## Rotas elevam o sarrafo

Rotas dobram o tamanho da escada DIY. Você precisa de um parser de GPX/FIT, uma etapa de projeção, um renderizador de polilinha num basemap estilo Mapbox (ou um basemap customizado), um compositor de cartão de estatísticas (distância, elevação, tempo) e só então uma passagem condicionada por ControlNet. Cada um deles é um script Python mantível. Juntos, são um pequeno produto.

O Cartosketch entrega o pipeline de rota inteiro. Você envia um GPX, o navegador faz o parse e o desenha num canvas do Mapbox, o modelo restiliza e uma sobreposição de estatísticas é gravada na variante imprimível.

:::compare before="/examples/route/marathon/input/blueprint-nyc-marathon.png" after="/examples/route/marathon/sketch/blueprint-nyc-marathon.jpg" alt="Maratona de Nova York em estilo blueprint" caption="Maratona de NY — a trilha GPX exata renderizada no Mapbox e então restilizada. Construir isso ponta a ponta com Flux + ControlNet é viável, mas são dias de trabalho." beforeLabel="GPX on Mapbox"
:::

## Dimensão a dimensão

:::matrix left="Cartosketch" right="Flux / SD"
- Preservação da geometria | yes | limited
- Captura de tile do Mapbox | yes | no
- Pipeline de rota GPX / FIT | yes | no
- Biblioteca de estilos | yes | limited
- Sobreposição de cartão de estatísticas (rotas) | yes | no
- Resolução e marca d'água | yes | limited
- Direitos de saída | yes | yes
:::

## Quando usar qual

:::callout title="Uma regra simples"
Se você gosta de construir pipelines de imagem e quer controle total do modelo, a pilha DIY é ótima — você fica com todos os graus de liberdade. Se você só quer um pôster imprimível de um lugar ou rota real, o Cartosketch entrega o mesmo desfecho sem o projeto paralelo.
:::

## Como o Cartosketch mantém a geometria sem ControlNet

1. O navegador captura o canvas Mapbox ao vivo (Standard ou Satellite) no enquadramento que o usuário escolheu.
2. Para rotas, a trilha GPX/FIT é parseada e desenhada no mesmo canvas com estatísticas de distância e elevação.
3. Esse canvas é enviado como entrada do modelo — não um prompt sobre o lugar, a tile renderizada de fato.
4. Um prompt específico do estilo vindo de Sketches::Styles diz ao modelo como restilizar a imagem sem alterar o traçado.
5. MiniMagick escala o resultado para o patamar do plano e grava uma marca d'água Cartosketch na variante.

## Perguntas frequentes

:::faq
### ControlNet consegue preservar uma rota de maratona com a mesma precisão do Cartosketch?
Sim, se você renderizar a rota num basemap primeiro e alimentar essa imagem ao ControlNet. A precisão está na etapa de renderização, não no modelo. O Cartosketch automatiza essa etapa, então a linha que você envia é a linha que você recebe de volta.

### A pilha DIY é mais barata?
Só se você já tiver a GPU e ignorar seu próprio tempo. Por geração, a eletricidade são centavos. Por pôster imprimível, você está pagando com horas de construção e manutenção do pipeline.

### Posso treinar minha própria LoRA em cima do Cartosketch?
Não, o Cartosketch não expõe treinamento de modelo. Se LoRAs customizadas são centrais no seu workflow, a pilha DIY é a ferramenta certa. A biblioteca de estilos curada do Cartosketch é pensada para entregar um pequeno conjunto de aparências consistentes, não customização infinita.

### Eu pego o PNG em resolução completa?
Sim — planos pagos recebem o PNG de origem sem marca d'água em até 2K, mais a variante JPEG com marca d'água. O uso comercial está incluído em todos os planos pagos.
:::
