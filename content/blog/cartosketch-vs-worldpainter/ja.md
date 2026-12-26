---
title: Cartosketch と WorldPainter：実在の場所から生成するか、地形を自分で設計するか
description: Cartosketch は小さな実在の場所から遊べるワールドを生成します。WorldPainter はデスクトップで自分の手で地形を設計したい場合に適しています。
category: 比較
date: '2026-07-16'
updated: '2026-10-24'
author: Jack Pan
readingTime: 3 分で読めます
ctaHref: "/dash/chats"
---

Cartosketch は小さな実在の場所から遊べるワールドを生成します。WorldPainter はデスクトップで自分の手で地形を設計したい場合に適しています。

## WorldPainter が向いている用途

[WorldPainter](https://www.worldpainter.net/) は Minecraft Java Edition 向けの無料・オープンソースの地形生成ツールです。ブラシやレイヤーで独自の景観を作れます。

あらゆる保存データを編集する汎用ツールではありません。[公式 FAQ](https://www.worldpainter.net/trac/wiki/FAQ) は Import/Merge の対応範囲が限られ、結合で建物が損なわれる可能性を説明しています。Cartosketch のワールドを無損失で編集・保存できるとは限りません。バックアップを使い、バージョンの互換性を確認してください。

## Cartosketch が向いている用途

小さな実在の場所を出発点にしたい場合は、チャットで場所を伝え、World エディターで範囲を確認し、形式とモードを選んで料金を確認します。ダウンロード後に遊ぶには、対応するゲームが必要です。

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
