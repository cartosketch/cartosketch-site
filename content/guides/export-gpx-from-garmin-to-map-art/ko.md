---
title: Garmin GPX를 내보내 지도 아트로 만드는 방법
description: Garmin Connect에서 달리기, 라이딩, 하이킹, 레이스 경로를 내보낸 뒤 Cartosketch로 정확한 GPX 트랙을 인쇄용 AI 경로 아트로 만듭니다.
category: 경로 가이드
date: '2026-06-29'
updated: '2026-12-26'
author: Jack Pan
readingTime: 6분 읽기
ctaHref: "/dash/routes/new"
---

:::lead
Garmin에는 이미 기억하고 싶은 경로가 있습니다. 완주한 마라톤, 훈련한 업힐, 계속 이야기하게 되는 라이딩까지요. GPX를 내보내 Cartosketch에 업로드하면 그 정확한 선이 액자에 넣을 수 있는 경로 포스터가 됩니다.
:::

:::summary title="빠른 흐름"
- 웹 Garmin Connect에서 활동을 엽니다.
- 활동 또는 코스를 GPX 파일로 내보냅니다.
- [Route](/dash/routes/new) · GPX / FIT
:::

## 1. Garmin Connect에서 GPX 내보내기

가장 안정적인 방법은 웹 Garmin Connect를 사용하는 것입니다. 보존하려는 활동이나 코스를 열고, 내보내기 또는 설정 메뉴에서 GPX 옵션을 선택합니다. Garmin 인터페이스는 시간이 지나며 바뀔 수 있으니 메뉴 이름은 유연하게 보세요. 필요한 파일은 `.gpx`로 끝납니다.

Garmin이 여러 형식을 제공한다면 Cartosketch에는 GPX를 선택하세요. FIT도 지원하지만 GPX가 확인, 공유, 보관에 더 쉽습니다.

## 2. 업로드 전에 파일 확인하기

GPX는 벽에 걸고 싶은 경로를 나타내야 합니다. 깔끔한 레이스나 라이딩 파일은 보통 그대로 좋습니다. 활동에 워밍업 랩, 잘못된 GPS 포인트, 결승 후 긴 도보 구간이 있다면 내보내기 전에 경로 편집기에서 잘라내세요.

선물 포스터라면 공식 레이스 코스 GPX나 완주한 사람의 깨끗한 활동 파일이 좋은 출처입니다.

## 3. Cartosketch에 업로드하기

1. Route에서 최대 25MB의 GPX 또는 FIT를 가져오세요. 저장 후 Adjust map에서 경로를 확인하세요. 선은 좌표를 따릅니다. 경기 기록은 별도로 추가하세요.
2. Artwork에서 스타일과 해상도를 선택하고 Generate의 비용을 확인하세요. 지명과 건물은 원본 지도와 다를 수 있습니다.
3. 버전을 고르고 Edit selected version에 변경할 내용을 입력한 뒤 Edit의 비용을 확인하세요. 이전 버전은 Make current로 복원하세요.

:::image src="/content-examples/2026-12/studio/route.png" alt="Route · GPX · Save project" size="compact"
:::

Cartosketch는 GPX 또는 FIT 좌표에서 경로를 별도의 결정적 레이어로 그려 AI가 만든 예술적 배경 지도 위에 합성합니다. AI가 경로 선을 다시 그리거나 만들어 내지 않습니다. 원본의 GPS 오차는 여전히 영향을 주며, 배경의 도로, 지형과 해안선은 현실과 다를 수 있습니다. 내비게이션용 지도가 아닙니다.

:::compare before="/examples/route/marathon/input/blueprint-nyc-marathon.png" after="/examples/route/marathon/sketch/blueprint-nyc-marathon.jpg" alt="블루프린트 스타일의 뉴욕 시티 마라톤 경로" caption="GPX 경로가 blueprint 스타일 포스터가 되며 경로 기하학은 고정됩니다." beforeLabel="GPX on Mapbox"
:::

## 4. 알맞은 스타일 선택하기

- Watercolor: 선물, 여행 기억, 부드러운 벽면 아트에 적합합니다.
- Blueprint: 마라톤 코스, 기술적인 경로 포스터, 도시 레이스에 적합합니다.
- Vintage Map: 장거리 라이딩, 해안 경로, 클래식 탐험 분위기에 적합합니다.
- Comic: 강한 대비의 포스터와 소셜 공유에 적합합니다.

경로는 그대로입니다. 스타일이 분위기를 바꿉니다.

## 5. 다운로드하고 인쇄하기

무료 계정은 1크레딧으로 1K를 생성하고 일반 비율 열 가지를 모두 선택할 수 있습니다. 활성 Plus/Pro 구독 또는 양수의 pack 크레딧 잔액이 있으면 더 높은 품질의 이미지 모델과 1K/2K 생성을 이용할 수 있으며 비용은 각각 1/2크레딧입니다. 모든 해상도에서 같은 열 가지 비율을 제공합니다: 1:1, 2:3, 3:2, 3:4, 4:3, 4:5, 5:4, 9:16, 16:9, 21:9.

무료 다운로드는 워터마크가 있는 JPEG입니다. 워터마크 없는 다운로드 권한이 있으면 원본 PNG를 받을 수 있습니다. pack 크레딧으로 이미 잠금 해제한 버전은 잔액을 모두 사용한 뒤에도 해당 권한이 유지됩니다.

인쇄 크기는 다운로드한 파일의 실제 픽셀 수와 인쇄소의 목표 PPI로 계산하세요. 각 변의 길이는 픽셀 ÷ PPI × 2.54cm입니다. 예를 들어 2048픽셀을 300 PPI로 인쇄하면 약 17.3cm입니다. “2K”만으로 A3 인쇄가 보장되지는 않습니다. 자르기, 여백, 감상 거리를 고려하고 시험 인쇄를 확인하세요.

## 자주 묻는 질문

:::faq
### Garmin에서는 GPX와 FIT 중 무엇을 내보내야 하나요?
가능하면 GPX를 사용하세요. Cartosketch는 GPX와 FIT를 지원하지만 GPX가 미리보기, 보관, 도구 간 이동에 더 쉽습니다.

### 계획 경로 대신 Garmin 레이스 활동을 사용할 수 있나요?
네. 완료된 활동은 실제로 달리거나 탄 정확한 선이므로 가장 좋은 출처인 경우가 많습니다. 내보내기 전에 잘못된 GPS 포인트만 정리하세요.

### Cartosketch가 경로 모양을 바꾸나요?
선은 파일의 좌표를 따르며 GPS 오차도 반영합니다. 인쇄 전에 예술적 배경과의 위치 관계를 확인하세요.
:::
