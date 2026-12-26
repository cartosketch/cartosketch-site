---
title: 'Java, Bedrock, Luanti: 월드 형식 선택과 가져오기'
description: Java ZIP, Bedrock .mcworld, Luanti ZIP을 가져오는 방법과 버전 및 변환의 한계를 알아보세요.
category: 월드 가이드
date: '2026-07-15'
updated: '2026-10-24'
author: Jack Pan
readingTime: 4분 읽기
ctaHref: "/dash/chats"
---

:::lead
Java ZIP, Bedrock .mcworld, Luanti ZIP을 가져오는 방법과 버전 및 변환의 한계를 알아보세요.
:::

생성 모드는 가져오기 방법을 바꾸지 않습니다. [새 채팅](/dash/chats)에서 생성하기 전에 형식을 선택하세요.

## 실제로 사용하는 게임에 맞춰 선택하기

- **Java → `.zip`**: 데스크톱 Minecraft: Java Edition용이며 내보내기 대상은 **Java 1.20.4**입니다.
- **Bedrock → `.mcworld`**: Windows 또는 모바일 Minecraft Bedrock용입니다. 콘솔은 추가 전송 절차가 필요하며 대상 버전은 **Bedrock 1.20.50+**입니다.
- **Luanti → `.zip`**: **Mineclonia가 설치된 Luanti**용이며 Minecraft 클라이언트용이 아닙니다. Creative와 Survival을 지원하고 Spectator는 지원하지 않습니다.

## 다운로드 파일 가져오기

**Java:** ZIP을 풀고 `level.dat`와 `region/`이 바로 들어 있는 월드 폴더를 현재 게임 설치의 `saves`에 넣으세요. 기본 경로는 Windows의 `%appdata%\.minecraft\saves`, macOS의 `~/Library/Application Support/minecraft/saves`, Linux의 `~/.minecraft/saves`입니다. 별도 런처는 다른 경로를 사용할 수 있습니다. 싱글플레이를 열고, 월드가 없으면 바깥 폴더를 한 겹 더 복사했는지 확인하세요.

**Bedrock:** Windows에서는 받은 `.mcworld`를 Minecraft로 여세요. 모바일에서는 지원되는 경우 파일 관리자의 연결 앱 또는 공유 기능으로 Minecraft를 선택하세요. 가져오기 완료 후 월드 목록을 확인합니다. 압축 프로그램이 열리면 Minecraft를 앱으로 지정하세요. Java ZIP의 확장자를 바꾸는 것으로는 변환되지 않습니다. 콘솔은 같은 직접 파일 가져오기를 제공하지 않습니다. 지원되는 Windows나 모바일에서 가져온 뒤 Realm으로 전송할 수 있는 경우가 있지만 계정, 구독과 플랫폼 조건을 충족해야 합니다.

**Luanti:** Mineclonia를 설치하고 ZIP을 푼 뒤 `world.mt`와 `map.sqlite`가 있는 월드 폴더를 Luanti 사용자 데이터의 `worlds/`에 넣으세요. 다시 시작하거나 목록을 새로 고친 뒤 선택합니다. 월드가 없으면 폴더 계층과 데이터 경로를, 게임이 없다는 오류가 나오면 Mineclonia 설치를 확인하세요.

## 버전 호환성

표시된 내보내기 대상은 모든 게임 버전, 기기 또는 모드팩과의 호환성 보장이 아닙니다. 다른 버전에서 열기 전에 백업하세요. 형식 간에 재질이나 블록 상태가 유사한 표현으로 대체될 수 있습니다. 엔티티, 레드스톤, 컨테이너의 무손실 변환이나 별도 생성에서 동일한 결과를 기대하지 마세요.

현재 **0.01–1 km², 각 변 최대 1,024 m** 범위에서는 형식과 모드에 관계없이 **생성 1회당 2크레딧**입니다.

**관련 가이드**: [작은 실제 장소를 플레이 가능한 Minecraft 월드로 만들기](/ko/guides/turn-any-location-into-a-minecraft-world) · [Minecraft 월드에 알맞은 영역 고르기](/ko/guides/choose-the-right-area-for-your-minecraft-world)
