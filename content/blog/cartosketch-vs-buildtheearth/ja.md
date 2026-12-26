---
title: Cartosketch と BuildTheEarth：個人用ワールド生成とコミュニティ制作の比較
description: BuildTheEarth は共同で地球を再現する活動への参加や見学に向いています。Cartosketch は自分で選んだ小さな範囲のワールドを生成し、ダウンロードするためのツールです。
category: 比較
date: '2026-07-16'
updated: '2026-10-24'
author: Jack Pan
readingTime: 3 分で読めます
ctaHref: "/dash/chats"
---

BuildTheEarth は共同で地球を再現する活動への参加や見学に向いています。Cartosketch は自分で選んだ小さな範囲のワールドを生成し、ダウンロードするためのツールです。

## BuildTheEarth が向いている用途

[公式プロジェクト](https://buildtheearth.net/) は、コミュニティで地球の 1:1 再現を目指しています。共同制作や地域チームの作品の見学に適し、対象地域の完成状況は活動の進捗によります。

ダウンロードも提供されています。[公式ダウンロードページ](https://buildtheearth.net/download)には支援者向けや地域チームの選択肢があり、[FAQ](https://buildtheearth.net/faq)では全成果を収録した単一のワールドはないと説明しています。利用条件と必要なエディションは各チームで確認してください。

## Cartosketch が向いている用途

小さな場所の生成ワールドが欲しい場合は、チャットを始め、World エディターで場所と範囲を確認し、形式、モード、料金を確定します。精密な 1:1 建築再現の制作依頼ではなく、コミュニティの手作業を置き換えるものでもありません。どちらも個々の建物が現実と完全に一致する保証はありません。

## World の範囲、形式、費用

- **面積：**1 回につき 0.01–1 km²、各辺は最大 1,024 メートル。都市全体ではなく小さな敷地向けです。
- **費用：**現在、この範囲の World 生成は **1 回 1 クレジット**です。失敗またはキャンセルが確認された後、クレジットを返金します。
- **形式：**Java `.zip`、Bedrock `.mcworld`、Luanti `.zip`。Luanti には Mineclonia が必要です。
- **モード：**Objects only は平地に地図上のオブジェクトを配置します。Objects + Terrain はオブジェクトと実際の DEM 標高を組み合わせます。Terrain only は DEM 地形のみで、道路や建物を追加しません。

Cartosketch は AI を使って地図データからワールドを生成します。オブジェクトのあるモードは OpenStreetMap データ（© OpenStreetMap contributors）、地形モードは標高データを使います。**1 ブロックあたり 2 メートル**で表現し、元データの不足やブロックへの近似が再現性を制限します。実データは外観、高さ、形状の完全一致を保証しません。形式変換で素材やブロック状態が簡略化される場合もあります。

所要時間はタスクや待ち行列に左右され、固定時間での完成は保証しません。標高データの対応範囲や高低差の制限で生成できない区域もあります。

上記の公式情報は 2026-10-24 に確認しました。本記事は Cartosketch の開発者が執筆した自社製品との比較です。

## 次のステップ

- [実在の場所から作る Minecraft ワールドについて見る](/real-world-minecraft-generator)
- [ワールドに適した範囲を選ぶ](/guides/choose-the-right-area-for-your-minecraft-world)
- [形式を選んでワールドを取り込む](/guides/minecraft-world-java-vs-bedrock)

[制作チャットを始める](/dash/chats)
