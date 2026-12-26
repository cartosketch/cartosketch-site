---
title: 'Cartosketch vs. MapSmith: 같은 Arnis 기반, Cartosketch가 더 나은 선택인 이유'
description: 'MapSmith와 Cartosketch는 모두 오픈 소스 Arnis 엔진을 기반으로 실제 지도에서 Minecraft 월드를 생성합니다. 기능, 전달 방식, 가격에서는 Cartosketch가 더 앞섭니다.'
category: 비교
date: '2026-07-16'
author: Jack Pan
readingTime: 7분 읽기
ctaHref: "/dash/worlds/new"
---

:::lead
설치 없이 실제 동네를 Minecraft에 넣고 싶다면 브라우저에서 사용할 수 있는 MapSmith와 Cartosketch를 발견하게 될 것입니다. 내부 구조는 예상보다 비슷합니다. 두 서비스 모두 오픈 소스 Arnis 프로젝트를 사용합니다. 실제 차이는 제품에 있습니다. 기능, 가격, 전달 방식, 그리고 계정으로 할 수 있는 일이 다릅니다. 호스팅 서비스를 선택한다면 Cartosketch가 더 완전하고 경제적인 선택입니다.
:::

:::callout title="출처 및 검토일"
MapSmith 정보는 2026년 7월 16일 [공식 제품 페이지](https://arnismc.com/mapsmith/)를 기준으로 확인했습니다. 공통 엔진은 GitHub의 오픈 소스 [Arnis 프로젝트](https://github.com/louis-e/arnis)입니다. Cartosketch 기능은 [실제 장소 Minecraft 생성기](/real-world-minecraft-generator)에서 확인할 수 있습니다. 이 글은 후원 콘텐츠가 아니며 가격은 변경될 수 있습니다.
:::

:::summary title="요약"
- 두 도구 모두 브라우저에서 실제 OpenStreetMap 데이터를 플레이 가능한 Minecraft 월드로 변환하며 같은 오픈 소스 기반인 Arnis를 사용합니다.
- **MapSmith**는 면적 구간별로 월드를 개별 판매하고, 동네 크기는 €3부터 시작하며 다운로드 링크를 이메일로 보냅니다.
- **Cartosketch**는 지원 범위 0.01–1 km²의 월드마다 고정 1크레딧을 사용합니다($5 크레딧 팩 기준 약 $1). 상태·미리보기·다운로드를 대시보드에서 처리합니다.
- Cartosketch는 **Luanti(Mineclonia)**도 지원하며 크레딧을 지도 아트와 GPS 경로 아트에도 사용할 수 있습니다.
:::

*Cartosketch의 Minecraft 월드는 OpenStreetMap 데이터(데이터 © OpenStreetMap contributors)와 Arnis 기반 엔진으로 생성됩니다. 두 도구 모두 Mojang 또는 Microsoft와 제휴하지 않습니다.*

## 공통 기반

두 제품 모두 OpenStreetMap의 도로, 건물, 공원, 강, 고도 정보를 Minecraft 블록으로 변환하는 오픈 소스 Rust 생성기 Arnis를 사용합니다. MapSmith는 Arnis 생태계에서 만들어졌고, Cartosketch는 서버에서 자체 엔진 포크를 실행합니다. 그래서 실제 영역을 선택하고 Objects + Terrain, Objects only 또는 Terrain only를 고른 뒤 게임 모드와 시간을 설정하는 기본 흐름은 비슷합니다.

두 서비스에는 같은 한계도 있습니다. 세부 수준은 OpenStreetMap에 해당 지역이 얼마나 잘 기록되어 있는지에 따라 달라집니다. 데이터가 풍부한 도시는 양쪽 모두 충실하지만, 지도 정보가 적은 시골 계곡은 주로 지형으로 생성됩니다. MapSmith가 더 발전된 지도 변환 기술을 제공하는 것은 아니며, 차이는 제품 계층에 있습니다.

## 비교

:::matrix left="Cartosketch" right="MapSmith"
- 브라우저에서 실행, 설치 불필요 | yes | yes
- OSM 기반 실제 도로·건물·지형 | yes | yes
- Java Edition 출력 | yes | yes
- Bedrock(.mcworld) 출력 | yes | yes
- Luanti(Mineclonia) 출력 | yes | no
- Objects / Terrain 모드 | yes | yes
- 게임 모드 및 시간 설정 | yes | yes
- 대시보드 즉시 다운로드 | yes | limited
- 스폰 지점 선택 가능 | yes | limited
- 가입 시 무료 크레딧 | yes | no
- 지도·경로 아트와 크레딧 공유 | yes | no
:::

**가격.** MapSmith는 동네 €3, 지구 €5, 도심 €10, 도시 €15, 대도시권 €25입니다. Cartosketch는 월드마다 고정 1크레딧이며 $5 크레딧 팩 기준 약 $1입니다. 생성 실패는 자동 환불됩니다.

**전달 방식.** MapSmith는 이메일로 다운로드 링크를 보냅니다. Cartosketch는 대시보드에서 실시간 상태와 워터마크 미리보기를 확인하고 즉시 아카이브를 다운로드할 수 있으며, 월드는 라이브러리에서 다시 받을 수 있습니다.

**형식.** 두 제품 모두 Java와 Bedrock을 지원합니다. Cartosketch는 [Luanti](https://www.luanti.org/)의 Mineclonia 월드도 생성합니다.

## Cartosketch를 선택해야 하는 이유

같은 Arnis 기반이라도 제품으로서는 Cartosketch가 더 많은 가치를 제공합니다.

- **기능이 더 많습니다.** Java, Bedrock, Luanti, 선택 가능한 스폰 지점, 세 가지 생성 모드, 게임 모드와 시간 설정을 지원합니다.
- **전달이 더 편리합니다.** 실시간 상태, 미리보기, 즉시 다운로드, 라이브러리 재다운로드를 제공하므로 이메일을 기다릴 필요가 없습니다.
- **첫 사용 비용이 낮습니다.** Cartosketch 월드는 고정 1크레딧으로 $5 크레딧 팩 기준 약 $1이지만 MapSmith는 €3부터 시작합니다.
- **가격이 단순합니다.** 면적 구간 없이 월드마다 고정 1크레딧이므로 영역과 설정을 바꿔 다시 시도하기 쉽습니다.
- **크레딧 활용 범위가 넓습니다.** AI 지도 아트와 GPS 경로 아트에도 사용할 수 있습니다.

[단계별 가이드](/guides/turn-any-location-into-a-minecraft-world)와 [Java vs. Bedrock](/guides/minecraft-world-java-vs-bedrock)를 확인해 보세요.

## 자주 묻는 질문

:::faq
### 두 도구가 만드는 월드는 다른가요?
둘 다 OpenStreetMap과 Arnis 기반 엔진을 사용하므로 도로, 건물, 지형은 같은 범주의 결과입니다. 차이는 엔진 버전과 제품 설정에서 발생합니다.

### 어느 쪽이 더 저렴한가요?
Cartosketch의 가치가 더 높습니다. 월드 크기와 관계없이 고정 1크레딧이며($5 크레딧 팩 기준 약 $1), 같은 크레딧을 지도·경로 아트에도 쓸 수 있습니다. MapSmith는 €3부터 시작하며 고정 면적 구간을 사용합니다.

### 둘 다 설치 없이 사용할 수 있나요?
네. 둘 다 브라우저 호스팅 서비스이며, 기반 Arnis 프로젝트는 오픈 소스라 직접 실행할 수도 있습니다.

### 실패한 생성은 환불되나요?
네. 생성에 사용한 동일한 크레딧 잔액으로 자동 환불됩니다.

### 둘 다 Arnis 기반이라면 왜 MapSmith를 선택하지 않나요?
같은 엔진을 쓴다고 같은 제품은 아닙니다. Cartosketch는 Luanti, 면적 기반 가격, 대시보드 미리보기, 즉시 다운로드, 라이브러리, 지도·경로 아트와 공유되는 크레딧을 제공합니다. 대부분의 사용자에게 더 완전하고 경제적인 선택입니다.
:::
