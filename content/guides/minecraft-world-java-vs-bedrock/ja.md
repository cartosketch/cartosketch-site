---
title: "Minecraft や Luanti にワールドを取り込む方法"
description: "Java 版の ZIP、Mineclonia 用の Luanti ワールド、Bedrock 版の .mcworld（試験版）をダウンロードし、各ゲームに取り込む手順を紹介します。"
category: ワールドガイド
date: '2026-07-15'
updated: '2027-01-02'
author: Jack Pan
ctaHref: /dash/worlds/new
coverImage: /content-examples/2026-12/world/lucerne.webp
---

完成したワールドを開くと、標準で Java 版の ZIP をダウンロードできます。別の形式を選ぶ場合は、メニューで形式を選び「ダウンロードを準備」を押します。後から戻ってファイルを受け取れます。変換に追加のクレジットはかかりません。

[ダウンロード形式を選ぶ](#bedrock-luanti)

## Minecraft Java Edition 1.20.4

元の ZIP はバックアップとして保管します。`Cartosketch` フォルダーがすでにある場合は新しい方の名前を変更します。別のバージョンを試すときはコピーを使います。

ZIP 内の Cartosketch フォルダを saves フォルダに展開し、Minecraft Java Edition 1.20.4 で開きます。初期設定はクリエイティブです。生成前にサバイバルやスペクテイターも選べます。

**Java：** ZIP を展開し、`level.dat` と `region/` が直接入っているワールドフォルダーを、使用中のゲームの `saves` に移動します。標準パスは Windows が `%appdata%\.minecraft\saves`、macOS が `~/Library/Application Support/minecraft/saves`、Linux が `~/.minecraft/saves` です。別のランチャーでは専用の保存先を使う場合があります。シングルプレイを開き、表示されなければ外側のフォルダーを余分にコピーしていないか確認します。

## Bedrock / Luanti

Luanti は Mineclonia のクリエイティブとサバイバルに正式対応しています。Bedrock 版への書き出しは試験版で、素材や遊び方が Java 版と異なる場合があります。

以前ダウンロードしたファイルも、形式に応じて次の手順で取り込めます。

**Luanti：** Mineclonia をインストールして ZIP を展開し、`world.mt` と `map.sqlite` が入ったフォルダーを Luanti のユーザーデータ内の `worlds/` に置きます。再起動または一覧更新後に選択します。表示されなければフォルダーの階層とデータ保存先を、ゲーム不足の表示なら Mineclonia の導入を確認してください。

**Bedrock (試験版)：** Windows では `.mcworld` を Minecraft で開きます。モバイルでは、対応していればファイル管理アプリの「開くアプリ」や共有から Minecraft を選びます。読み込み完了後にワールド一覧を確認してください。圧縮ソフトが起動する場合は Minecraft を指定します。Java の ZIP の拡張子を変えても変換にはなりません。家庭用ゲーム機では同じ直接読み込みはできません。対応する Windows・モバイル端末で読み込んだ後、Realm 経由で転送できる場合がありますが、アカウント、契約、プラットフォームの条件に従う必要があります。

- [実在の場所から Minecraft のワールドを作る](/guides/turn-any-location-into-a-minecraft-world)
- [Minecraft のワールドはどのサイズにする？](/guides/choose-the-right-area-for-your-minecraft-world)
