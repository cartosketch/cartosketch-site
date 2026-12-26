---
title: 'Cartosketch와 Midjourney 비교: 지도와 경로 아트에 대한 솔직한 리뷰'
description: Midjourney는 가장 인기 있는 AI 이미지 생성기지만, 당신의 도시 실제 배치나 마라톤 경로를 그릴 수 있을까요? 두
  도구가 지도와 GPS 경로를 다루는 방식을 나란히 비교합니다.
category: 비교 리뷰
date: '2026-05-05'
author: Jack Pan
readingTime: 7분 분량
ctaHref: "/dash/maps/new"
---

:::lead
Midjourney는 가장 감탄하기 쉽고 가장 통제하기 어려운 AI 이미지 생성기입니다. 세 단어와 분위기 하나만으로 캔버스 위 유화 같은 도시를 그려 주지만, 당신의 동네나 마라톤의 정확한 경로를 그려 달라고 하면 이음새가 드러납니다. 이 글은 AI 이미지 도구들이 거의 다루지 못하는 한 가지, 실제 지리를 두고 Cartosketch와 Midjourney를 비교합니다.
:::

:::summary title="요약"
- Midjourney는 텍스트 프롬프트로 멋진 이미지를 만들지만, 실제 지도 화면이나 GPX 파일이라는 개념이 없습니다.
- Cartosketch는 실제 Mapbox 캔버스(장소) 또는 실제 GPX 트랙(경로)에서 출발한 뒤 스타일만 다시 입힙니다. 거리, 해안선, 경로 모양이 정확하게 유지됩니다.
- 상상의 장면과 콘셉트 아트에는 Midjourney를, 실제 장소가 진짜 그 장소여야 한다면 Cartosketch를 사용하세요.
:::

## Midjourney가 강한 영역

Midjourney의 강점은 열린 상상력입니다. 가상의 도시, 꿈같은 풍경, 프레젠테이션용 분위기 컷, 앨범 커버라면 이만한 도구를 찾기 어렵습니다. 모델은 빛, 구도, 회화적 질감에 대한 감각이 뛰어나고 프롬프트에서 이미지까지의 반복이 빠릅니다. 실제 지도와 맞아떨어질 필요가 없는 작업이라면 이 유연함은 진짜 강점입니다.

## 지도에서 무너지는 지점

장소가 실제여야 하는 순간 Midjourney는 구조적인 문제에 부딪힙니다. 지도가 없다는 점입니다. '수채화 센트럴 파크, 위에서 본 시점'이라고 입력하면 공원처럼 읽히는 무언가가 나옵니다. 나무, 산책로, 연못은 있지만 산책로 배치는 만들어 낸 것입니다. Bethesda Terrace는 실제 위치에 없고 Reservoir의 모양도 틀릴 수 있습니다. 이미지 참조(--cref / --sref)는 외형에는 영향을 주지만 배치에는 영향을 주지 않습니다. 모델을 실제 지도 정보에 묶어 두는 방법은 존재하지 않습니다.

Cartosketch는 반대 방향으로 작동합니다. 출발점은 당신이 직접 잡은 Mapbox 화면입니다. Standard 또는 Satellite, 줌·방위·피치 모두 직접 설정한 상태에서 그 화면이 캡처되어 기하학적 기반으로 모델에 전달됩니다. AI는 거기 있는 것을 다시 그릴 뿐, 거리를 새로 만들지 않습니다. 아래 비교는 같은 센트럴 파크 구도에 대해 실제 Mapbox 캡처와 생성 결과를 나란히 보여 줍니다.

:::compare before="/examples/map/styles/oil-painting-central-park-input.png" after="/examples/map/styles/oil-painting-central-park-sketch.jpg" alt="유화 스타일의 뉴욕 센트럴 파크" caption="뉴욕 센트럴 파크 — 왼쪽의 Mapbox 캡처가 기준이고, 외형만 바뀝니다." beforeLabel="Mapbox"
:::

## GPS 경로에서도 마찬가지

경로는 프롬프트 기반 도구에 더 까다롭습니다. 마라톤 경로는 모든 회전, 모든 루프, 모든 왕복 구간이 담긴 구체적인 폴리라인이고 Midjourney에 GPX 파일을 입력할 방법은 없습니다. 기껏해야 '보스턴 시내를 가로지르는 마라톤 경로, 위에서 본 시점, 만화 스타일' 같은 말로 설명하고, 결과물이 실제 뛴 코스와 무관한 곡선이 되어도 받아들여야 합니다.

