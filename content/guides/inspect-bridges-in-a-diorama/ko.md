---
title: "3D 미니어처에서 다리 아래가 막혀 보이는 이유"
description: "위에서 Ponte Vecchio를 따라 강 수준으로 떨어집니다. 3개의 도시 연구에 따르면 교량 데크, 지지대 및 물이 오해의 소지가 있는 곳이 어디인지 보여줍니다."
category: "관찰 기록"
date: "2026-12-15"
author: "Jack Pan"
readingTime: "읽는 시간 3분"
ctaHref: "/dash/dioramas/new?lat=43.768&lng=11.2531&size=512"
coverImage: "/content-examples/2026-12/diorama/ponte-vecchio-top.jpg"
aiDisclosure: "이러한 보기는 세 가지 실험 모델의 첫 번째 향상된 버전에서 나온 것입니다. 우리는 그 파일에서 새로운 카메라 앵글을 렌더링했습니다. 숫자는 모델 지오메트리만을 설명합니다."
updated: '2026-12-26'
---

:::lead
다리를 가로지르는 경로를 추적할 수 있습니까? 아래로 물이 지나가는 것이 보이시나요? 카메라를 낮출 때까지 같은 질문처럼 들립니다.
:::

이러한 초기 렌더링은 모델을 읽는 방법을 보여줍니다. 자신의 장면을 위해 거리 모퉁이에 256 m를, 주변 블록에 대해 512 m를 사용해 보십시오.

## 피렌체 · 지붕을 따라가다가 물을 따라가십시오

:::image src="/content-examples/2026-12/diorama/ponte-vecchio-top.jpg" alt="아르노를 가로지르는 두 줄의 지붕 사이의 거리" caption="위에서 상점 사이의 경로는 두 은행에 합류합니다. 지붕은 아래쪽을 숨깁니다."
:::

:::image src="/content-examples/2026-12/diorama/ponte-vecchio-side.jpg" alt="물 위의 단단한 갈색 얼굴을 가진 동일한 플로렌스 모델의 낮은 보기" caption="이 쪽에서 긴 벽이 강과 만나는 것처럼 보입니다. 모델은 이 관점에서 독특한 열린 범위를 잃었습니다."
:::

문제의 일부는 매핑된 도로가 물을 건너는 방법입니다. 초기 수출에서 우리는 수위에서 도로 스트립과 융기된 데크를 발견했습니다. 해당 복제본을 제거하면 도움이 되었지만 다른 모양은 여전히 구멍을 채울 수 있습니다. Florence 모델에서 하나의 샘플은 모델 물 위의 **0.41 m** 바로 위의 지오메트리를 적중했습니다.

## 루체른 · 지지대 사이를 살펴보십시오

:::image src="/content-examples/2026-12/diorama/lucerne-side.jpg" alt="일반 일련의 기둥과 어두운 수평 스트립이 있는 지붕이 있는 보도" caption="빨간 지붕 아래를 보세요. 기둥 사이의 먼 둑과 물에 더 가까운 어두운 스트립을 볼 수 있습니다."
:::

우리는 매핑된 횡단의 중간 절반을 따라 5개의 수직 판독값을 취했습니다. 이 루체른 예에서 5개 모두 2.45 m였습니다. 샘플 라인은 그 옆에 연속 스트립을 놓칠 수 있습니다. 옆으로 이동하여 숫자가 무엇인지 확인하십시오.

## 암스테르담 · 오프닝 찾기

:::image src="/content-examples/2026-12/diorama/amsterdam-side.jpg" alt="저 너머로 보이는 보트가 있는 짧은 암스테르담 다리 아래의 개구부" caption="지지대 사이에 틈이 보입니다. 멀리 있는 배는 깊이를 더 쉽게 볼 수 있도록 합니다."
:::

여기에 있는 5개의 샘플은 3.95 m를 읽습니다. 샘플은 한 지점에서 물 위의 첫 번째 표면을 측정합니다. 부두, 보트 또는 장식을 칠 수 있습니다. 그 판독이나 가시적인 격차는 실제 세계 통관을 확립하지 않습니다.

[프레임 가이드](/guides/choose-a-diorama-area)로 시작합니다. 자신의 [워터프론트 미니어처](/dash/dioramas/new?lat=43.768&lng=11.2531&size=512)를 위해 다리 양쪽에 물을 남겨주세요. 위에서 도로를 찾아 카메라를 낮추고 반대편 강둑이 보일 때까지 회전합니다. 프린트에서 횡단을 명확하게 볼 필요가 있는 경우 [Map와 Diorama 비교](/blog/map-art-diorama-comparison).

Map 데이터 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) ODbL에서. [Mapzen 지형 크레딧](https://github.com/tilezen/joerd/blob/master/docs/attribution.md).
