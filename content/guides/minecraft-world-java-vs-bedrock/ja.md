---
title: World の ZIP を Minecraft Java Edition に読み込む
description: World V3 の新規作成は Java Edition 1.20.4 専用です。保存先、一覧に表示されないときの対処法、以前のファイルの読み込み方を紹介します。
category: ワールドガイド
date: '2026-07-15'
updated: '2026-12-29'
author: Jack Pan
ctaHref: /dash/worlds/new
coverImage: /content-examples/2026-12/world/lucerne.webp
---

## Minecraft Java Edition 1.20.4

元の ZIP はバックアップとして保管します。`Cartosketch` フォルダーがすでにある場合は新しい方の名前を変更します。別のバージョンを試すときはコピーを使います。

ZIP 内の Cartosketch フォルダを saves フォルダに展開し、Minecraft Java Edition 1.20.4 で開きます。初期設定はクリエイティブです。生成前にサバイバルやスペクテイターも選べます。

**Java：** ZIP を展開し、`level.dat` と `region/` が直接入っているワールドフォルダーを、使用中のゲームの `saves` に移動します。標準パスは Windows が `%appdata%\.minecraft\saves`、macOS が `~/Library/Application Support/minecraft/saves`、Linux が `~/.minecraft/saves` です。別のランチャーでは専用の保存先を使う場合があります。シングルプレイを開き、表示されなければ外側のフォルダーを余分にコピーしていないか確認します。

## Bedrock / Luanti

**以前のセーブデータの読み込み**

以下の手順は以前ダウンロードしたファイル専用です。World V3 ではこの 2 形式での書き出しはできません。

**Bedrock：** Windows では `.mcworld` を Minecraft で開きます。モバイルでは、対応していればファイル管理アプリの「開くアプリ」や共有から Minecraft を選びます。読み込み完了後にワールド一覧を確認してください。圧縮ソフトが起動する場合は Minecraft を指定します。Java の ZIP の拡張子を変えても変換にはなりません。家庭用ゲーム機では同じ直接読み込みはできません。対応する Windows・モバイル端末で読み込んだ後、Realm 経由で転送できる場合がありますが、アカウント、契約、プラットフォームの条件に従う必要があります。

**Luanti：** Mineclonia をインストールして ZIP を展開し、`world.mt` と `map.sqlite` が入ったフォルダーを Luanti のユーザーデータ内の `worlds/` に置きます。再起動または一覧更新後に選択します。表示されなければフォルダーの階層とデータ保存先を、ゲーム不足の表示なら Mineclonia の導入を確認してください。

- [実在の場所から Minecraft のワールドを作る](/guides/turn-any-location-into-a-minecraft-world)
- [Minecraft のワールドはどのサイズにする？](/guides/choose-the-right-area-for-your-minecraft-world)
