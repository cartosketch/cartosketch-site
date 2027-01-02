---
title: "Minecraft 또는 Luanti로 월드 가져오기"
description: "Java ZIP, Mineclonia용 Luanti 월드, Bedrock용 .mcworld 파일(실험 기능)을 다운로드하고 게임별 저장 폴더를 찾는 방법을 알아보세요."
category: 월드 가이드
date: '2026-07-15'
updated: '2027-01-02'
author: Jack Pan
ctaHref: /dash/worlds/new
coverImage: /content-examples/2026-12/world/lucerne.webp
---

완성된 월드를 열면 기본으로 Java ZIP을 다운로드할 수 있습니다. 다른 형식은 메뉴에서 선택하고 ‘다운로드 준비’를 누르세요. 준비가 끝나면 나중에 돌아와서 받아도 됩니다. 변환 시 크레딧이 추가로 차감되지 않습니다.

[다운로드 형식 선택](#bedrock-luanti)

## Minecraft Java Edition 1.20.4

원본 ZIP을 백업으로 보관하세요. 기존 `Cartosketch` 폴더가 있으면 새 폴더 이름을 바꾸세요. 다른 버전은 복사본으로 시험하세요.

ZIP의 Cartosketch 폴더를 saves 폴더에 풀고 Minecraft Java Edition 1.20.4에서 여세요. 기본값은 크리에이티브 모드이며 생성 전에 서바이벌이나 관전 모드도 선택할 수 있습니다.

**Java:** ZIP을 풀고 `level.dat`와 `region/`이 바로 들어 있는 월드 폴더를 현재 게임 설치의 `saves`에 넣으세요. 기본 경로는 Windows의 `%appdata%\.minecraft\saves`, macOS의 `~/Library/Application Support/minecraft/saves`, Linux의 `~/.minecraft/saves`입니다. 별도 런처는 다른 경로를 사용할 수 있습니다. 싱글플레이를 열고, 월드가 없으면 바깥 폴더를 한 겹 더 복사했는지 확인하세요.

## Bedrock / Luanti

Luanti는 Mineclonia의 크리에이티브 및 서바이벌 모드를 공식 지원합니다. Bedrock 내보내기는 실험 기능으로, 재질과 게임 방식이 Java Edition과 다를 수 있습니다.

이전에 받은 파일은 아래에서 해당 형식의 가져오기 방법을 따라 주세요.

**Luanti:** Mineclonia를 설치하고 ZIP을 푼 뒤 `world.mt`와 `map.sqlite`가 있는 월드 폴더를 Luanti 사용자 데이터의 `worlds/`에 넣으세요. 다시 시작하거나 목록을 새로 고친 뒤 선택합니다. 월드가 없으면 폴더 계층과 데이터 경로를, 게임이 없다는 오류가 나오면 Mineclonia 설치를 확인하세요.

**Bedrock (실험 기능):** Windows에서는 받은 `.mcworld`를 Minecraft로 여세요. 모바일에서는 지원되는 경우 파일 관리자의 연결 앱 또는 공유 기능으로 Minecraft를 선택하세요. 가져오기 완료 후 월드 목록을 확인합니다. 압축 프로그램이 열리면 Minecraft를 앱으로 지정하세요. Java ZIP의 확장자를 바꾸는 것으로는 변환되지 않습니다. 콘솔은 같은 직접 파일 가져오기를 제공하지 않습니다. 지원되는 Windows나 모바일에서 가져온 뒤 Realm으로 전송할 수 있는 경우가 있지만 계정, 구독과 플랫폼 조건을 충족해야 합니다.

- [실제 장소로 Minecraft 월드 만들기](/guides/turn-any-location-into-a-minecraft-world)
- [Minecraft 월드 크기는 어떻게 고를까요?](/guides/choose-the-right-area-for-your-minecraft-world)
