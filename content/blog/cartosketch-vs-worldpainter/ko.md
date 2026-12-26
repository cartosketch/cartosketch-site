---
title: 'Cartosketch vs. WorldPainter: 실제 장소 생성과 직접 지형 설계'
description: Cartosketch는 작은 실제 장소에서 플레이 가능한 월드를 생성합니다. WorldPainter는 데스크톱에서 지형을 직접
  설계하려는 제작자에게 적합합니다.
category: 비교
date: '2026-07-16'
updated: '2026-10-24'
author: Jack Pan
readingTime: 3분 읽기
ctaHref: "/dash/chats"
---

Cartosketch는 작은 실제 장소에서 플레이 가능한 월드를 생성합니다. WorldPainter는 데스크톱에서 지형을 직접 설계하려는 제작자에게 적합합니다.

## WorldPainter가 적합한 경우

[WorldPainter](https://www.worldpainter.net/)는 Minecraft Java Edition용 무료 오픈 소스 지형 생성기입니다. 브러시와 레이어로 원하는 풍경을 직접 만들 수 있습니다.

모든 저장 파일을 다루는 범용 편집기는 아닙니다. [공식 FAQ](https://www.worldpainter.net/trac/wiki/FAQ)는 제한적인 Import/Merge 지원과 병합 시 건축물이 손상될 가능성을 설명합니다. Cartosketch 월드를 손실 없이 편집하고 다시 저장할 수 있다고 가정하지 마세요. 백업을 사용하고 버전 호환성을 확인해야 합니다.

## Cartosketch가 적합한 경우

작은 실제 장소를 출발점으로 삼으려면 대화에서 장소를 지정하고 World 편집기에서 영역을 검토한 뒤 형식, 모드와 비용을 확인하세요. 다운로드한 월드를 플레이하려면 해당 게임이 필요합니다.

## World의 범위, 다운로드와 비용

- **면적:** 생성당 0.01–1 km², 각 변은 최대 1,024미터입니다. 도시 전체가 아닌 작은 장소에 맞습니다.
- **비용:** 현재 이 범위에서 **World 생성당 1 크레딧**입니다. 실패 또는 취소가 확인되면 크레딧이 환불됩니다.
- **형식:** Java `.zip`, Bedrock `.mcworld`, Luanti `.zip`. Luanti에는 Mineclonia가 필요합니다.
- **모드:** Objects only는 평지에 지도 객체를 배치하고, Objects + Terrain은 객체와 실제 DEM 고도를 결합하며, Terrain only는 도로나 건물 없이 DEM 지형만 만듭니다.

Cartosketch는 AI로 지도 데이터를 바탕으로 월드를 생성합니다. 객체 모드는 OpenStreetMap 데이터(© OpenStreetMap contributors), 지형 모드는 고도 데이터를 사용합니다. **블록당 2미터**이며 원본 데이터 누락과 블록 근사 표현으로 재현에 한계가 있습니다. 실제 입력이 정확한 외관, 높이, 형태를 보장하지 않습니다. 형식 변환에서 재질이나 블록 상태가 단순화될 수도 있습니다.

소요 시간은 작업과 대기열에 따라 달라지며 고정 완료 시간을 약속하지 않습니다. 지형 데이터 범위와 고도차 제한으로 일부 영역은 생성할 수 없습니다.

위 공식 출처는 2026-10-24에 확인했습니다. 이 비교는 Cartosketch 제작자가 자사 제품에 관해 작성했습니다.

## 다음 단계

- [실제 장소의 Minecraft 월드 생성 알아보기](/real-world-minecraft-generator)
- [월드에 적합한 영역 선택하기](/guides/choose-the-right-area-for-your-minecraft-world)
- [형식 선택 및 월드 가져오기](/guides/minecraft-world-java-vs-bedrock)

[제작 대화 시작하기](/dash/chats)
