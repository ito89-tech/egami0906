# フリーランスエンジニア ポートフォリオサイト

Next.js（App Router）で作った、フリーランス フルスタックエンジニア向けのポートフォリオサイトです。
1ページ構成で、ヒーロー → サービス → 実績 → スキル → 技術スタック → クラウド → プロフィール → 強み・ご依頼の流れ の順に並んでいます。

## 起動

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 本番ビルド
npm run start    # ビルド結果の起動
```

## 内容の編集

| 変えたいもの | ファイル |
| --- | --- |
| 名前・肩書き・サイトタイトル・メニュー | `data/site.ts` |
| サービス・スキル・技術スタック・クラウド・強み・依頼の流れ | `data/skills.ts` |
| 実績のカテゴリー（名前と並び順） | `data/categories.ts` |
| 各実績のカテゴリー・表示名・注目実績・非掲載 | `scripts/works-meta.json` |
| ファーストビュー背景の屏風に並べる実績（2件で1扇、4の倍数件） | `components/HeroByobu.tsx` の `picks` |
| 屏風の流れる速さ・ドラッグの効き具合・開き具合の範囲 | `components/ByobuDrag.tsx` の先頭の定数 |
| 色・余白・アニメーション | `app/globals.css`（メインカラーは先頭の `--main` 系の変数） |
| ファビコン（ブラウザのタブのアイコン） | `scripts/logo.webp` を差し替えて `node scripts/build-icons.cjs`（`app/favicon.ico`・`app/icon.png`・`app/apple-icon.png` を作り直します） |

`data/works.json` は自動生成ファイルなので直接編集せず、`scripts/works-meta.json` を直してから下の「実績データの再生成」を実行してください。

## 実績の追加・撮り直し

1. `scripts/works-urls.txt` に URL を1行ずつ追加します（同じ URL が複数あっても掲載は1回だけです）。
2. スクリーンショットを撮ります（Playwright の Chromium が必要です）。

   ```bash
   npx playwright install chromium            # 初回のみ
   node scripts/capture-works.mjs              # すべての URL を撮影（既存の画像も上書き）
   node scripts/capture-works.mjs --only=example-com --wait=13000   # 指定サイトだけ、長めに待って撮り直し
   node scripts/capture-works.mjs --only=example-com --mobile       # スマホ版（スライダーの端末表示用）
   ```

   - PC 版は 1440×900 で撮影し、`public/works/<slug>.webp`（1200×750）に保存します。
   - `<slug>` は URL から `https://`・`www.`・末尾の `/` を除き、英数字以外を `-` にしたものです（例: `https://www.example.com/` → `example-com`）。
3. `scripts/works-meta.json` にカテゴリーなどを書きます。

   ```json
   "example-com": { "category": "tech", "title": "表示名", "featured": true }
   ```

   - `featured: true` の実績は上部のスライダーにも出ます（スマホ版スクリーンショットがあれば端末2台で表示）。
   - `hidden: true` と `hiddenReason` を書くと一覧から外れます。
4. 実績データを再生成します。

   ```bash
   node scripts/build-works.mjs
   ```

## 実績スクリーンショットについて

- 各サイトのファーストビュー（最初に表示される画面）を撮影しています。
- 動画で始まるサイトなど、自動撮影では真っ白・読み込み中になったものは、通常のブラウザで表示し直して撮影しています。
- 年齢確認画面やお知らせのポップアップが最初に表示されるサイトは、その画面のまま撮影しています。
- `https://rokkofarm.jp/` は、撮影時点（2026年12月）で農園とは無関係のページが表示されていたため非掲載にしています（`scripts/works-meta.json`）。

## 画像クレジット

サイトのデザインに使っている写真は [Unsplash](https://unsplash.com/) のものです（[Unsplash License](https://unsplash.com/license)）。

| ファイル | 写真 |
| --- | --- |
| `public/images/service.jpg` | https://images.unsplash.com/photo-1487523117656-d5d117ad47c5 |
| `public/images/about.jpg` | https://images.unsplash.com/photo-1467232004584-a241de8bcf5d |
| `public/images/stack-frontend.jpg` | https://images.unsplash.com/photo-1499951360447-b19be8fe80f5 |
| `public/images/stack-backend.jpg` | https://images.unsplash.com/photo-1555066931-4365d14bab8c |
| `public/images/stack-infra.jpg` | https://images.unsplash.com/photo-1558494949-ef010cbdcc31 |
| `public/images/cloud.jpg` | https://images.unsplash.com/photo-1584169417032-d34e8d805e8b |
| `public/images/strength-01-requirements.jpg` | https://images.unsplash.com/photo-1485988412941-77a35537dae4 |
| `public/images/strength-02.jpg` | https://images.unsplash.com/photo-1461749280684-dccba630e2f6 |
| `public/images/strength-03.jpg` | https://images.unsplash.com/photo-1551288049-bebda4e38f71 |

アイコン（`components/Icons.tsx`）はこのサイト用に描いたオリジナルの SVG です。
