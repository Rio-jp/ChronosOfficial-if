# Chronos

チームの予定と実績を、ガントチャートとチケットでまとめて管理する Windows 向けのデスクトップアプリです。
データはクラウドに送らず、自分の PC（チームで使うときはホストの PC）の中に保存します。

![Chronos のガントチャート](public/screenshot-gantt.png)

> **現在は社内検証中です（v0.x）。** 画面や機能は予告なく変わることがあります。

## ダウンロード

[Releases](https://github.com/Rio-jp/ChronosOfficial-if/releases/latest) から、どちらかをダウンロードしてください。機能はどちらも同じで、インストール版とポータブル版のあいだでもチームを組めます。

| 種類 | ファイル | 使い方 |
|------|----------|--------|
| インストール版 | `Chronos-Setup.exe` | 実行するとインストールされ、スタートメニューから起動できます。データはユーザーのフォルダに保存されます。 |
| ポータブル版 | `Chronos-Portable.zip` | 書き込みできる場所（ドキュメントや USB メモリなど）に展開し、`Chronos/Chronos.exe` を起動します。データは同じフォルダの `data` に保存されます。Program Files の下には置かないでください（更新できなくなります）。 |

- 動作環境: Windows 10 / 11（64 ビット）
- インストーラーには電子署名がないため、Windows の「PC を保護しました」が表示されることがあります。その場合は「詳細情報」→「実行」で進めてください。
- どちらの版も、起動時（と「設定 > このアプリについて」の「アップデートを確認」）に新しいバージョンを確認し、自動で更新します。ポータブル版は `data` フォルダを残したまま、フォルダの中身を入れ替えます。
- ポータブル版を別の PC へ移したときは、参加していたチームにもう一度参加してください（チームの接続情報は Windows のユーザーごとに暗号化されているため）。

## できること

- **ガントチャート**: メンバー別・案件別・工程別に表示。工数と割当率から終了日を自動で計算します。
- **ホーム**: 今日の担当と実績の入力漏れをひと目で確認し、その場で実績を入力できます。
- **チケット**: 案件ごとのカンバンで、タスク・不具合・仕様変更・質問を管理。@ メンションで相手に通知します。
- **チーム**: 1 台をホストにして、社内ネットワークの中だけで予定と実績を共有します（参加は承認制）。
- **Excel 出力**: 案件一覧・WBS・メンバー別負荷を Excel に書き出します。
- **6 言語**（日本語 / English / 中文 / 한국어 / Français / Deutsch）とライト / ダークテーマ。

インターネットを使うのは、アップデートの確認とダウンロード（このリポジトリの Releases への接続）だけです。予定や実績のデータは送信しません。

## 公式サイト

https://rio-jp.github.io/ChronosOfficial-if/

このリポジトリには、公式サイトのソース（Next.js の静的エクスポート。GitHub Pages に公開）と、アプリのインストーラー（Releases）だけを置いています。アプリ本体のソースコードは含みません。

---

## English

Chronos is a Windows desktop app for managing a team's schedule and actual work with a Gantt chart and tickets. Your data stays on your PC (or on the host PC when used as a team) — nothing is sent to the cloud.

> **Currently in internal testing (v0.x).** Screens and features may change without notice.

- **Download**: from [Releases](https://github.com/Rio-jp/ChronosOfficial-if/releases/latest), get either the installer `Chronos-Setup.exe` or the portable `Chronos-Portable.zip` (unzip to a writable folder and run `Chronos/Chronos.exe`; data is kept in the `data` folder next to it). Both have the same features and can work together in one team. Requires Windows 10 / 11 (64-bit). The files are not code-signed, so Windows SmartScreen may warn you; choose "More info" → "Run anyway".
- **Updates**: both editions check for a new version at startup (and from Settings > About > "Check for updates") and update themselves. That is the only internet access; no schedule or project data is sent.
- **Website**: https://rio-jp.github.io/ChronosOfficial-if/

This repository contains only the website source (Next.js static export, deployed to GitHub Pages) and the installers in Releases. It does not contain the app's source code.

## サイトの開発 / Website development

```bash
npm ci
npm run dev     # 開発サーバー / dev server
npm run build   # 静的エクスポート / static export (out/)
```

`main` にプッシュすると、GitHub Actions（`.github/workflows/nextjs.yml`）が GitHub Pages に公開します。
Pushing to `main` deploys the site to GitHub Pages via `.github/workflows/nextjs.yml`.
