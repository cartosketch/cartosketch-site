---
title: Komoot 경로를 AI 지도 아트로 만드는 방법
description: Komoot Tour 또는 계획 경로를 GPX로 내보내 Cartosketch에 업로드하고, 정확한 자전거·하이킹·러닝 경로로 인쇄용 포스터를 만듭니다.
category: 경로 가이드
date: '2026-06-29'
updated: '2026-12-26'
author: Jack Pan
readingTime: 6분 읽기
ctaHref: "/dash/routes/new"
---

:::lead
Komoot는 어디를 타고, 걷고, 달릴지 계획하는 데 뛰어납니다. Cartosketch는 그 이후를 위한 도구입니다. 그 경로를 인쇄하고, 액자에 넣고, 선물할 수 있는 아트로 바꿉니다.
:::

:::summary title="빠른 흐름"
- 웹에서 Komoot 경로 또는 Tour를 엽니다.
- GPX 파일로 내보냅니다.
- [Route](/dash/routes/new) · GPX / FIT
:::

## 1. Komoot에서 GPX 내보내기

Komoot 웹 앱에서 경로 또는 완료한 Tour를 열고, 내보내기 또는 더보기 메뉴를 사용해 GPX 파일을 다운로드합니다. 계획 경로와 완료한 Tour 사이에 표현은 다를 수 있지만 목표는 같습니다. 경로 기하학이 들어 있는 `.gpx` 파일을 저장하는 것입니다.

계획 중인 모험을 위한 포스터라면 계획 경로를 내보내세요. 여행 후 기념품이라면 실제로 진행한 내용을 반영하도록 완료한 Tour를 내보내는 것이 좋습니다.

## 2. 복잡한 경로보다 깨끗한 경로

업로드 전에 중복 루프, 잘못된 시작점, 최종 작품에 넣고 싶지 않은 우회가 있는지 확인하세요. Cartosketch는 경로 모양을 보존하므로 깨끗한 버전을 내보내는 것이 좋습니다.

## 3. GPX를 Cartosketch에 업로드하기

1. Route에서 최대 25MB의 GPX 또는 FIT를 가져오세요. 저장 후 Adjust map에서 경로를 확인하세요. 선은 좌표를 따릅니다. 경기 기록은 별도로 추가하세요.
2. Artwork에서 스타일과 해상도를 선택하고 Generate의 비용을 확인하세요. 지명과 건물은 원본 지도와 다를 수 있습니다.
3. 버전을 고르고 Edit selected version에 변경할 내용을 입력한 뒤 Edit의 비용을 확인하세요. 이전 버전은 Make current로 복원하세요.

:::image src="/content-examples/2026-12/studio/route.png" alt="Route · GPX · Save project" size="compact"
:::

Cartosketch는 GPX 또는 FIT 좌표에서 경로를 별도의 결정적 레이어로 그려 AI가 만든 예술적 배경 지도 위에 합성합니다. AI가 경로 선을 다시 그리거나 만들어 내지 않습니다. 원본의 GPS 오차는 여전히 영향을 주며, 배경의 도로, 지형과 해안선은 현실과 다를 수 있습니다. 내비게이션용 지도가 아닙니다.

:::compare before="/examples/route/marathon/input/vintage-map-lisbon-half-marathon.png" after="/examples/route/marathon/sketch/vintage-map-lisbon-half-marathon.jpg" alt="빈티지 지도 스타일의 GPX 경로" caption="GPX 선은 주제로 남고, AI는 그 주변 지도 마감을 바꿉니다." beforeLabel="GPX on Mapbox"
:::

## Komoot 경로에 좋은 스타일

- Vintage Map: 투어링, 그래블, 여러 날의 여행에 적합합니다.
- Watercolor: 풍경 좋은 하이킹과 여행 기억에 적합합니다.
- Topographic: 고도와 지형이 이야기의 일부일 때 적합합니다.
- Blueprint: 도시 라이딩과 시내 루프에 적합합니다.

## 완성된 경로 인쇄 또는 공유하기

소셜 게시물에는 정사각형, 액자용 벽면 아트에는 세로 비율, 긴 포인트 투 포인트 경로에는 가로 비율을 사용하세요.

무료 계정은 1크레딧으로 1K를 생성하고 일반 비율 열 가지를 모두 선택할 수 있습니다. 활성 Plus/Pro 구독 또는 양수의 pack 크레딧 잔액이 있으면 더 높은 품질의 이미지 모델과 1K/2K 생성을 이용할 수 있으며 비용은 각각 1/2크레딧입니다. 모든 해상도에서 같은 열 가지 비율을 제공합니다: 1:1, 2:3, 3:2, 3:4, 4:3, 4:5, 5:4, 9:16, 16:9, 21:9.

무료 다운로드는 워터마크가 있는 JPEG입니다. 워터마크 없는 다운로드 권한이 있으면 원본 PNG를 받을 수 있습니다. pack 크레딧으로 이미 잠금 해제한 버전은 잔액을 모두 사용한 뒤에도 해당 권한이 유지됩니다.

인쇄 크기는 다운로드한 파일의 실제 픽셀 수와 인쇄소의 목표 PPI로 계산하세요. 각 변의 길이는 픽셀 ÷ PPI × 2.54cm입니다. 예를 들어 2048픽셀을 300 PPI로 인쇄하면 약 17.3cm입니다. “2K”만으로 A3 인쇄가 보장되지는 않습니다. 자르기, 여백, 감상 거리를 고려하고 시험 인쇄를 확인하세요.

## 자주 묻는 질문

:::faq
### Komoot 계획 경로를 사용할 수 있나요?
네. 계획 경로를 GPX로 내보내 Cartosketch에 업로드하면 됩니다. 기념 포스터라면 실제로 지나간 길을 반영하는 완료한 Tour가 더 좋은 경우가 많습니다.

### Cartosketch에 Komoot 계정이 필요한가요?
아니요. Cartosketch에는 내보낸 GPX 파일만 필요합니다. Komoot 계정을 연결하지 않습니다.

### 경로가 아주 길면 어떻게 하나요?
긴 경로도 작동하지만 전체 선이 들어갈 수 있도록 가로 또는 높은 세로 비율을 선택하세요. 작은 우회가 많다면 내보내기 전에 정리하세요.
:::
