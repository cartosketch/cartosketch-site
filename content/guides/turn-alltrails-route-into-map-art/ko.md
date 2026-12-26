---
title: AllTrails 경로를 인쇄용 지도 아트로 만드는 방법
description: AllTrails에서 GPX 경로를 다운로드하고 Cartosketch에 업로드해 하이킹, 트레일 러닝, 백패킹 경로를 AI 생성 벽면 아트로 만듭니다.
category: 경로 가이드
date: '2026-06-29'
updated: '2026-12-26'
author: Jack Pan
readingTime: 6분 읽기
ctaHref: "/dash/routes/new"
---

:::lead
많은 하이킹은 AllTrails에서 시작됩니다. Cartosketch에서는 완성된 트레일이 기억이 됩니다. 능선, 루프, 호수, 정상, 돌아오는 선까지 인쇄 가능한 경로 아트로 바꿀 수 있습니다.
:::

:::summary title="빠른 흐름"
- 보존하고 싶은 AllTrails 지도, trail, 활동을 엽니다.
- 웹 인터페이스에서 경로를 GPX로 다운로드하거나 내보냅니다.
- [Route](/dash/routes/new) · GPX / FIT
:::

## 1. AllTrails에서 GPX 다운로드하기

GPX 파일이 필요할 때는 웹 AllTrails를 사용하세요. trail, 저장된 지도, 기록한 활동을 열고 다운로드, 내보내기 또는 더보기 메뉴에서 GPX를 선택합니다. 정확한 문구는 페이지 유형과 계정 상태에 따라 다를 수 있지만 파일은 `.gpx`로 끝나야 합니다.

추천 trail 경로와 직접 기록한 활동이 모두 있다면 더 좋은 이야기를 담는 쪽을 선택하세요. 깨끗한 공식 루프는 일반 trail 포스터에 좋고, 직접 기록한 활동은 개인적인 기억에 더 좋습니다.

## 2. trail을 읽기 쉽게 유지하기

하이킹 경로에는 많은 스위치백과 작은 GPS 흔들림이 포함될 수 있습니다. 그것도 매력이지만 최종 포스터는 명확해야 합니다. GPX에 노이즈 스파이크나 우연한 오프 트레일 포인트가 있다면 업로드 전에 정리하세요.

## 3. Cartosketch에 업로드하기

1. Route에서 최대 25MB의 GPX 또는 FIT를 가져오세요. 저장 후 Adjust map에서 경로를 확인하세요. 선은 좌표를 따릅니다. 경기 기록은 별도로 추가하세요.
2. Artwork에서 스타일과 해상도를 선택하고 Generate의 비용을 확인하세요. 지명과 건물은 원본 지도와 다를 수 있습니다.
3. 버전을 고르고 Edit selected version에 변경할 내용을 입력한 뒤 Edit의 비용을 확인하세요. 이전 버전은 Make current로 복원하세요.

:::image src="/content-examples/2026-12/studio/route.png" alt="Route · GPX · Save project" size="compact"
:::

Cartosketch는 GPX 또는 FIT 좌표에서 경로를 별도의 결정적 레이어로 그려 AI가 만든 예술적 배경 지도 위에 합성합니다. AI가 경로 선을 다시 그리거나 만들어 내지 않습니다. 원본의 GPS 오차는 여전히 영향을 주며, 배경의 도로, 지형과 해안선은 현실과 다를 수 있습니다. 내비게이션용 지도가 아닙니다.

:::compare before="/examples/route/marathon/input/ink-wash-china-coast-marathon.png" after="/examples/route/marathon/sketch/ink-wash-china-coast-marathon.jpg" alt="수묵 스타일의 해안 trail형 경로" caption="지형과 해안선이 있는 경로는 GPS 선이 정확하게 유지될 때 기념 아트로 잘 어울립니다." beforeLabel="GPX on Mapbox"
:::

## trail에 좋은 스타일

- Ink Wash: 산, 해안선, 극적인 지형에 적합합니다.
- Watercolor: 호수, 숲, 부드러운 선물 인쇄에 적합합니다.
- Topographic: 고도가 이야기의 핵심인 하이킹에 적합합니다.
- Vintage Map: 백패킹 경로와 국립공원 기억에 적합합니다.

## 선물과 인쇄 팁

정상, 호수 루프, 국립공원 하이킹이라면 다운로드 후 레이아웃에 trail 이름과 날짜를 추가하세요. 수직 등반은 세로 비율, 루프는 정사각형, 능선 횡단은 가로 비율이 좋습니다.

무료 계정은 1크레딧으로 1K를 생성하고 일반 비율 열 가지를 모두 선택할 수 있습니다. 활성 Plus/Pro 구독 또는 양수의 pack 크레딧 잔액이 있으면 더 높은 품질의 이미지 모델과 1K/2K 생성을 이용할 수 있으며 비용은 각각 1/2크레딧입니다. 모든 해상도에서 같은 열 가지 비율을 제공합니다: 1:1, 2:3, 3:2, 3:4, 4:3, 4:5, 5:4, 9:16, 16:9, 21:9.

무료 다운로드는 워터마크가 있는 JPEG입니다. 워터마크 없는 다운로드 권한이 있으면 원본 PNG를 받을 수 있습니다. pack 크레딧으로 이미 잠금 해제한 버전은 잔액을 모두 사용한 뒤에도 해당 권한이 유지됩니다.

인쇄 크기는 다운로드한 파일의 실제 픽셀 수와 인쇄소의 목표 PPI로 계산하세요. 각 변의 길이는 픽셀 ÷ PPI × 2.54cm입니다. 예를 들어 2048픽셀을 300 PPI로 인쇄하면 약 17.3cm입니다. “2K”만으로 A3 인쇄가 보장되지는 않습니다. 자르기, 여백, 감상 거리를 고려하고 시험 인쇄를 확인하세요.

## 자주 묻는 질문

:::faq
### trail 페이지 대신 AllTrails 활동을 사용할 수 있나요?
네. 직접 하이킹을 기록했다면 그 GPX가 추천 경로보다 더 개인적일 때가 많습니다. 실제로 걸은 정확한 선이기 때문입니다.

### Cartosketch가 AllTrails에 직접 연결되나요?
아니요. AllTrails에서 GPX를 내보낸 뒤 파일을 Cartosketch에 업로드합니다.

### 지도에 지형이 포함되나요?
네. AI는 예술적 배경을 만들고 경로 선은 업로드한 좌표로 따로 그립니다. 주변 세부 사항은 현실과 다를 수 있습니다.
:::
