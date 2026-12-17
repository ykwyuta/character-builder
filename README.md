# character-builder

髪型・前髪・髪の色・目の形・目の色・表情から、トップス・ボトムス・アウター・靴・小物・ポーズまで、**サンプル画像を見ながらプルダウンで選んで**キャラクター設定を組み立てる静的サイトです。スマートフォンでの操作を前提に作っています。

- **テンプレート集**（セーラー服の女子高生・ビジネスマン・袴の剣士・森のエルフ・平安の女房・競泳選手など156種類）から始めて、気になる項目だけ変えられます
- 服装では、ブラジャー・カップ付きインナー、ショーツ・パンツ、コルセット、ガーターベルトを個別に選べます。水着や時代衣装・民族衣装は、トップス・ボトムス・アウターに代わる一式です。基本の「種族」でエルフや竜人なども選べます。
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

## 衣装見本の参考資料

見本は各資料を参考に描いたイラストです。現存資料が織物や図像の場合は、それを手がかりに衣装の形を補っています。

- 平安の装束。[風俗博物館「十二単の変遷」](https://costume.iz2.or.jp/column/595.html)・[「公卿冬束帯」](https://www.iz2.or.jp/fukushoku/f_disp.php?page_no=0000026)
- 唐と南宋の服。[メトロポリタン美術館の唐代の人物像解説](https://resources.metmuseum.org/resources/metpublications/pdf/Spirit_and_Ritual_The_Morse_Collection_of_Ancient_Chinese_Art.pdf#page=59)・[中国絲綢博物館「素羅背子」](https://www.chinasilkmuseum.com/zggd/info_21.aspx?itemid=1830)
- 中世後期の西欧の服。[Fashion Institute of Technologyの衣服解説](https://fashionhistory.fitnyc.edu/1400-1420-artist-unknown-saddle/)
- セルジューク朝とマムルーク朝の服。[メトロポリタン美術館「Court and Cosmos」](https://www.metmuseum.org/met-publications/court-and-cosmos)・[マムルーク朝の絹織物解説](https://resources.metmuseum.org/resources/metpublications/pdf/Masterpieces_from_the_Department_of_Islamic_Art_in_The_Metropolitan_Museum_of_Art.pdf#page=183)
- 大鎧と胴丸。[メトロポリタン美術館「Armor (Yoroi)」](https://www.metmuseum.org/art/collection/search/35694)・[「Art of the Samurai」](https://resources.metmuseum.org/resources/metpublications/pdf/Art_of_the_Samurai_Japanese_Arms_and_Armor_1156_1868.pdf#page=52)
- ハワイとトンガの服。[ビショップ博物館の ʻAhu ʻula](https://www.bishopmuseum.org/explore/ethnology/)・[スミソニアンのカパの資料](https://collections.si.edu/search/detail/edanmdm:nmnhanthropology_8459187)・[テ・パパの Taʻovala](https://collections.tepapa.govt.nz/object/148269)

- 狩衣などの平安装束。[京都市「平安時代の服装」](https://www2.city.kyoto.lg.jp/somu/rekishi/fm/nenpyou/htmlsheet/bunka03)・[京都国立博物館「公家男性の服飾と決まりごと」](https://www.kyohaku.go.jp/jp/learn/home/dictio/senshoku/203/)
- 元代の衣服。[メトロポリタン美術館「The World of Khubilai Khan」](https://www.metmuseum.org/exhibitions/listings/2010/khubilai-khan)
- ヴァイキング時代の衣服。[デンマーク国立博物館「Clothes and jewellery」](https://en.natmus.dk/historical-knowledge/denmark/prehistoric-period-until-1050-ad/the-viking-age/the-people/clothes-and-jewellery/)
- ビザンツと初期イスラム圏の衣服。[メトロポリタン美術館「Costume Styles」](https://www.metmuseum.org/exhibitions/listings/2012/byzantium-and-islam/blog/topical-essays/posts/costume-styles)・[「Early Islamic Textiles」](https://www.metmuseum.org/exhibitions/listings/2012/byzantium-and-islam/blog/topical-essays/posts/inscribed-garments)
- コロワイ。[テ・パパ「Korowai」](https://collections.tepapa.govt.nz/object/65148)
