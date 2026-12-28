---
title: "AIチャットで地図やルートイラスト、ワールドを作る"
description: "場所を説明するか、GPS トラックをアップロードし、提案された設定と価格を確認して、最初の Cartosketch アートワークまたはプレイ可能な世界を作成します。"
category: "はじめに"
date: '2026-10-24'
author: Jack Pan
readingTime: "読了時間 約5分"
ctaHref: "/dash/chats"
updated: '2026-12-26'
---

:::lead
場所で地図を開始し、記録されたトラックを使用してルート、またはランドマークのある世界を開始します。 クレジットを使う前に、エディターでビューを確認してください。
:::

## 結果を選択します

| あなたが欲しい | お願いします | 何を提供するか |
| --- | --- | --- |
| 場所のデジタル イラストレーション | Map アートワーク | ランドマークまたは住所に加えて、その都市と国 |
| ラン、ライド、ハイキングのアートワーク | Route アートワーク | GPX または FIT ファイル |
| ローテーションまたはダウンロードする 3D モデル | Diorama | 通りまたはランドマークとその都市 |
| プレイ可能なセーブ | World | ランドマークまたはストリートに加えて、その都市と国 |

Minecraft スタイルの写真は Map アートワークです。 World V3 は、クリエイティブ モードで Minecraft Java Edition 1.20.4 のプレイ可能なセーブを作成します。 その違いが重要な場合は、最初のメッセージで「Playable World」または「2D アートワーク」と言ってください。

## 作成チャットを開始します

1. [New](/dash/chats)を開きます。 **Map** を選択して、ランドマークと都市を入力するか、**Route** を入力して、GPX または FIT ファイル (最大 25 MB) をインポートします。
2. リクエストを送信してください。 エディタでプロジェクトを確認してください。 ビューを調整し、マップのエッジ、スタイル、解像度を確認します。
3. **Generate** で価格を確認してください。 **World** の場合、**Review world** を使用し、世界に名前を付け、**Create world** を選択する前にサイズを確認してください。

:::image src="/content-examples/2026-12/studio/route.png" alt="Route · GPX" size="compact" caption="GPX のサンプル。 保存する前に行を確認してください。"
:::

## 確認する前に何を確認する必要がありますか

Map および Route アートワークの場合、最初にスタイルと構成を選択します。 フリーアクセスは 1K で生成されます。 Plus/Pro または残りのクレジット パックの残高が 2K のロックを解除します。 1K と 2K は、画像生成が成功するごとにそれぞれ 1 クレジットと 2 クレジットの費用がかかります。 すべてのアカウントは、サポートされている通常の縦横比を選択できます。

[Diorama](/guides/create-a-3d-city-diorama)の場合は、ストリートの 3D モデルを依頼してください。 マップをパンして、モデル全体をフレーム化します。 5 クレジットは 256 × 256 m、8 クレジットの場合は 512 × 512 m を選択します。 引用符は無料です。 配達時にのみ支払います。 手続き型モデリングと Astra の価格は同じです。

World V3 の場合は、マップをパンして自分の位置をフレームにします。 あなたが見る地図全体があなたの世界になります。 **256 × 256 m** 世界の費用は **5 クレジット** です。 周辺の通りをさらに含めるには、**8 クレジット** で **512 × 512 m** を選択してください。 サイズを変更した後、もう一度ビューを確認してください。

新しいアカウントは 1 クレジットを受け取ります。 特定のタスクの表示された見積と残高を確認します。 画像と世界は、配信が成功した場合にのみ課金されます。 失敗またはキャンセルされた World ビルドの費用はかかりません。

## エディタを開くタイミング

GeoJSON レイヤーを追加するには、 [Map](/dash/maps/new) を直接開き、最大 1 MB のファイルで **Import GeoJSON** を使用します。

[Map または Route の図を編集する](/guides/edit-map-art-with-ai-chat) · バージョンを選択し、Edit selected version で 1 つの変更を説明し、編集時のコストを確認します。 Make current を使用して、以前の結果を復元します。

## 待ってダウンロードしています

プロジェクトの進捗状況を確認してください。 配達がクレジットを待っている場合は、24 時間以内にチャージして **Settle** を選択します。

無料の画像ダウンロードは、ウォーターマークの JPEG です。 有料アクセスまたは既存のクリーン ダウンロード権限により、元の PNG が提供されます。

世界の準備が整ったら、3D でサーフェスをプレビューし、**Download ZIP** を選択します。 `Cartosketch` フォルダを Minecraft Java Edition `saves` フォルダに抽出し、シングルプレイヤーで開きます。

**古いセーブのインポート**

World V3 は、Java Edition セーブのみを作成します。 古い Bedrock `.mcworld` ファイルまたは Luanti ZIP をお持ちの場合は、ゲームの手順について [インポート ガイド](/guides/minecraft-world-java-vs-bedrock#bedrock-luanti) を開きます。

## [生成] で価格を確認します

:::image src="/content-examples/2026-12/studio/map.png" alt="Map · 水彩 · 1K" size="compact" caption="残高の例"
:::

## Route アートワーク: 既存の例

ソース マップと完成したルート図により、Route オプションの認識が容易になります。 この NYC マラソンの例は、Garmin Guide にすでに掲載されています。 新しいアップロードやチャット編集のデモではありません。

:::compare before="/examples/route/marathon/input/blueprint-nyc-marathon.png" after="/examples/route/marathon/sketch/blueprint-nyc-marathon.jpg" alt="NYC マラソン — 既存のルート マップとブループリントのアートワークの例。" caption="NYC マラソン — 既存のルート マップとブループリントのアートワークの例。" beforeLabel="GPX / Mapbox"
:::

[マラソンガイド](/guides/turn-your-marathon-gpx-into-wall-art)または[ガーミンエクスポートガイド](/guides/export-gpx-from-garmin-to-map-art)に従って、[印刷サイズ設定](/guides/choose-map-art-resolution-for-printing)をチェックしてください。

:::faq
### トラックをアップロードする代わりに、Strava リンクを貼り付けることができますか?
このフローでは、GPX または FIT ファイルをエクスポートしてアップロードします。 ルート座標は、指定したファイルから取得されます。

### なぜチャットはより具体的な場所を求めたのですか?
いくつかの場所が名前を共有する場合があります。 都市と国を追加し、地図上で一致を確認します。 World の場合、出発点としてランドマークまたは交差点を試してください。

### 試すには購読する必要がありますか?
いいえ。サインアップ クレジットは 1K イメージをカバーしています。 World には少なくとも 5 クレジットが必要です。 1 回限りのクレジット パックを購入するか、購読することができます。 [価格設定](/pricing)を参照してください。
:::

[のランドマーク アートワーク](/guides/famous-landmarks-as-map-art)、 [マラソン ルート](/guides/turn-your-marathon-gpx-into-wall-art)、または [の最初の World](/guides/turn-any-location-into-a-minecraft-world) に進みます。 ギフトについては、 [パーソナル マップ ギフト](/use-cases/custom-map-gifts) を参照してください。