Cartosketch는 GPX를 직접 받아들입니다. 브라우저가 파일을 해석해 Mapbox 캔버스 위에 실제 트랙을 그리고, 경로·거리·고도가 이미 배치된 그 캔버스가 바로 AI가 다시 그리는 대상이 됩니다. 벽에 걸리는 선은 당신이 실제로 뛴 선입니다.

:::compare before="/examples/route/marathon/input/comic-boston-marathon.png" after="/examples/route/marathon/sketch/comic-boston-marathon.jpg" alt="만화 스타일의 보스턴 마라톤 경로" caption="보스턴 마라톤 — 정확한 GPX 트랙을 만화 스타일로 다시 그렸습니다. 경로 형태는 상상이 아니라 실제입니다." beforeLabel="GPX on Mapbox"
:::

## 스코어카드: 항목별 비교

두 도구는 서로 다른 축에서 강하다 — Cartosketch는 실제 지리와 작업 흐름에서, Midjourney는 열린 이미지 품질에서. 다음은 솔직한 집계다.

:::matrix left="Cartosketch" right="Midjourney"
## 실제 지리
- 실제 거리·해안선 배치 보존 | yes | no
- GPS 경로 가져오기(GPX / FIT) | yes | no
- 경로 통계 오버레이(거리·고도·시간) | yes | no
## 이미지 품질과 창의성
- 열린 창의적 폭 | limited | yes
- 회화적 사실감과 질감 | limited | yes
- 지도 가독성에 맞춘 큐레이션 스타일 | yes | limited
## 출력·인쇄·비용
- 2K 출력 | yes | yes
- 이미지당 요금 없음 | yes | yes
- 유료 요금제에 상업적 이용 포함 | yes | limited
- 낮은 학습 난이도(프롬프트 작성 불필요) | yes | no
:::

## 언제 어떤 도구를 쓸까

:::callout title="간단한 기준"
그림이 실제 장소를 담아야 한다면 — 당신의 도시, 당신의 경로, 결혼식 장소, 결승선 — Cartosketch를 쓰세요. 존재하지 않아도 되는 장소의 느낌만 전달하면 된다면 Midjourney를 쓰세요. 둘은 사실 경쟁자가 아니라 서로 다른 문제를 해결합니다.
:::

## Cartosketch는 어떻게 작동하나

1. 장소를 만들 때: 새 지도를 열고 위치를 검색해 Standard 또는 Satellite에서 구도를 잡습니다.
2. 경로를 만들 때: 새 경로를 열고 GPX 또는 FIT 파일(Strava, Garmin, 또는 공식 코스 파일)을 올립니다.
3. 큐레이션된 스타일 중 하나를 고릅니다 — 수채화, 만화, 수묵, Ligne Claire, Blueprint 등.
4. 생성합니다. 실제 지리는 캔버스 캡처로 잠겨 있고, AI는 거기 있는 것을 다시 그립니다.
5. 최대 2K로 내려받아 인쇄하세요. 상업적 이용은 모든 유료 요금제에 포함됩니다.

## 자주 묻는 질문

:::faq
### 프롬프트만 잘 쓰면 Midjourney가 실제 도시 지도를 그릴 수 있나요?
랜드마크가 대략 맞는 자리에 놓인, 그 도시처럼 읽히는 이미지는 만들 수 있습니다. 그러나 실제 거리 배치는 재현할 수 없습니다. 모델 안에 지도 기반 조건이 없기 때문입니다. Cartosketch는 실제 Mapbox 캡처를 입력으로 사용해 배치를 정확히 유지합니다.

### Midjourney에 GPX 파일을 올릴 수 있나요?
아니요. Midjourney는 텍스트 프롬프트와 이미지 참조만 받습니다. GPX나 FIT 파일이라는 개념이 없습니다. Cartosketch는 둘 다 기본으로 받아들이고, 스타일을 입히기 전에 실제 트랙을 지도 위에 그립니다.

### 벽 장식용 작품에는 어느 쪽이 좋나요?
벽에 무엇을 걸고 싶은지에 따라 다릅니다. 실제 장소 — 동네, 레이스, 신혼여행 해안선 — 라면 Cartosketch가 정답입니다. 순수하게 상상한 장면이라면 Midjourney가 정답입니다.

### Cartosketch는 정말 자체 모델을 돌리나요?
Cartosketch는 내부적으로 Gemini를 사용합니다. 그러나 가치는 그 주변의 파이프라인에 있습니다. Mapbox 캡처, GPX 렌더링, 큐레이션된 스타일 라이브러리, 워터마크, 2K 인쇄 출력입니다. 모델에 직접 접근하는 것만으로는 이 중 어느 것도 얻을 수 없습니다.
:::
