# character-builder

髪型・前髪・髪の色・目の形・目の色・表情から、トップス・ボトムス・アウター・靴・小物・ポーズまで、**サンプル画像を見ながらプルダウンで選んで**キャラクター設定を組み立てる静的サイトです。スマートフォンでの操作を前提に作っています。

- **テンプレート集**（セーラー服の女子高生・ビジネスマン・袴の剣士・見習い魔法使いなど23種類）から始めて、気になる項目だけ変えられます
- 各項目をタップすると、サンプル画像の一覧が開きます（スマホでは画面下から出るシート）。虫眼鏡ボタンで画像を大きく表示できます
- 色の項目（髪・目・肌・服）は色見本から選びます
- 選んだ内容は「キャラクターシート」にまとまり、**日本語の設定メモ**と**画像生成AI向けの英文プロンプト**（キーワードの羅列ではなく、普通の英語の文章で人物を描写する形式）をコピーできます
- 選択内容はURLに入るので、そのまま共有できます（ブラウザにも自動保存）
- 「おまかせ」で未選択の項目をランダムに埋められます

## ファイル構成

```
public/              … 公開されるサイト本体（ビルド不要）
  index.html
  css/style.css
  js/data.js         … 項目と選択肢の定義（ここを編集すると選択肢を増減できます）
  js/templates.js    … 組み合わせテンプレート集（追加・編集できます）
  js/prompt.js       … 英文プロンプトの組み立てと、選択肢ごとの英語表現
  js/app.js
  images/<カテゴリID>/<選択肢ID>.webp   … サンプル画像（png / jpg も可）
docs/image-prompts.md        … サンプル画像の作成指示書（自動生成）
scripts/generate-image-guide.js
wrangler.jsonc               … Cloudflare Workers（静的アセット）の設定
```

## Cloudflare に公開する（wrangler）

```bash
npm install
npx wrangler login     # 初回のみ。ブラウザで Cloudflare にログイン
npm run dev            # http://localhost:8787 で表示を確認
npm run deploy         # 公開（https://character-builder.<アカウント>.workers.dev）
```

`public/` 以下がそのまま静的ファイルとして配信されます。サーバー側のコードはありません。公開名を変えたいときは `wrangler.jsonc` の `name` を変更してください。独自ドメインは Cloudflare ダッシュボードの Workers の設定から追加できます。

## サンプル画像の用意

1. `docs/image-prompts.md` のプロンプトを画像生成AIに入力し、選択肢ごとに1枚ずつ作ります
2. 指示書に書かれたパス（例: `public/images/hairstyle/bob.webp`）に保存します
3. `npm run check-images` で、まだ置いていない画像を確認できます（テンプレートに存在しない選択肢IDが書かれていないかも同時に確認します）
4. `npm run deploy` で公開し直します

画像が置かれていない選択肢には「画像準備中」の仮の絵が表示されるので、画像がそろう前から公開できます。

`public/js/data.js` で選択肢を追加・変更したら、`public/js/prompt.js` にその選択肢の英語表現も追加し、`npm run guide` で指示書を作り直してください（表現の書き漏れは `npm run check-images` で見つかります）。
