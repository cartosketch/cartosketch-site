---
title: Java・Bedrock・Luanti：形式の選択とワールドの読み込み
description: Java の ZIP、Bedrock の .mcworld、Luanti の ZIP の読み込み方と、バージョンや変換の制約を説明します。
category: ワールドガイド
date: '2026-07-15'
updated: '2026-10-24'
author: Jack Pan
readingTime: 約4分
ctaHref: "/dash/chats"
---

:::lead
Java の ZIP、Bedrock の .mcworld、Luanti の ZIP の読み込み方と、バージョンや変換の制約を説明します。
:::

生成モードによって読み込み方法は変わりません。[新しいチャット](/dash/chats)で生成する前に形式を選んでください。

## 遊ぶゲームに合わせて形式を選ぶ

- **Java → `.zip`**：PC の Minecraft: Java Edition 用。出力対象は **Java 1.20.4** です。
- **Bedrock → `.mcworld`**：Windows やモバイルの Minecraft Bedrock 用。家庭用ゲーム機には別途転送手順が必要です。出力対象は **Bedrock 1.20.50+** です。
- **Luanti → `.zip`**：**Mineclonia をインストールした Luanti** 用で、Minecraft クライアント用ではありません。Creative と Survival に対応し、Spectator には対応しません。

## ダウンロードしたファイルを読み込む

**Java：** ZIP を展開し、`level.dat` と `region/` が直接入っているワールドフォルダーを、使用中のゲームの `saves` に移動します。標準パスは Windows が `%appdata%\.minecraft\saves`、macOS が `~/Library/Application Support/minecraft/saves`、Linux が `~/.minecraft/saves` です。別のランチャーでは専用の保存先を使う場合があります。シングルプレイを開き、表示されなければ外側のフォルダーを余分にコピーしていないか確認します。

**Bedrock：** Windows では `.mcworld` を Minecraft で開きます。モバイルでは、対応していればファイル管理アプリの「開くアプリ」や共有から Minecraft を選びます。読み込み完了後にワールド一覧を確認してください。圧縮ソフトが起動する場合は Minecraft を指定します。Java の ZIP の拡張子を変えても変換にはなりません。家庭用ゲーム機では同じ直接読み込みはできません。対応する Windows・モバイル端末で読み込んだ後、Realm 経由で転送できる場合がありますが、アカウント、契約、プラットフォームの条件に従う必要があります。

**Luanti：** Mineclonia をインストールして ZIP を展開し、`world.mt` と `map.sqlite` が入ったフォルダーを Luanti のユーザーデータ内の `worlds/` に置きます。再起動または一覧更新後に選択します。表示されなければフォルダーの階層とデータ保存先を、ゲーム不足の表示なら Mineclonia の導入を確認してください。

## バージョンの互換性

記載の出力対象は、すべてのゲーム版、端末、Mod 構成での互換性を保証するものではありません。別バージョンで開く前にバックアップしてください。形式間で材質やブロック状態が近似表現になる場合があり、エンティティ、レッドストーン、コンテナーの無損失変換や、別々の生成で同じ結果になることは期待できません。

現在の **0.01–1 km²、各辺最大 1,024 m** の範囲では、形式・モードにかかわらず **1 回の生成につき 2 クレジット** です。新規登録では **1 クレジット** を受け取れます。所要時間は変動し、固定の完了時間は保証しません。失敗またはキャンセルの確定後、差し引かれたクレジットは返還されます。

**関連ガイド**: [実在する小さな場所を遊べる Minecraft ワールドにする方法](/ja/guides/turn-any-location-into-a-minecraft-world) · [Minecraft ワールドに適した範囲を選ぶ](/ja/guides/choose-the-right-area-for-your-minecraft-world)
