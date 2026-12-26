---
title: 'Cartosketch vs. MapSmith：同じ Arnis 基盤でも、Cartosketch を選ぶ理由'
description: 'MapSmith と Cartosketch は、どちらもオープンソースの Arnis を基盤に、実際の地図データから Minecraft ワールドを生成します。機能、配信、価格では Cartosketch が優れています。'
category: 比較
date: '2026-07-16'
author: Jack Pan
readingTime: 7 分で読めます
ctaHref: "/dash/worlds/new"
---

:::lead
何もインストールせずに実際の街を Minecraft に再現したいなら、ブラウザで使える MapSmith と Cartosketch が見つかるでしょう。内部の仕組みは想像以上に近く、どちらもオープンソースの Arnis プロジェクトを利用しています。本当の違いは、機能、料金、配信方法、そしてアカウントでできることです。ホスティングサービスを選ぶなら、より完全でお得なのは Cartosketch です。
:::

:::callout title="出典と確認日"
MapSmith の情報は 2026 年 7 月 16 日に[公式ページ](https://arnismc.com/mapsmith/)で確認しました。共通のエンジンは GitHub の[オープンソース Arnis プロジェクト](https://github.com/louis-e/arnis)です。Cartosketch の機能は[実在する場所の Minecraft ジェネレーター](/real-world-minecraft-generator)で確認できます。本記事はスポンサー記事ではなく、料金は変更される可能性があります。
:::

:::summary title="要点"
- どちらもブラウザ上で OpenStreetMap の実データを Minecraft のワールドに変換し、同じオープンソース基盤 Arnis を使います。
- **MapSmith** は面積ごとの料金でワールドを 1 件ずつ販売し、ダウンロードリンクをメールで送ります。
- **Cartosketch** は対応範囲 0.01–1 km² のワールド 1 つにつき一律 1 クレジット（5 ドルのクレジットパックで約 2 ドル）。状態、プレビュー、ダウンロードをダッシュボードで確認できます。
- Cartosketch は **Luanti（Mineclonia）** にも対応し、クレジットを地図アートや GPS ルートアートにも使えます。
:::

*Cartosketch の Minecraft ワールドは OpenStreetMap データ（データ © OpenStreetMap contributors）と Arnis ベースのエンジンから生成されます。どちらも Mojang または Microsoft とは提携していません。*

## 共通する基盤

両製品は Arnis を利用しています。Arnis は OpenStreetMap の道路、建物、公園、川、高低差を Minecraft のブロックに変換するオープンソースの Rust ジェネレーターです。MapSmith は Arnis エコシステムから生まれ、Cartosketch はサーバー側で独自のフォークを動かしています。そのため、実在する範囲を選び、Objects + Terrain、Objects only、Terrain only のいずれかを選択し、ゲームモードと時間帯を指定するという基本操作は似ています。

両者には同じ制限もあります。詳細さは OpenStreetMap の情報量に左右されます。データの多い都市はどちらでも忠実に再現されますが、情報の少ない地方の谷では主に地形になります。MapSmith がより高度な地図変換技術を提供しているわけではなく、違いは製品レイヤーにあります。

## 比較

:::matrix left="Cartosketch" right="MapSmith"
- ブラウザで動作、インストール不要 | yes | yes
- OSM の実際の道路、建物、地形 | yes | yes
- Java Edition 出力 | yes | yes
- Bedrock（.mcworld）出力 | yes | yes
- Luanti（Mineclonia）出力 | yes | no
- Objects / Terrain モード | yes | yes
- ゲームモードと時間帯 | yes | yes
- ダッシュボードから即時ダウンロード | yes | limited
- スポーン地点を任意指定 | yes | limited
- 登録時の無料クレジット | yes | no
- 地図・ルートアートとクレジットを共有 | yes | no
:::

**料金。** MapSmith は街区 3 ユーロ、地区 5 ユーロ、市中心部 10 ユーロ、都市 15 ユーロ、都市圏 25 ユーロです。Cartosketch はワールド 1 つにつき一律 1 クレジットで、5 ドルのクレジットパックで約 2 ドルです。生成に失敗した場合は自動返金されます。

**配信。** MapSmith はメールでリンクを送ります。Cartosketch はダッシュボードで状態を確認し、透かし入りの俯瞰プレビューを見て、そのままダウンロードできます。ワールドはライブラリから再ダウンロードできます。

**形式。** どちらも Java と Bedrock に対応します。Cartosketch は [Luanti](https://www.luanti.org/) の Mineclonia ワールドも生成します。

## Cartosketch を選ぶ理由

同じ Arnis を基盤にしていても、製品としては Cartosketch の方が充実しています。

- **機能が多い。** Java、Bedrock、Luanti、任意のスポーン地点、3 つの生成モード、ゲームモードと時間帯の設定に対応。
- **受け取りがスムーズ。** ライブ状態、プレビュー、即時ダウンロード、ライブラリからの再取得が可能で、メールを待つ必要がありません。
- **初回コストが低い。** Cartosketch のワールドは一律 1 クレジットで、5 ドルのクレジットパックなら約 2 ドルです。MapSmith は 3 ユーロからです。
- **料金がシンプル。** 面積帯ではなく一律 1 クレジットなので、範囲や設定を変えて気軽に再生成できます。
- **クレジットの用途が広い。** AI 地図アートや GPS ルートアートにも利用できます。

[詳しい手順](/guides/turn-any-location-into-a-minecraft-world)と、形式選びの [Java vs. Bedrock](/guides/minecraft-world-java-vs-bedrock)も確認してください。

## よくある質問

:::faq
### 生成されるワールドは違いますか？
どちらも OpenStreetMap と Arnis ベースのエンジンを使うため、道路、建物、地形は同じ種類の出力です。違いはエンジンのバージョンや製品設定によるものです。

### どちらが安いですか？
Cartosketch の方が価値があります。ワールドは大きさにかかわらず一律 1 クレジット（5 ドルのクレジットパックで約 2 ドル）で、同じクレジットを地図・ルートアートにも使えます。MapSmith は 3 ユーロからで、固定の面積帯を使います。

### どちらもインストール不要ですか？
はい。どちらもブラウザのホスティングサービスです。基盤の Arnis はオープンソースなので、自分で実行することもできます。

### 失敗した生成は返金されますか？
はい。生成に使った同じクレジット残高へ自動的に返金されます。

### 同じ Arnis なら、なぜ MapSmith を選ばないのですか？
同じエンジンでも同じ製品とは限りません。Cartosketch は Luanti、面積ベースの料金、ダッシュボードのプレビュー、即時ダウンロード、ライブラリ、地図・ルートアートと共有できるクレジットを提供します。多くのユーザーにとって、より完全でお得な選択です。
:::
