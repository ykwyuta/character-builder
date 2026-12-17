# サンプル画像 作成指示書

キャラクタービルダーの選択肢に表示するサンプル画像を、画像生成AIで作成するための指示書です。
このファイルは `npm run guide`（`scripts/generate-image-guide.js`）で `public/js/data.js` から自動生成しています。選択肢を増減したら再生成してください。

- 作成枚数：**615 枚**（27 カテゴリ）
- 色見本で選ぶ項目（髪の色・目の色・肌の色・服の色）と、「なし」の選択肢には画像は不要です。

## 人からの作画指示

> 写実的すぎる。女性ならもっとアニメよりの可愛い感じにして。

人物はアニメ寄りに描き、女性の見本は丸みのある輪郭と表情が伝わりやすい目元で、可愛らしく仕上げます。

## 1. 目的と方針

サンプル画像は「どれを選ぶと何が変わるか」を見比べるための見本です。**比べたい部分以外はすべての画像で同じ**になるように作ります。

1. **アニメ寄りの絵柄で統一する**：自然な頭身とシンプルで均一な線を使い、影は淡い一段階にとどめます。特定の作家風・極端なデフォルメ・凝った塗りは避けます。
2. **基準モデルを固定する**：年齢層と種族の見本を除き、人物が写る画像には同じ「基準モデル」（中性的な20歳前後・明るいベージュの肌・焦げ茶の目・落ち着いた無表情）を使います。髪が写る画像の髪色は茶色（#6B4A35）に固定します。
3. **服装の見本はマネキンか平置きにする**：顔も髪もないライトグレーのマネキンを使います。下着と水着は衣類だけを平置きで描きます。通常の服は白〜グレー系にし、素材固有の色と時代衣装・民族衣装の特徴を示す色は使えます。
4. **見せたい部分を主役にする**：構図テンプレート（下表）に従い、比べたい部分がはっきり見える距離・角度で描きます。
5. **背景・文字は入れない**：背景は無地のライトグレー（#F2F3F5）。文字・ロゴ・透かし・枠は入れません。
6. **1つの選択肢につき完成画像を1枚**：下の「プロンプト一覧」の各ブロックが、そのまま1枚分の完成画像の指示です。

## 2. 出力仕様

| 項目 | 指定 |
| --- | --- |
| サイズ | 1024 × 1024 px（正方形） |
| 形式 | WebP 推奨（PNG / JPG も可） |
| 背景 | 無地のライトグレー #F2F3F5 |
| 配置先 | `public/images/<カテゴリID>/<選択肢ID>.webp` |

サイトは `.webp` → `.png` → `.jpg` の順に探し、見つからなければ「画像準備中」を表示します。表示サイズは最大でも 300px 程度なので、512 × 512 px に縮小して WebP にすると、スマホでも軽く表示できます。

配置状況は `npm run check-images` で確認できます（まだ置いていない画像のファイル名が一覧表示されます）。

### 差分シートからまとめて作る場合

- 同じ構図・基準モデルの差分は、1回の生成で2×2や3×3の正方形グリッドに並べられます。輪郭が見分けやすい見本には4×4も使えます。マスの順番をプロンプトに書き、見本が境界をまたがないように配置します。
- 表情差分は、無表情の基準画像を参照し、各マスに眉・まぶた・目・頬・口元がつながった顔全体を描きます。
- 色付きの仕切りを除いて1マスずつ切り出し、選択肢ごとのパスに512 × 512 pxのWebPで保存します。原寸と約100pxの両方で、マスの順番、特徴の違い、仕切りの残り、顔や髪の位置を確認します。

## 3. 共通の指定（すべてのプロンプトに含めています）

**スタイル**
```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
```

**禁止事項（プロンプト内）**
```
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ネガティブプロンプト**（Stable Diffusion など、別欄に入力できるツールの場合）
```
text, letters, watermark, signature, logo, frame, border, multiple people, busy background, scenery, dramatic lighting, heavy shadows, strong art style, sketch, lineart only, blurry, low quality, cropped subject, deformed hands, extra fingers
```

**基準モデル**
```
a gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression
```

**マネキン**
```
a smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair)
```

## 4. 構図テンプレート

| テンプレート | 内容 | 使うカテゴリ |
| --- | --- | --- |
| `portrait` | 頭〜肩のバストアップ・正面 | 年齢層 |
| `faceFront` | 顔のアップ・正面 | 輪郭、表情、顔の特徴、前髪、メガネ・目元 |
| `eyes` | 目元のアップ（眉〜鼻先） | 目の形、眉 |
| `hair` | 胸から上・斜め前（髪の長さが分かるよう長髪は腰まで） | 髪型、髪質 |
| `headItem` | 頭〜肩・斜め前 | 頭の装飾 |
| `itemBust` | 胸から上・正面 | アクセサリー |
| `mannequinFull` | 全身・正面（グレーのマネキン） | 体型、ポーズ |
| `mannequinUpper` | 頭〜膝・正面（グレーのマネキンに着用） | トップス |
| `mannequinLower` | 腰〜足先・正面（グレーのマネキンに着用） | ボトムス |
| `mannequinKnee` | 頭〜膝・正面（グレーのマネキンに着用） | アウター |
| `feet` | ふくらはぎ〜足先・斜め横 | 靴 |
| `legs` | 腰〜足先・斜め前 | 靴下・レッグウェア |
| `species` | 頭〜膝・斜め前（耳・翼・尾まで） | 種族 |
| `historicalOutfit` | 全身・斜め前（衣装を着せたグレーのマネキン） | 時代衣装・民族衣装（一式） |
| `flatLay` | 平置き・真上（衣類のみ） | 水着、下着（ブラジャー・カップ付きインナー）、下着（ショーツ・パンツ）、下着（コルセット）、下着（ガーターベルト・ガーター） |
| `swatch` | 布地のアップ（柄見本） | 柄 |

## 5. 仕上がりの確認ポイント

- [ ] 同じカテゴリの画像を並べたとき、比べたい部分以外（顔・肌・髪色・服・背景・明るさ・構図）がそろっている
- [ ] 比べたい部分がサムネイル（約100px）に縮小しても見分けられる
- [ ] 文字・透かし・ロゴ・枠が入っていない
- [ ] 手指や顔に破綻がない
- [ ] ファイル名と配置先が一覧のとおりになっている

## 6. プロンプト一覧

### 基本

#### 種族（カテゴリID: `species` / 16枚 / 構図: 頭〜膝・斜め前（耳・翼・尾まで））

**人間** → `public/images/species/human.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Three-quarter front view, from head to knees. Pull back enough to show defining anatomy such as the ears, wings or tail in full.
One adult character: a human with rounded human ears and no supernatural features. Plain opaque neutral clothing, natural standing pose. Make the defining anatomy visible.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**エルフ** → `public/images/species/elf.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Three-quarter front view, from head to knees. Pull back enough to show defining anatomy such as the ears, wings or tail in full.
One adult character: a graceful adult elf with very long, unmistakable pointed ears, fully visible. Plain opaque neutral clothing, natural standing pose. Make the defining anatomy visible.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ドワーフ** → `public/images/species/dwarf.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Three-quarter front view, from head to knees. Pull back enough to show defining anatomy such as the ears, wings or tail in full.
One adult character: a short, stocky adult fantasy dwarf with a broad build and a thick braided beard. Plain opaque neutral clothing, natural standing pose. Make the defining anatomy visible.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**妖精** → `public/images/species/fairy.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Three-quarter front view, from head to knees. Pull back enough to show defining anatomy such as the ears, wings or tail in full.
One adult character: a tiny adult fairy with two pairs of translucent veined wings and a delicate build. Plain opaque neutral clothing, natural standing pose. Make the defining anatomy visible.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**オーク** → `public/images/species/orc.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Three-quarter front view, from head to knees. Pull back enough to show defining anatomy such as the ears, wings or tail in full.
One adult character: a broad adult orc with muted green skin, a broad jaw and two modest upturned lower tusks. Plain opaque neutral clothing, natural standing pose. Make the defining anatomy visible.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**竜人** → `public/images/species/dragonkin.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Three-quarter front view, from head to knees. Pull back enough to show defining anatomy such as the ears, wings or tail in full.
One adult character: an adult humanoid dragonfolk character with subtle facial scales, swept-back horns and a visible reptilian tail. Plain opaque neutral clothing, natural standing pose. Make the defining anatomy visible.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**吸血鬼** → `public/images/species/vampire.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Three-quarter front view, from head to knees. Pull back enough to show defining anatomy such as the ears, wings or tail in full.
One adult character: a pale adult vampire with two small pointed fangs and subtly pointed ears. Plain opaque neutral clothing, natural standing pose. Make the defining anatomy visible.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**人狼** → `public/images/species/werewolf.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Three-quarter front view, from head to knees. Pull back enough to show defining anatomy such as the ears, wings or tail in full.
One adult character: an adult wolf-headed humanoid with gray fur, pointed wolf ears and a bushy tail. Plain opaque neutral clothing, natural standing pose. Make the defining anatomy visible.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**人魚** → `public/images/species/merfolk.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Three-quarter front view, from head to knees. Pull back enough to show defining anatomy such as the ears, wings or tail in full.
One adult character: an adult merfolk character with fin-shaped ears, an opaque sleeveless shirt and a scaly silver-blue fish tail in place of legs. Plain opaque neutral clothing, natural standing pose. Make the defining anatomy visible.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ケンタウロス** → `public/images/species/centaur.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Three-quarter front view, from head to knees. Pull back enough to show defining anatomy such as the ears, wings or tail in full.
One adult character: an adult centaur, human upper body in a plain shirt joined at the waist to a full horse body with four legs. Plain opaque neutral clothing, natural standing pose. Make the defining anatomy visible.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**サテュロス** → `public/images/species/satyr.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Three-quarter front view, from head to knees. Pull back enough to show defining anatomy such as the ears, wings or tail in full.
One adult character: an adult satyr with small goat horns, fur-covered goat legs and hooves. Plain opaque neutral clothing, natural standing pose. Make the defining anatomy visible.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ゴーレム** → `public/images/species/golem.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Three-quarter front view, from head to knees. Pull back enough to show defining anatomy such as the ears, wings or tail in full.
One adult character: a broad adult humanoid golem in a plain tunic, built of warm pale stone blocks with visible joints. Plain opaque neutral clothing, natural standing pose. Make the defining anatomy visible.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**アンドロイド** → `public/images/species/android.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Three-quarter front view, from head to knees. Pull back enough to show defining anatomy such as the ears, wings or tail in full.
One adult character: a humanlike adult android with white ceramic shell panels, visible seams and small luminous eyes. Plain opaque neutral clothing, natural standing pose. Make the defining anatomy visible.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ハーピー** → `public/images/species/harpy.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Three-quarter front view, from head to knees. Pull back enough to show defining anatomy such as the ears, wings or tail in full.
One adult character: an adult harpy with feathered wing-arms and birdlike lower legs, wearing a modest plain tunic. Plain opaque neutral clothing, natural standing pose. Make the defining anatomy visible.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**鬼** → `public/images/species/oni.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Three-quarter front view, from head to knees. Pull back enough to show defining anatomy such as the ears, wings or tail in full.
One adult character: an adult Japanese-folklore-inspired oni character in a plain modest gray outfit, with coral-red skin, two short forehead horns and a stout build. Plain opaque neutral clothing, natural standing pose. Make the defining anatomy visible.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**スライム人** → `public/images/species/slime.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Three-quarter front view, from head to knees. Pull back enough to show defining anatomy such as the ears, wings or tail in full.
One adult character: an adult humanoid made of soft translucent turquoise gel wearing a plain opaque gray tunic, with a smooth rounded silhouette. Plain opaque neutral clothing, natural standing pose. Make the defining anatomy visible.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

#### 年齢層（カテゴリID: `age` / 12枚 / 構図: 頭〜肩のバストアップ・正面）

**幼児（2〜4歳）** → `public/images/age/toddler.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders portrait, front view, eye level; the head fills about half of the frame.
A gender-neutral person: a toddler around three years old with round cheeks and toddler proportions. Simple calm face, light beige skin, dark brown eyes, neutral closed-mouth expression, simple short neat medium brown hair (gray if elderly). Wearing a plain white crew-neck T-shirt. Age is the only thing that should differ between images.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**小学校低学年（6〜7歳）** → `public/images/age/earlyschool.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders portrait, front view, eye level; the head fills about half of the frame.
A gender-neutral person: a young school-age child around six, with soft cheeks and a small chin. Simple calm face, light beige skin, dark brown eyes, neutral closed-mouth expression, simple short neat medium brown hair (gray if elderly). Wearing a plain white crew-neck T-shirt. Age is the only thing that should differ between images.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**子ども（〜12歳）** → `public/images/age/child.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders portrait, front view, eye level; the head fills about half of the frame.
A gender-neutral person: a child around 8 years old. Simple calm face, light beige skin, dark brown eyes, neutral closed-mouth expression, simple short neat medium brown hair (gray if elderly). Wearing a plain white crew-neck T-shirt. Age is the only thing that should differ between images.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**小学校高学年（10〜12歳）** → `public/images/age/preteen.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders portrait, front view, eye level; the head fills about half of the frame.
A gender-neutral person: a preteen around eleven with a longer face than a younger child. Simple calm face, light beige skin, dark brown eyes, neutral closed-mouth expression, simple short neat medium brown hair (gray if elderly). Wearing a plain white crew-neck T-shirt. Age is the only thing that should differ between images.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**10代前半（13〜15歳）** → `public/images/age/earlyteen.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders portrait, front view, eye level; the head fills about half of the frame.
A gender-neutral person: an early teenager around fourteen with a soft youthful jawline. Simple calm face, light beige skin, dark brown eyes, neutral closed-mouth expression, simple short neat medium brown hair (gray if elderly). Wearing a plain white crew-neck T-shirt. Age is the only thing that should differ between images.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**10代** → `public/images/age/teen.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders portrait, front view, eye level; the head fills about half of the frame.
A gender-neutral person: a teenager around 16 years old. Simple calm face, light beige skin, dark brown eyes, neutral closed-mouth expression, simple short neat medium brown hair (gray if elderly). Wearing a plain white crew-neck T-shirt. Age is the only thing that should differ between images.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**成人初期（18〜19歳）** → `public/images/age/youngadult.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders portrait, front view, eye level; the head fills about half of the frame.
A gender-neutral person: a young adult around nineteen with a mature but youthful face. Simple calm face, light beige skin, dark brown eyes, neutral closed-mouth expression, simple short neat medium brown hair (gray if elderly). Wearing a plain white crew-neck T-shirt. Age is the only thing that should differ between images.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**20代** → `public/images/age/twenties.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders portrait, front view, eye level; the head fills about half of the frame.
A gender-neutral person: a young adult around 25 years old. Simple calm face, light beige skin, dark brown eyes, neutral closed-mouth expression, simple short neat medium brown hair (gray if elderly). Wearing a plain white crew-neck T-shirt. Age is the only thing that should differ between images.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**30〜40代** → `public/images/age/thirties.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders portrait, front view, eye level; the head fills about half of the frame.
A gender-neutral person: an adult around 38 years old. Simple calm face, light beige skin, dark brown eyes, neutral closed-mouth expression, simple short neat medium brown hair (gray if elderly). Wearing a plain white crew-neck T-shirt. Age is the only thing that should differ between images.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**50〜60代** → `public/images/age/middle.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders portrait, front view, eye level; the head fills about half of the frame.
A gender-neutral person: a middle-aged adult around 55 years old with subtle wrinkles. Simple calm face, light beige skin, dark brown eyes, neutral closed-mouth expression, simple short neat medium brown hair (gray if elderly). Wearing a plain white crew-neck T-shirt. Age is the only thing that should differ between images.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**高齢** → `public/images/age/elder.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders portrait, front view, eye level; the head fills about half of the frame.
A gender-neutral person: an elderly person around 75 years old with wrinkles and gray hair. Simple calm face, light beige skin, dark brown eyes, neutral closed-mouth expression, simple short neat medium brown hair (gray if elderly). Wearing a plain white crew-neck T-shirt. Age is the only thing that should differ between images.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**80代以上** → `public/images/age/veryelder.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders portrait, front view, eye level; the head fills about half of the frame.
A gender-neutral person: a dignified older adult around eighty-five, with pronounced fine creases and white hair. Simple calm face, light beige skin, dark brown eyes, neutral closed-mouth expression, simple short neat medium brown hair (gray if elderly). Wearing a plain white crew-neck T-shirt. Age is the only thing that should differ between images.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

#### 体型（カテゴリID: `body` / 12枚 / 構図: 全身・正面（グレーのマネキン））

**細身** → `public/images/body/slim.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-body view, front, the whole figure from head to feet visible with margin above and below.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair), wearing nothing but its smooth gray surface, showing a slim, slender body build.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**標準** → `public/images/body/standard.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-body view, front, the whole figure from head to feet visible with margin above and below.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair), wearing nothing but its smooth gray surface, showing an average, standard body build.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**筋肉質** → `public/images/body/athletic.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-body view, front, the whole figure from head to feet visible with margin above and below.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair), wearing nothing but its smooth gray surface, showing an athletic, visibly muscular body build.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**がっしり** → `public/images/body/sturdy.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-body view, front, the whole figure from head to feet visible with margin above and below.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair), wearing nothing but its smooth gray surface, showing a broad-shouldered, sturdy and solid body build.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ぽっちゃり** → `public/images/body/chubby.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-body view, front, the whole figure from head to feet visible with margin above and below.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair), wearing nothing but its smooth gray surface, showing a soft, chubby, plump body build.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**小柄** → `public/images/body/petite.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-body view, front, the whole figure from head to feet visible with margin above and below.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair), wearing nothing but its smooth gray surface, showing a small, petite body build with short limbs.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ひょろっとした体型** → `public/images/body/lanky.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-body view, front, the whole figure from head to feet visible with margin above and below.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair), wearing nothing but its smooth gray surface, showing a lanky build with very long limbs and narrow shoulders.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**細マッチョ** → `public/images/body/wiry.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-body view, front, the whole figure from head to feet visible with margin above and below.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair), wearing nothing but its smooth gray surface, showing a lean wiry build with visibly toned limbs.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**肩幅が広い** → `public/images/body/broad.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-body view, front, the whole figure from head to feet visible with margin above and below.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair), wearing nothing but its smooth gray surface, showing a broad-shouldered build with a straight torso.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**下半身がしっかり** → `public/images/body/pear.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-body view, front, the whole figure from head to feet visible with margin above and below.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair), wearing nothing but its smooth gray surface, showing a build with hips visibly broader than the shoulders.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**くびれがある** → `public/images/body/hourglass.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-body view, front, the whole figure from head to feet visible with margin above and below.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair), wearing nothing but its smooth gray surface, showing a balanced build with a visibly defined waist.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ずんぐりした体型** → `public/images/body/stocky.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-body view, front, the whole figure from head to feet visible with margin above and below.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair), wearing nothing but its smooth gray surface, showing a compact broad build with short sturdy limbs.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

### 顔

#### 輪郭（カテゴリID: `faceShape` / 10枚 / 構図: 顔のアップ・正面）

**丸顔** → `public/images/faceShape/round.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a round face shape with full cheeks.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**卵型** → `public/images/faceShape/oval.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a balanced oval face shape.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**面長** → `public/images/faceShape/long.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a long, narrow face shape.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**四角（エラ張り）** → `public/images/faceShape/square.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a square face shape with a strong, angular jawline.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**逆三角（シャープ）** → `public/images/faceShape/heart.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a heart-shaped face with a wide forehead and a narrow pointed chin.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ひし形** → `public/images/faceShape/diamond.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a diamond face shape with wide cheekbones and a narrow forehead and chin.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**長方形** → `public/images/faceShape/oblong.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a rectangular face shape with straight sides and an angular wide jaw.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**三角形（下広がり）** → `public/images/faceShape/triangle.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a triangular face shape with a narrow forehead and a broad jaw.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**丸みのある四角** → `public/images/faceShape/softsquare.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a soft square face shape with a wide rounded jaw.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**短めの卵型** → `public/images/faceShape/shortoval.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a short oval face shape with a small rounded chin.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

#### 目の形（カテゴリID: `eyeShape` / 12枚 / 構図: 目元のアップ（眉〜鼻先））

**丸目（ぱっちり）** → `public/images/eyeShape/round.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Tight close-up of the eye area showing both eyes and both eyebrows, cropped from the forehead to the tip of the nose, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, forehead clear of hair. Feature to show clearly: large, round, wide-open eyes. Dark brown irises.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**つり目** → `public/images/eyeShape/upturned.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Tight close-up of the eye area showing both eyes and both eyebrows, cropped from the forehead to the tip of the nose, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, forehead clear of hair. Feature to show clearly: eyes with outer corners clearly lifted upward (upturned eyes). Dark brown irises.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**たれ目** → `public/images/eyeShape/droopy.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Tight close-up of the eye area showing both eyes and both eyebrows, cropped from the forehead to the tip of the nose, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, forehead clear of hair. Feature to show clearly: eyes with outer corners gently drooping downward (droopy eyes). Dark brown irises.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**切れ長** → `public/images/eyeShape/almond.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Tight close-up of the eye area showing both eyes and both eyebrows, cropped from the forehead to the tip of the nose, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, forehead clear of hair. Feature to show clearly: long, narrow, almond-shaped eyes. Dark brown irises.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**細目（糸目）** → `public/images/eyeShape/narrow.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Tight close-up of the eye area showing both eyes and both eyebrows, cropped from the forehead to the tip of the nose, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, forehead clear of hair. Feature to show clearly: very thin, almost closed narrow eyes. Dark brown irises.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ジト目（半目）** → `public/images/eyeShape/halfclosed.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Tight close-up of the eye area showing both eyes and both eyebrows, cropped from the forehead to the tip of the nose, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, forehead clear of hair. Feature to show clearly: half-lidded eyes with the upper lids covering the top half of the irises. Dark brown irises.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**目尻を覆うまぶた** → `public/images/eyeShape/hooded.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Tight close-up of the eye area showing both eyes and both eyebrows, cropped from the forehead to the tip of the nose, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, forehead clear of hair. Feature to show clearly: eyes with an upper eyelid fold that partly covers the lid space. Dark brown irises.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**一重まぶた** → `public/images/eyeShape/monolid.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Tight close-up of the eye area showing both eyes and both eyebrows, cropped from the forehead to the tip of the nose, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, forehead clear of hair. Feature to show clearly: open eyes with a smooth upper eyelid without a crease. Dark brown irises.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**くっきり二重** → `public/images/eyeShape/doublelid.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Tight close-up of the eye area showing both eyes and both eyebrows, cropped from the forehead to the tip of the nose, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, forehead clear of hair. Feature to show clearly: eyes with a clear double-eyelid crease. Dark brown irises.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**奥まった目** → `public/images/eyeShape/deepset.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Tight close-up of the eye area showing both eyes and both eyebrows, cropped from the forehead to the tip of the nose, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, forehead clear of hair. Feature to show clearly: deep-set eyes with a prominent brow bone. Dark brown irises.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**横幅が広い目** → `public/images/eyeShape/wide.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Tight close-up of the eye area showing both eyes and both eyebrows, cropped from the forehead to the tip of the nose, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, forehead clear of hair. Feature to show clearly: elongated wide-set eyes with even curving lids. Dark brown irises.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**眠たげな目** → `public/images/eyeShape/sleepy.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Tight close-up of the eye area showing both eyes and both eyebrows, cropped from the forehead to the tip of the nose, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, forehead clear of hair. Feature to show clearly: relaxed sleepy eyes with soft heavy upper lids and neutral corners. Dark brown irises.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

#### 眉（カテゴリID: `eyebrows` / 12枚 / 構図: 目元のアップ（眉〜鼻先））

**ナチュラル** → `public/images/eyebrows/natural.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Tight close-up of the eye area showing both eyes and both eyebrows, cropped from the forehead to the tip of the nose, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, forehead clear of hair. Feature to show clearly: natural, medium-thickness eyebrows with a soft curve. Dark brown irises.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**太眉** → `public/images/eyebrows/thick.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Tight close-up of the eye area showing both eyes and both eyebrows, cropped from the forehead to the tip of the nose, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, forehead clear of hair. Feature to show clearly: thick, bold, dense eyebrows. Dark brown irises.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**細眉** → `public/images/eyebrows/thin.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Tight close-up of the eye area showing both eyes and both eyebrows, cropped from the forehead to the tip of the nose, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, forehead clear of hair. Feature to show clearly: thin, fine eyebrows. Dark brown irises.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**平行眉** → `public/images/eyebrows/straight.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Tight close-up of the eye area showing both eyes and both eyebrows, cropped from the forehead to the tip of the nose, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, forehead clear of hair. Feature to show clearly: straight, horizontal flat eyebrows. Dark brown irises.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**アーチ眉** → `public/images/eyebrows/arched.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Tight close-up of the eye area showing both eyes and both eyebrows, cropped from the forehead to the tip of the nose, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, forehead clear of hair. Feature to show clearly: high, clearly arched eyebrows. Dark brown irises.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**困り眉** → `public/images/eyebrows/worried.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Tight close-up of the eye area showing both eyes and both eyebrows, cropped from the forehead to the tip of the nose, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, forehead clear of hair. Feature to show clearly: eyebrows with inner ends raised and outer ends lowered, a worried look. Dark brown irises.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**短い眉** → `public/images/eyebrows/short.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Tight close-up of the eye area showing both eyes and both eyebrows, cropped from the forehead to the tip of the nose, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, forehead clear of hair. Feature to show clearly: short eyebrows ending above the outer edge of the iris. Dark brown irises.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**長い眉** → `public/images/eyebrows/long.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Tight close-up of the eye area showing both eyes and both eyebrows, cropped from the forehead to the tip of the nose, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, forehead clear of hair. Feature to show clearly: long, gently tapered eyebrows extending beyond the eyes. Dark brown irises.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**角度のある眉** → `public/images/eyebrows/angled.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Tight close-up of the eye area showing both eyes and both eyebrows, cropped from the forehead to the tip of the nose, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, forehead clear of hair. Feature to show clearly: sharply angled eyebrows with a crisp peak. Dark brown irises.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**淡い眉** → `public/images/eyebrows/soft.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Tight close-up of the eye area showing both eyes and both eyebrows, cropped from the forehead to the tip of the nose, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, forehead clear of hair. Feature to show clearly: lightly shaded soft eyebrows with barely defined edges. Dark brown irises.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**低い眉** → `public/images/eyebrows/low.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Tight close-up of the eye area showing both eyes and both eyebrows, cropped from the forehead to the tip of the nose, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, forehead clear of hair. Feature to show clearly: low-set eyebrows sitting just above the eyelids. Dark brown irises.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**まばらな眉** → `public/images/eyebrows/sparse.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Tight close-up of the eye area showing both eyes and both eyebrows, cropped from the forehead to the tip of the nose, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, forehead clear of hair. Feature to show clearly: sparse eyebrows with visible little gaps between hairs. Dark brown irises.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

#### 表情（カテゴリID: `expression` / 16枚 / 構図: 顔のアップ・正面）

**無表情** → `public/images/expression/neutral.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a calm, neutral expression with a closed mouth.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**微笑み** → `public/images/expression/smile.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a gentle closed-mouth smile.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**満面の笑み** → `public/images/expression/grin.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a big, bright open-mouth smile.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**クール** → `public/images/expression/cool.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a cool, confident expression with slightly narrowed eyes.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**怒り** → `public/images/expression/angry.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: an angry expression with furrowed brows.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**照れ** → `public/images/expression/shy.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a shy expression with blushing cheeks and averted gaze.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**驚き** → `public/images/expression/surprised.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a surprised expression with wide eyes and open mouth.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**悲しみ** → `public/images/expression/sad.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a sad expression with teary eyes.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**目を細めた笑い** → `public/images/expression/laugh.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: warm laughter with smiling closed eyes, lifted cheeks and an open smile.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**片側だけの笑み** → `public/images/expression/smirk.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a restrained one-sided smirk with one mouth corner raised.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**むすっとした顔** → `public/images/expression/pout.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a playful pout with puffed cheeks and pursed closed lips.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**考え込む** → `public/images/expression/thinking.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a pensive look with a lowered gaze and gently knitted brows.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**嫌そうな顔** → `public/images/expression/disgust.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a look of distaste with a wrinkled nose and one corner of the upper lip raised.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**眠そうな顔** → `public/images/expression/sleepy.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a drowsy look with gently drooping eyelids and a small yawn.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**決意の表情** → `public/images/expression/determined.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a determined look with focused eyes, slightly lowered brows and a firm closed mouth.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ほっとした顔** → `public/images/expression/relief.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a relieved expression with closed eyes, relaxed eyebrows and a small closed-mouth smile.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

#### 顔の特徴（カテゴリID: `faceMark` / 14枚 / 構図: 顔のアップ・正面）

**そばかす** → `public/images/faceMark/freckles.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: light freckles across the nose and cheeks.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**泣きぼくろ** → `public/images/faceMark/mole.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a small mole just below the outer corner of one eye.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**頬の傷** → `public/images/faceMark/scar.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a thin healed scar across one cheek.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**八重歯** → `public/images/faceMark/fang.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a slightly open smile showing one small pointed fang tooth.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**頬の赤み** → `public/images/faceMark/blush.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: naturally rosy, flushed cheeks.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ひげ** → `public/images/faceMark/beard.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a short, neatly trimmed beard and mustache.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**えくぼ** → `public/images/faceMark/dimple.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a subtle cheek dimple visible with a small closed-mouth smile.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**鼻筋のそばかす** → `public/images/faceMark/nosefreckles.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a small cluster of freckles only across the bridge of the nose.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**口元のほくろ** → `public/images/faceMark/lipmole.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a small dark beauty mark next to one corner of the mouth.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**眉の傷** → `public/images/faceMark/browscar.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a narrow healed scar cutting through one eyebrow.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**頬のあざ** → `public/images/faceMark/cheekbirthmark.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a flat muted rose birthmark on one cheek.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**フェイスペイント** → `public/images/faceMark/facepaint.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: two neat painted marks on each cheek in muted blue.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**口ひげ** → `public/images/faceMark/mustache.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a neat narrow mustache above the upper lip.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**あごひげ** → `public/images/faceMark/goatee.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a short pointed goatee just below the lips.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

### 髪

#### 髪型（カテゴリID: `hairstyle` / 45枚 / 構図: 胸から上・斜め前（髪の長さが分かるよう長髪は腰まで））

**坊主** → `public/images/hairstyle/buzz.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as a very short buzz cut. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ベリーショート** → `public/images/hairstyle/veryshort.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as a very short pixie cut. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ショート** → `public/images/hairstyle/short.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as short hair ending above the ears. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ツーブロック** → `public/images/hairstyle/twoblock.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as a two-block undercut: shaved short sides with longer hair on top. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**マッシュ** → `public/images/hairstyle/mash.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as a rounded mushroom cut with even length all around. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**オールバック** → `public/images/hairstyle/slicked.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as medium-short hair slicked straight back from the forehead. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ウルフカット** → `public/images/hairstyle/wolf.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as a layered wolf cut: shaggy short top and longer layers at the nape. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ボブ** → `public/images/hairstyle/bob.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as a chin-length bob cut. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ミディアム** → `public/images/hairstyle/medium.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as loose shoulder-length hair. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**セミロング** → `public/images/hairstyle/semilong.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as loose hair reaching just below the shoulder blades. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ロング** → `public/images/hairstyle/long.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as loose long hair reaching the middle of the back. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**スーパーロング** → `public/images/hairstyle/verylong.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as very long loose hair reaching the hips. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ポニーテール** → `public/images/hairstyle/ponytail.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as long hair tied in a single high ponytail at the back of the head. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ひとつ結び（低め）** → `public/images/hairstyle/lowtail.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as long hair tied in a single low ponytail at the nape. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**サイドテール** → `public/images/hairstyle/sidetail.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as long hair tied in a single ponytail on one side of the head. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ツインテール** → `public/images/hairstyle/twintails.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as long hair tied in two ponytails, one on each side of the head. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**お団子** → `public/images/hairstyle/bun.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as hair gathered into a single round bun on top of the head. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ダブルお団子** → `public/images/hairstyle/doublebun.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as hair gathered into two round buns, one on each side of the top of the head. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**三つ編み（1本）** → `public/images/hairstyle/braid.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as long hair in one thick braid hanging down the back. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**おさげ（2本）** → `public/images/hairstyle/twinbraids.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as long hair in two braids hanging in front of the shoulders. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ハーフアップ** → `public/images/hairstyle/halfup.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as long loose hair with the upper half tied back at the crown. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**アフロ** → `public/images/hairstyle/afro.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as a large, round afro. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ドレッドロックス** → `public/images/hairstyle/dreads.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as shoulder-length dreadlocks. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**クルーカット** → `public/images/hairstyle/crew.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as a crew cut with a short textured top and tightly tapered sides. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**シーザーカット** → `public/images/hairstyle/caesar.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as a short Caesar haircut with a short horizontal fringe. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**フェード** → `public/images/hairstyle/fade.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as a high fade blending into short straight hair on top. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**クイッフ** → `public/images/hairstyle/quiff.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as a tall soft quiff swept upward and backward at the front. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ポンパドール** → `public/images/hairstyle/pompadour.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as a rounded sculpted pompadour rising above shorter sides. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**マレット** → `public/images/hairstyle/mullet.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as a mullet with short sides and visibly long hair at the back of the neck. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**アシンメトリーボブ** → `public/images/hairstyle/asymbob.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as an asymmetrical bob with one side noticeably longer. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ロングボブ** → `public/images/hairstyle/lob.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as a blunt long bob just grazing the collarbones. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**前下がりボブ** → `public/images/hairstyle/stackedbob.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as an angled bob with a short stacked back and longer front points. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**シャギー** → `public/images/hairstyle/shag.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as a shag haircut with soft feathered layers around the jaw and crown. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**姫カット** → `public/images/hairstyle/hime.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as a hime cut with straight long hair and blunt jaw-length sidelocks. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ボウルカット** → `public/images/hairstyle/bowl.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as a short round bowl cut with a sharply defined straight lower edge. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**アンダーカットのお団子** → `public/images/hairstyle/undercutbun.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as a tight high bun and visibly shaved sides. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**シニヨン** → `public/images/hairstyle/lowbun.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as a neat low chignon twisted together at the nape. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**フレンチツイスト** → `public/images/hairstyle/frenchtwist.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as a sleek vertical French twist pinned at the back. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**編み込みクラウン** → `public/images/hairstyle/braidcrown.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as a single thick braid wrapped around the crown of the head. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ウォーターフォール編み** → `public/images/hairstyle/waterfall.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as a waterfall braid across one side with the rest of the hair hanging loose. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**コーンロウ** → `public/images/hairstyle/cornrows.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as close-to-scalp cornrow braids in clear neat rows. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ボックスブレイズ** → `public/images/hairstyle/boxbraids.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as shoulder-length box braids with visible squared scalp partings. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**バブルポニーテール** → `public/images/hairstyle/bubble.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as a ponytail divided into rounded bubble segments. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**フィッシュボーン** → `public/images/hairstyle/fishtail.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as a fishtail braid with an intricate compact herringbone weave. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**高めのお団子（アップ）** → `public/images/hairstyle/topknot.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as a loose oversized topknot with a tall vertical silhouette and a few escaped wisps. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

#### 前髪（カテゴリID: `bangs` / 12枚 / 構図: 顔のアップ・正面）

**ぱっつん** → `public/images/bangs/blunt.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: straight-cut blunt bangs ending just above the eyebrows.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**流し前髪** → `public/images/bangs/side.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: side-swept bangs falling diagonally across the forehead.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**センター分け** → `public/images/bangs/center.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: bangs parted in the center, framing both sides of the face.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**シースルー** → `public/images/bangs/seethrough.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: thin, sparse see-through bangs with the forehead partly visible.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**おでこ出し** → `public/images/bangs/none.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: no bangs, hair pulled back so the whole forehead is visible.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**目隠れ** → `public/images/bangs/covering.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: long bangs falling over and covering one eye.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**眉上ショートバング** → `public/images/bangs/micro.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: very short micro bangs high above the eyebrows.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**カーテンバング** → `public/images/bangs/curtain.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: long curtain bangs dramatically sweeping away on both sides of the face.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ラウンドバング** → `public/images/bangs/rounded.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: rounded bangs curving down toward both temples.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**束感バング** → `public/images/bangs/jagged.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: uneven piecey bangs divided into clear pointed locks.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**V字バング** → `public/images/bangs/vshape.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a fringe cut into a centered V point.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**斜めバング** → `public/images/bangs/asymmetric.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a blunt fringe cut on a visible diagonal from short to long.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

#### 髪質（カテゴリID: `hairTexture` / 11枚 / 構図: 胸から上・斜め前（髪の長さが分かるよう長髪は腰まで））

**ストレート** → `public/images/hairTexture/straight.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as medium-long, perfectly straight hair. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ゆるふわウェーブ** → `public/images/hairTexture/wavy.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as medium-long hair with soft, loose waves. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**強いカール** → `public/images/hairTexture/curly.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as medium-long hair with tight, springy curls. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**くせ毛・はね毛** → `public/images/hairTexture/messy.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as medium-long hair that is messy and unruly with flicked-out ends. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**アホ毛つき** → `public/images/hairTexture/ahoge.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as medium-long straight hair with a single strand sticking up and curving from the top of the head. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**つやのあるストレート** → `public/images/hairTexture/silky.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as silky straight hair with broad soft reflected highlights. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ゆるいカール** → `public/images/hairTexture/loosecurl.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as hair with broad loose ringlets that spiral at the ends. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**細かなコイル** → `public/images/hairTexture/coily.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as deep tightly coiled hair with small dense coils. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**クリンプ** → `public/images/hairTexture/crimp.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as hair in repeated tight zigzag crimps. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**軽い毛先** → `public/images/hairTexture/feathered.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as hair with soft airy feathered ends. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**濡れ髪風** → `public/images/hairTexture/wet.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, with medium brown hair (#6B4A35) styled as hair grouped into shiny wet-look strands. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

### 服装

#### 時代衣装・民族衣装（一式）（カテゴリID: `costume` / 23枚 / 構図: 全身・斜め前（衣装を着せたグレーのマネキン））

**十二単** → `public/images/costume/junihitoe.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-length catalog view, slightly three-quarter front, with room around the widest sleeves, headwear and hem.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a late-Heian Japanese jūnihitoe court ensemble with many softly colored layered collars, long sleeves and a trailing white mo skirt. Use historically informed fabric, colors and construction. Show the garments without props or weapons.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**束帯** → `public/images/costume/sokutai.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-length catalog view, slightly three-quarter front, with room around the widest sleeves, headwear and hem.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a late-Heian Japanese civil court sokutai with a dark round-neck outer robe, white wide trousers, black court cap and long trailing under-robe. Use historically informed fabric, colors and construction. Show the garments without props or weapons.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**狩衣** → `public/images/costume/kariginu.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-length catalog view, slightly three-quarter front, with room around the widest sleeves, headwear and hem.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a Heian-period Japanese kariginu ensemble with a loose round-neck outer garment, open underarm seams, gathered sleeve cords and a tall eboshi cap. Use historically informed fabric, colors and construction. Show the garments without props or weapons.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**直衣** → `public/images/costume/noshi.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-length catalog view, slightly three-quarter front, with room around the widest sleeves, headwear and hem.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a Heian-period Japanese nōshi court ensemble with a pale round-neck robe, wide sleeves and loose hakama trousers. Use historically informed fabric, colors and construction. Show the garments without props or weapons.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**水干** → `public/images/costume/suikan.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-length catalog view, slightly three-quarter front, with room around the widest sleeves, headwear and hem.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a Heian Japanese suikan outfit with a tied collar, broad sleeves and visible knotted decorations. Use historically informed fabric, colors and construction. Show the garments without props or weapons.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**唐の宮廷衣装** → `public/images/costume/tang.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-length catalog view, slightly three-quarter front, with room around the widest sleeves, headwear and hem.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a Tang-dynasty Chinese court ensemble with a short jacket, a high-waisted long skirt and a silk stole draped over both arms. Use historically informed fabric, colors and construction. Show the garments without props or weapons.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**南宋の褙子** → `public/images/costume/song.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-length catalog view, slightly three-quarter front, with room around the widest sleeves, headwear and hem.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a Southern Song Chinese ensemble with a long straight open-front beizi jacket, narrow sleeves and a wrapped skirt. Use historically informed fabric, colors and construction. Show the garments without props or weapons.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**元の帯腰の袍** → `public/images/costume/yuan.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-length catalog view, slightly three-quarter front, with room around the widest sleeves, headwear and hem.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a Yuan-dynasty Mongol robe with fitted sleeves and a distinctive broad tightly gathered waistband. Use historically informed fabric, colors and construction. Show the garments without props or weapons.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**コタルディ** → `public/images/costume/cotehardie.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-length catalog view, slightly three-quarter front, with room around the widest sleeves, headwear and hem.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a late-medieval western European côte-hardie, a fitted full-length gown with close sleeves and a row of small front buttons. Use historically informed fabric, colors and construction. Show the garments without props or weapons.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ウプランド** → `public/images/costume/houppelande.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-length catalog view, slightly three-quarter front, with room around the widest sleeves, headwear and hem.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing an early-15th-century Burgundian houppelande with a high collar, a belted full skirt and long, wide hanging sleeves. Use historically informed fabric, colors and construction. Show the garments without props or weapons.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**北欧の肩ひも付き衣装** → `public/images/costume/viking-dress.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-length catalog view, slightly three-quarter front, with room around the widest sleeves, headwear and hem.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a Viking Age Scandinavian wool strap dress over a linen underdress, fastened by two oval brooches. Use historically informed fabric, colors and construction. Show the garments without props or weapons.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ヴァイキングのチュニック** → `public/images/costume/viking-tunic.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-length catalog view, slightly three-quarter front, with room around the widest sleeves, headwear and hem.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a Viking Age Scandinavian belted wool tunic with long sleeves, straight trousers and plain leg wraps. Use historically informed fabric, colors and construction. Show the garments without props or weapons.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ビザンツ風の長衣** → `public/images/costume/byzantine.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-length catalog view, slightly three-quarter front, with room around the widest sleeves, headwear and hem.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a Byzantine-inspired straight-cut long tunic with vertical woven bands and a draped cloak, based on late-antique eastern Mediterranean textiles. Use historically informed fabric, colors and construction. Show the garments without props or weapons.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**セルジューク朝風の宮廷衣装** → `public/images/costume/seljuk.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-length catalog view, slightly three-quarter front, with room around the widest sleeves, headwear and hem.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a medieval Iranian court ensemble inspired by Seljuq art, with a crossed-front patterned silk caftan belted at the waist, fitted trousers and soft boots. Use historically informed fabric, colors and construction. Show the garments without props or weapons.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**マムルーク朝風の儀礼服** → `public/images/costume/mamluk.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-length catalog view, slightly three-quarter front, with room around the widest sleeves, headwear and hem.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a Mamluk-inspired ceremonial robe with a floor-length open silk layer, repeated ogival floral medallions and a plain ankle-length under-robe. Use historically informed fabric, colors and construction. Show the garments without props or weapons.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ティラーズ布の長衣** → `public/images/costume/tiraz.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-length catalog view, slightly three-quarter front, with room around the widest sleeves, headwear and hem.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing an early Islamic textile-inspired long-sleeved tunic with two subtle woven upper-arm bands and a simple outer wrap. Use historically informed fabric, colors and construction. Show the garments without props or weapons.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**大鎧** → `public/images/costume/oyoroi.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-length catalog view, slightly three-quarter front, with room around the widest sleeves, headwear and hem.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a Japanese samurai ō-yoroi with a box-shaped lacquered lamellar cuirass, broad rectangular shoulder guards, a four-sided divided skirt and a kabuto helmet. Use historically informed fabric, colors and construction. Show the garments without props or weapons.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**胴丸** → `public/images/costume/domaru.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-length catalog view, slightly three-quarter front, with room around the widest sleeves, headwear and hem.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a Japanese samurai dō-maru with a close-fitting wraparound lamellar cuirass fastened at the right side, a many-panel skirt and a simple kabuto helmet. Use historically informed fabric, colors and construction. Show the garments without props or weapons.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**腹巻（甲冑）** → `public/images/costume/haramaki.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-length catalog view, slightly three-quarter front, with room around the widest sleeves, headwear and hem.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a Japanese haramaki-style lacquered lamellar armor with a close wraparound torso and an opening up the back, plus a divided skirt. Use historically informed fabric, colors and construction. Show the garments without props or weapons.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ʻAhu ʻula（羽根のケープ）** → `public/images/costume/ahuula.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-length catalog view, slightly three-quarter front, with room around the widest sleeves, headwear and hem.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a Native Hawaiian aliʻi ceremonial ensemble with a curved ʻahu ʻula feather cloak, natural red and yellow geometric featherwork and a plain barkcloth wrap. Use historically informed fabric, colors and construction. Show the garments without props or weapons.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**Pāʻū（カパの巻きスカート）** → `public/images/costume/pau.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-length catalog view, slightly three-quarter front, with room around the widest sleeves, headwear and hem.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a Native Hawaiian pāʻū wrapped skirt in ochre kapa barkcloth, with hand-stamped geometric bands and a simple opaque neutral display top. Use historically informed fabric, colors and construction. Show the garments without props or weapons.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**Taʻovala（腰に巻く敷物）** → `public/images/costume/taovala.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-length catalog view, slightly three-quarter front, with room around the widest sleeves, headwear and hem.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a Tongan formal ensemble with a rectangular woven pandanus taʻovala waist mat tied with a cord over a long plain tupenu wrap and a collared shirt. Use historically informed fabric, colors and construction. Show the garments without props or weapons.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**コロワイ（マオリの外套）** → `public/images/costume/korowai.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-length catalog view, slightly three-quarter front, with room around the widest sleeves, headwear and hem.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a Māori korowai-inspired rectangular woven flax cloak with conspicuous dark decorative tassels, displayed over a neutral plain outfit. Use historically informed fabric, colors and construction. Show the garments without props or weapons.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

#### 水着（カテゴリID: `swimwear` / 56枚 / 構図: 平置き・真上（衣類のみ））

**ワンピース水着** → `public/images/swimwear/onepiece.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a classic one-piece swimsuit with a scoop neckline and broad shoulder straps. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ハイネックワンピース** → `public/images/swimwear/highneck.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a sleeveless high-neck one-piece swimsuit with a high rounded neckline and regular leg openings. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ビキニ** → `public/images/swimwear/bikini.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a two-piece bikini with a structured triangle top and regular-rise bottoms. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ハイウエストビキニ** → `public/images/swimwear/highwaist.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a two-piece bikini with a supportive straight-edged top and conspicuously high-waisted bottoms. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**タンキニ** → `public/images/swimwear/tankini.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a tankini set with a hip-length sleeveless swim tank and separate swim bottoms. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**スイムドレス** → `public/images/swimwear/swimdress.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a one-piece swim dress with a short flared skirt over built-in swim briefs. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ホルターネックワンピース** → `public/images/swimwear/halter.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a one-piece swimsuit with straps tied around the back of the neck. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ワンショルダー水着** → `public/images/swimwear/oneshoulder.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show an asymmetrical one-piece swimsuit with exactly one wide shoulder strap. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**バンドゥビキニ** → `public/images/swimwear/bandeaubikini.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a two-piece swim set with a strapless tube bandeau and regular brief bottoms. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**スイムスカートセット** → `public/images/swimwear/swimskirt.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a sleeveless swim top and separate flared swim skirt with shorts peeking underneath. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**サイドリボンビキニ** → `public/images/swimwear/tie-side.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a bikini with a camisole-style top and swim briefs tied with visible bows at both hips. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ホルターネックビキニ** → `public/images/swimwear/halter-bikini.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a halter bikini with broad fabric ties at the neck and plain mid-rise swim briefs. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ラップビキニ** → `public/images/swimwear/wrap-bikini.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a bikini set with a cross-front wrap top and high-rise swim briefs. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**スポーツビキニ** → `public/images/swimwear/sport-bikini.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a sporty bikini with a broad underband and fitted square-leg swim shorts. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**フリルビキニ** → `public/images/swimwear/ruffle-bikini.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show an off-the-shoulder bikini with a broad ruffle across the top and separate swim briefs. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**レトロワンピース水着** → `public/images/swimwear/retro-onepiece.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a retro one-piece swimsuit with contrast piping, sweetheart neckline and boy-leg cut. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**深い背中開きワンピース** → `public/images/swimwear/scoopback.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a one-piece swimsuit with a deep U-shaped scoop back, displayed from the back. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**キーホールワンピース** → `public/images/swimwear/keyhole.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a one-piece swimsuit with a high neck and a small teardrop-shaped keyhole below the collar. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**競泳用ワンピース** → `public/images/swimwear/racerback.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a streamlined racing one-piece swimsuit with wide straps and a visible racerback cut. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**競泳用ニースキン** → `public/images/swimwear/kneeskin.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a sleeveless competitive kneeskin swimsuit extending to just above the knees with fitted legs. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**競泳ブリーフ** → `public/images/swimwear/swimbriefs.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of low-drag competition swim briefs with high-cut sides and a drawstring waist. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ジャマー** → `public/images/swimwear/jammer.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of fitted racing swim jammers from the waist to just above the knee. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**スクエアレッグ** → `public/images/swimwear/squareleg.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show fitted square-cut swimming trunks with very short rectangular legs. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**前開き競泳水着** → `public/images/swimwear/zipracer.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a sleeveless high-neck competitive swimsuit with a visible long front zipper. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**細ストラップ競泳水着** → `public/images/swimwear/thinstrap-racer.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a racing one-piece swimsuit with two narrow shoulder straps and a high-cut leg. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ダブルストラップ競泳水着** → `public/images/swimwear/double-strap.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a competitive one-piece swimsuit with two parallel thin straps on each shoulder. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**オープンバック競泳水着** → `public/images/swimwear/openback-racer.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a competition one-piece swimsuit with a large round back opening and a single horizontal joining strap above it, displayed from the back. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**水球用ワンピース** → `public/images/swimwear/waterpolo.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a high-collared water polo swimsuit with broad armholes and a prominent back zipper, displayed from the back. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**アクアフィットネス水着** → `public/images/swimwear/aquafit.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a short-sleeved one-piece aqua-fitness suit with short legs and a contrast front zipper. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ミドル丈ジャマー** → `public/images/swimwear/midjammer.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of fitted mid-thigh swim jammers with a wide elastic waist and a contrast side stripe. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**抵抗トレーニング用スイムショーツ** → `public/images/swimwear/dragshorts.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of loose swim training drag shorts with a visibly coarse mesh outer shell over an opaque inner lining. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**スイムトランクス** → `public/images/swimwear/trunks.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of loose mid-thigh swim trunks with a gathered elastic waistband and an exterior drawstring. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ボードショーツ** → `public/images/swimwear/boardshorts.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of knee-length boardshorts with a flat lace-up waistband and a small flap cargo pocket. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ラッシュガードセット** → `public/images/swimwear/rashguard.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a long-sleeved rash guard with separate mid-thigh swim shorts. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**長袖サーフスーツ** → `public/images/swimwear/surfsuit.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a long-sleeved one-piece surf swimsuit with a short front zipper and brief-cut legs. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**半袖ラッシュガードセット** → `public/images/swimwear/rashshort.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a short-sleeved rash guard and separate straight-leg swim shorts. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**フード付きラッシュガード** → `public/images/swimwear/waverash.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a hooded zip rash guard and separate knee-length boardshorts. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ショート丈スイムショーツ** → `public/images/swimwear/quickdry-short.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of short quick-drying swim shorts with a gathered waist and short rounded legs. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**水陸両用ハイブリッドショーツ** → `public/images/swimwear/hybrid-short.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of straight hybrid swim shorts with chino-style pockets, belt loops and a flat waistband. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**スカラップボードショーツ** → `public/images/swimwear/scallop-board.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of boardshorts with an obvious side scallop hem, contrasting piping and a flat laced waist. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ハイライズボードショーツ** → `public/images/swimwear/highrise-board.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of high-waisted boardshorts with a broad shaped waist and mid-thigh legs. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**クロップドラッシュガードセット** → `public/images/swimwear/crop-rash.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a cropped long-sleeve rash guard and separate high-rise swim shorts. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**前開きスイムシャツセット** → `public/images/swimwear/zip-swimshirt.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a short-sleeve swim shirt with a full-length separating front zipper and separate straight swim shorts. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ノースリーブサーフスーツ** → `public/images/swimwear/sleeveless-surf.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a sleeveless surf one-piece in smooth swim fabric with a front half-zip and fitted mid-thigh legs. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**フード付きフルカバー水着** → `public/images/swimwear/fullcoverage.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a full-coverage swim set with a separate fitted swim hood, a long-sleeved tunic and ankle-length swim leggings. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ショーティー・ウェットスーツ** → `public/images/swimwear/shorty.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a shorty neoprene wetsuit with short sleeves, mid-thigh legs and a front zipper. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**フルウェットスーツ** → `public/images/swimwear/wetsuit.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a full-length neoprene wetsuit with long sleeves, ankle-length legs, a zip front and reinforced knee panels. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**スイムレギンスセット** → `public/images/swimwear/swimleggings.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a sleeveless swim top with separate slim ankle-length swim leggings. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ロングジョン・ウェットスーツ** → `public/images/swimwear/longjohn.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a sleeveless neoprene wetsuit with full-length legs and a chest zipper. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**長袖スプリングスーツ** → `public/images/swimwear/spring.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a long-sleeved neoprene wetsuit with short mid-thigh legs and a visible zipper. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**七分丈フルカバー水着** → `public/images/swimwear/capri-cover.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a long-sleeve swim tunic and separate calf-length capri swim leggings with a compact swim cap. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**フレアチュニック水着** → `public/images/swimwear/flared-cover.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a long-sleeved swim tunic with a visibly flared knee-length skirt and separate full-length swim leggings. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**フード一体型ウェットスーツ** → `public/images/swimwear/hooded-wetsuit.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a full-length neoprene wetsuit with a permanently attached hood, long sleeves and reinforced knees. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ツーピース・ウェットスーツ** → `public/images/swimwear/two-piece-wetsuit.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a two-piece neoprene diving suit with separate zip-front jacket and full-leg sleeveless long john. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**背面ファスナー・ウェットスーツ** → `public/images/swimwear/backzip-wetsuit.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a full-leg long-sleeved neoprene wetsuit with a central back zipper and visibly long pull cord, displayed from the back. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**半袖フルレッグ・ウェットスーツ** → `public/images/swimwear/shortsleeve-full.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a short-sleeved neoprene wetsuit with ankle-length legs and contrasting knee patches. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

#### トップス（カテゴリID: `tops` / 66枚 / 構図: 頭〜膝・正面（グレーのマネキンに着用））

**Tシャツ** → `public/images/tops/tshirt.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a plain short-sleeved crew-neck T-shirt, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**パーカー** → `public/images/tops/hoodie.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a pullover hoodie with the hood down, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**タンクトップ** → `public/images/tops/tanktop.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a plain sleeveless tank top, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ジャージ** → `public/images/tops/jersey.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a zip-up track jacket, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ポロシャツ** → `public/images/tops/polo.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a short-sleeved polo shirt with a soft collar and two-button placket, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ヘンリーネック** → `public/images/tops/henley.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a long-sleeved henley with a round collarless neckline and three buttons, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**スウェット** → `public/images/tops/sweatshirt.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a plain crew-neck sweatshirt with ribbed hem, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**チュニック** → `public/images/tops/tunic.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a loose longline tunic with simple three-quarter sleeves, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ペプラムトップス** → `public/images/tops/peplum.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a fitted top with a short flared peplum, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**キャミソール** → `public/images/tops/camisole.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing an opaque camisole with narrow shoulder straps, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ボートネック** → `public/images/tops/boatneck.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a long-sleeved top with a broad shallow boat neckline, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ラグランTシャツ** → `public/images/tops/raglan-tee.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a three-quarter sleeve raglan T-shirt with contrast sleeves and clearly diagonal shoulder seams, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ポケットTシャツ** → `public/images/tops/pocket-tee.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a short-sleeved crew-neck T-shirt with a prominent single chest patch pocket, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ロングスリーブTシャツ** → `public/images/tops/long-tee.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a lightweight long-sleeved cotton T-shirt with a round collar and straight, plain hem, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**オフショルダートップ** → `public/images/tops/off-shoulder.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing an opaque off-the-shoulder top with a straight gathered neckline and short puff sleeves, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**アシンメトリートップ** → `public/images/tops/asym-top.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing an asymmetrical long-sleeved top with a slanted hem falling low on one side, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ドルマンスリーブトップ** → `public/images/tops/dolman.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a dolman-sleeve top with wide low armholes and narrow ribbed wrist cuffs, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ラガーシャツ** → `public/images/tops/rugby.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a long-sleeved rugby shirt with a white collar and two broad contrast bands, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**前開きパーカー** → `public/images/tops/zip-hoodie.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a zip-front hoodie with a visible full-length zipper, hood down and two separate pouch pockets, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ニット・セーター** → `public/images/tops/sweater.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a crew-neck cable-knit sweater, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**タートルネック** → `public/images/tops/turtleneck.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a fitted long-sleeved turtleneck, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**Vネックニット** → `public/images/tops/vneck.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a plain V-neck sweater with ribbed cuffs, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ニットベスト** → `public/images/tops/knitvest.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a sleeveless V-neck sweater vest over a plain white shirt, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ハーフジップニット** → `public/images/tops/halfzip-knit.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a half-zip knitted pullover with a tall ribbed collar and a zipper down to the chest, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**モックネックニット** → `public/images/tops/mockneck-knit.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a slim lightweight mock-neck knit with a short standing collar and fitted sleeves, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**クロシェニットトップ** → `public/images/tops/crochet-top.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing an opaque-lined openwork crochet top with visible looping stitches and scalloped trim, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**カシュクールニット** → `public/images/tops/wrap-knit.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a fitted wrap cardigan top with two crossing front panels and a narrow tie at the waist, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**シャツ（襟付き）** → `public/images/tops/shirt.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a long-sleeved collared button-up shirt, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ブラウス** → `public/images/tops/blouse.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a soft blouse with a small frilled collar, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ベスト** → `public/images/tops/waistcoat.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a fitted button-front waistcoat over a plain white shirt, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**スタンドカラーシャツ** → `public/images/tops/stand-shirt.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a stand-collar button-front shirt with long sleeves and a narrow upright collar band, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**開襟シャツ** → `public/images/tops/camp-shirt.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a short-sleeved camp-collar shirt with an open flat collar and a loose straight hem, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ウエスタンシャツ** → `public/images/tops/western-shirt.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a western shirt with pointed shoulder yokes, pearl-style snap buttons and two flap chest pockets, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ボウタイブラウス** → `public/images/tops/bow-blouse.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a soft blouse with a prominent tied fabric bow at the neck, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ピンタックブラウス** → `public/images/tops/pintuck-blouse.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a high-neck blouse with neat vertical pintucks across the chest and a plain buttoned front, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ビショップスリーブブラウス** → `public/images/tops/bishop-blouse.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a blouse with full bishop sleeves gathered into long narrow cuffs, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**パフスリーブブラウス** → `public/images/tops/puff-blouse.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a blouse with a square neckline and dramatically rounded short puff sleeves, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ラップブラウス** → `public/images/tops/wrap-blouse.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a woven wrap blouse with a diagonal overlap and a wide waist tie, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ワンピース（膝丈）** → `public/images/tops/onepiece.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a simple knee-length one-piece dress with short sleeves (top and skirt in one piece), with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ロングドレス** → `public/images/tops/longdress.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing an elegant floor-length gown, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**オーバーオール** → `public/images/tops/overalls.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a full-length pair of bib overalls with fastened shoulder straps over a plain white T-shirt, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ジャンプスーツ** → `public/images/tops/jumpsuit.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a utility jumpsuit with short sleeves and straight full-length legs, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**シャツワンピース** → `public/images/tops/shirtdress.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a knee-length shirt dress with collar, full button placket and tie waist, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ジャンパースカート** → `public/images/tops/pinafore.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a knee-length pinafore worn over a plain fitted white blouse, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ラップワンピース** → `public/images/tops/wrapdress.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a knee-length wrap dress with V neckline and a side tie, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**スリップワンピース** → `public/images/tops/slip-dress.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing an opaque satin midi slip dress with fine shoulder straps and softly draped fabric, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**エンパイアワンピース** → `public/images/tops/empire-dress.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a floor-length empire-waist dress with a seam directly under the bust and a long soft skirt, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**シフトワンピース** → `public/images/tops/shift-dress.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a sleeveless knee-length shift dress with a straight unbelted silhouette and a high round neckline, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ローウエストワンピース** → `public/images/tops/dropped-waist.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a dropped-waist knee-length dress with a low hip seam and a flared skirt, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**タートルネックニットワンピース** → `public/images/tops/knit-dress.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a calf-length rib-knit dress with a folded turtleneck and fitted long sleeves, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**スウェットワンピース** → `public/images/tops/sweat-dress.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing an oversized crew-neck sweatshirt dress with dropped shoulders, ribbed cuffs and an above-knee hem, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**段切り替えワンピース** → `public/images/tops/tiered-dress.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a sleeveless mid-calf dress with a fitted bodice and a three-tier gathered skirt, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ショートオーバーオール** → `public/images/tops/short-overalls.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a pair of short bib overalls with fastening straps and mid-thigh legs over a plain white T-shirt, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ロンパース** → `public/images/tops/romper.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a short-sleeved romper with an elastic waist and straight above-knee shorts, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ホルターネックロングドレス** → `public/images/tops/halter-gown.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a full-length halter-neck evening gown with a fitted bodice and a lightly flared floor-length skirt, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**セーラー服** → `public/images/tops/sailor.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a Japanese sailor-style school uniform top with a large square sailor collar and a neckerchief, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**学ラン** → `public/images/tops/gakuran.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a Japanese gakuran school uniform jacket with a standing collar and a single row of buttons, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**着物** → `public/images/tops/kimono.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a traditional Japanese kimono with an obi sash (full length), with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**チャイナ服** → `public/images/tops/china.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a cheongsam (Chinese dress) with a mandarin collar and side slit, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ローブ（魔法使い風）** → `public/images/tops/robe.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a long, loose fantasy wizard robe with wide sleeves, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**鎧** → `public/images/tops/armor.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing fantasy knight plate armor covering the torso and arms, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**メイド服** → `public/images/tops/maid.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a classic maid outfit: dark dress with a white apron and white collar, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**スモック** → `public/images/tops/smock.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a loose work smock with gathered cuffs and front pockets, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**スクラブトップ** → `public/images/tops/scrub-top.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a plain short-sleeved V-neck medical scrub top with two large waist patch pockets, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**コックコート** → `public/images/tops/chef-top.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a white double-breasted chef jacket with two distinct rows of buttons and a short standing collar, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ワークシャツ** → `public/images/tops/work-shirt.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a boxy short-sleeved work shirt with two large flap chest pockets and a button placket, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

#### ボトムス（カテゴリID: `bottoms` / 46枚 / 構図: 腰〜足先・正面（グレーのマネキンに着用））

**ジーンズ** → `public/images/bottoms/jeans.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing straight-leg indigo denim jeans, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**スラックス** → `public/images/bottoms/slacks.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing tailored straight slacks with a center crease, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ワイドパンツ** → `public/images/bottoms/wide.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing loose, wide-leg trousers, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**カーゴパンツ** → `public/images/bottoms/cargo.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing cargo pants with large side pockets, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**スウェットパンツ** → `public/images/bottoms/sweatpants.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing jogger sweatpants with elastic cuffs, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**袴** → `public/images/bottoms/hakama.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing traditional Japanese hakama trousers with wide pleated legs, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**スキニーデニム** → `public/images/bottoms/skinny.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a pair of tightly fitted indigo jeans with tapered ankles, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**フレアデニム** → `public/images/bottoms/flaredjeans.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a pair of indigo jeans that flare widely below the knee, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**チノパン** → `public/images/bottoms/chinos.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a pair of straight sand-colored cotton chinos with slanted hip pockets, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**レギンスパンツ** → `public/images/bottoms/leggings.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a pair of opaque close-fitting black full-length leggings, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**トレンカ** → `public/images/bottoms/stirrup.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a pair of fitted charcoal leggings with visible straps under the arches, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**テーパードパンツ** → `public/images/bottoms/tapered.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a pair of pleated tapered trousers with a relaxed hip and distinctly narrow cuffs, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ブーツカットスラックス** → `public/images/bottoms/bootcut.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a pair of smooth bootcut slacks with a slight flare below the knee and a pressed crease, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**アンクル丈スラックス** → `public/images/bottoms/ankle-slacks.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a pair of tidy straight ankle-length slacks ending above both ankle bones, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**カプリパンツ** → `public/images/bottoms/capri.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a pair of close-cut calf-length capri pants with a short slit at each hem, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**パラッツォパンツ** → `public/images/bottoms/palazzo.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a pair of flowing palazzo trousers with extremely wide full-length legs, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ペーパーバッグウエストパンツ** → `public/images/bottoms/paperbag.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a pair of paperbag-waist trousers with a gathered ruffle above a tied fabric belt, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**サルエルパンツ** → `public/images/bottoms/harem.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a pair of harem trousers with a visibly dropped crotch, full draped legs and narrow ankle cuffs, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**バレルレッグパンツ** → `public/images/bottoms/barrel.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a pair of barrel-leg trousers with curved outer seams, wider knees and tapered ankles, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**カーペンターパンツ** → `public/images/bottoms/carpenter.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a pair of straight indigo carpenter jeans with a hammer loop and a long side utility pocket, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ダメージデニム** → `public/images/bottoms/rip-jeans.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a pair of relaxed washed indigo jeans with two clearly visible distressed knee openings, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**サイドラインパンツ** → `public/images/bottoms/stripe-track.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a pair of straight track pants with a single broad contrasting stripe down each outer leg, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**コーデュロイパンツ** → `public/images/bottoms/corduroy.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a pair of straight corduroy trousers with clearly visible wide vertical wales, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**リネンイージーパンツ** → `public/images/bottoms/linen-drawstring.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a pair of loose lightweight linen trousers with a gathered drawstring waist and relaxed hems, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ショートパンツ** → `public/images/bottoms/shorts.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing shorts ending mid-thigh, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**キュロット** → `public/images/bottoms/culottes.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a pair of knee-length culottes with wide divided legs, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**バミューダパンツ** → `public/images/bottoms/bermuda.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a pair of tailored knee-length Bermuda shorts, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ドルフィンショーツ** → `public/images/bottoms/dolphin.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a pair of short dolphin shorts with rounded side hems and contrasting edge piping, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ランニングスプリットショーツ** → `public/images/bottoms/split-running.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a pair of lightweight running shorts with deep split outer hems and colored panel accents, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**裾ロールアップデニムショーツ** → `public/images/bottoms/cuffed-denim.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a pair of mid-thigh indigo denim shorts with clearly turned-up cuffs, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**カーゴショーツ** → `public/images/bottoms/cargo-shorts.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a pair of above-knee cargo shorts with two visible pleated flap pockets, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**プリーツスカート（ミニ）** → `public/images/bottoms/pleated.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a pleated miniskirt ending mid-thigh, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**フレアスカート（膝丈）** → `public/images/bottoms/flare.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a knee-length flared skirt, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ロングスカート** → `public/images/bottoms/longskirt.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing an ankle-length long skirt, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**タイトスカート** → `public/images/bottoms/tight.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a knee-length fitted pencil skirt, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**スコート** → `public/images/bottoms/skort.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing an athletic skort with a short wrap panel and built-in shorts visible at the side, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**デニムスカート** → `public/images/bottoms/denimskirt.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing an indigo A-line denim skirt with a front button placket, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ティアードスカート** → `public/images/bottoms/tiered.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing an ankle-length skirt of three gathered tiers, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ラップスカート** → `public/images/bottoms/wrapskirt.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a calf-length wrap skirt with an asymmetrical overlap and side fastening, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**バルーンスカート** → `public/images/bottoms/balloonskirt.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a knee-length balloon skirt with a rounded tucked-under hem, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**マーメイドスカート** → `public/images/bottoms/mermaid.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a fitted ankle-length mermaid skirt that flares broadly below the knees, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ボックスプリーツミディスカート** → `public/images/bottoms/boxpleat-midi.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a calf-length skirt with large structured box pleats, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**バイアスカットスカート** → `public/images/bottoms/bias-slip.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a softly draped bias-cut satin midi skirt with a smooth waist and gentle folds, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**サーキュラーミニスカート** → `public/images/bottoms/circle-mini.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a short circular skirt with fullness all the way around and a smooth waistband, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**前スリットスカート** → `public/images/bottoms/frontslit.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a straight midi skirt with a prominent center-front slit rising from the hem, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ハンカチーフヘムスカート** → `public/images/bottoms/handkerchief.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing an asymmetric midi skirt with several pointed handkerchief hems of different lengths, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

#### アウター（カテゴリID: `outer` / 44枚 / 構図: 頭〜膝・正面（グレーのマネキンに着用））

**ブレザー** → `public/images/outer/blazer.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing an open school-style blazer over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**スーツジャケット** → `public/images/outer/suit.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a tailored business suit jacket, buttoned over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**デニムジャケット** → `public/images/outer/denim.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing an open indigo denim jacket over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**レザージャケット** → `public/images/outer/leather.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a black leather biker jacket over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ボンバージャケット** → `public/images/outer/bomber.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a cropped bomber jacket with a ribbed collar, ribbed hem and front zipper over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**マウンテンパーカー** → `public/images/outer/parka.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a hip-length hooded mountain parka with large flap pockets over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ウィンドブレーカー** → `public/images/outer/windbreaker.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a lightweight zip windbreaker with a high collar and elastic cuffs over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**フリースジャケット** → `public/images/outer/fleece.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a fleece zip jacket with a stand collar and visible soft pile over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**キルティングジャケット** → `public/images/outer/quilted.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a collarless lightweight jacket with large diamond quilting over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**フィールドジャケット** → `public/images/outer/field.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a hip-length field jacket with a tall stand collar and four broad flap pockets over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**サファリジャケット** → `public/images/outer/safari.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a belted safari jacket with a notched collar, shoulder tabs and patch pockets over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**コーチジャケット** → `public/images/outer/coach.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a nylon coach jacket with a pointed collar, snap front and drawcord hem over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**シングルライダース** → `public/images/outer/cafe-racer.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a straight-zip black café-racer leather jacket with a short band collar and two horizontal chest zippers over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**スタジアムジャンパー** → `public/images/outer/varsity.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a varsity jacket with contrast sleeves, a snap front and striped ribbed cuffs, without any logos over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ボア襟デニムジャケット** → `public/images/outer/sherpa-denim.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing an indigo denim jacket with a thick cream sherpa collar and matching cuff lining over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ツイードショートジャケット** → `public/images/outer/tweed-crop.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a collarless cropped tweed jacket with textured woven cloth and small front buttons over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**アノラック** → `public/images/outer/anorak.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a pullover hooded anorak with a short zipper and a prominent front kangaroo pocket over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**トレンチコート** → `public/images/outer/trench.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a belted knee-length trench coat over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ダウンジャケット** → `public/images/outer/down.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a quilted puffer down jacket over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**白衣** → `public/images/outer/labcoat.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing an open white lab coat over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**レインコート** → `public/images/outer/raincoat.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a knee-length hooded raincoat with a single line of snap fasteners over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ダッフルコート** → `public/images/outer/duffle.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a hooded duffle coat with prominent toggle fasteners over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ピーコート** → `public/images/outer/peacoat.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a short double-breasted peacoat with broad notched lapels over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**チェスターコート** → `public/images/outer/overcoat.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a long straight single-breasted Chesterfield coat over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ベルテッドラップコート** → `public/images/outer/wrapcoat.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a long wool wrap coat with a wide shawl collar and a soft belt tied around the waist over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**フード付きガウンコート** → `public/images/outer/hood-wrap.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing an ankle-length hooded robe coat with a broad hood, raglan sleeves and a matching fabric tie over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**コクーンコート** → `public/images/outer/cocoon.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a knee-length cocoon coat with rounded shoulders, curved side seams and a tapered hem over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**オフィサーコート** → `public/images/outer/officer.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a formal long officer-style coat with a tall stand collar, shoulder tabs and two straight rows of buttons over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ロングパファーコート** → `public/images/outer/maxipuffer.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a long quilted puffer coat extending almost to the ankles with broad horizontal quilted channels over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**テディコート** → `public/images/outer/teddy.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing an oversized knee-length teddy coat in thick curly pile, with large lapels and side pockets over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**レインポンチョ** → `public/images/outer/rain-poncho.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a waterproof rain poncho with a hood, side snaps and a broad straight draped hem over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**スタンドカラーコート** → `public/images/outer/standcoat.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a knee-length stand-collar coat with a high closed neck and a concealed button placket over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**カーディガン** → `public/images/outer/cardigan.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing an open knit cardigan over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**羽織** → `public/images/outer/haori.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing an open traditional Japanese haori jacket over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**マント** → `public/images/outer/cape.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a long cape fastened at the neck, reaching the knees over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ポンチョ** → `public/images/outer/poncho.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a draped poncho with a pointed hem and open arm sides over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ボレロ** → `public/images/outer/bolero.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a short open bolero jacket ending high above the waist over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ユーティリティベスト** → `public/images/outer/utilityvest.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a sleeveless utility vest with multiple front flap pockets over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**フリースベスト** → `public/images/outer/fleece-vest.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a sleeveless zip fleece vest with a stand collar and visible soft pile over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ニットショール** → `public/images/outer/knit-shawl.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a triangular knitted shawl draped around the shoulders with a softly fringed edge over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**シュラッグ** → `public/images/outer/shrug.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a very short knitted shrug covering the shoulders and arms and leaving the front of the torso open over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ロングニットガウン** → `public/images/outer/knit-duster.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing an open-front ankle-length knitted duster with a straight hem and unfastened front panels over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**パファーベスト** → `public/images/outer/puffer-gilet.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a sleeveless quilted puffer gilet with a tall collar and broad padded horizontal channels over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**透かし編みロング羽織** → `public/images/outer/sheer-layer.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a knee-length openwork knit layer with wide sleeves and a clearly visible opaque plain outfit underneath over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

#### 下着（ブラジャー・カップ付きインナー）（カテゴリID: `bra` / 34枚 / 構図: 平置き・真上（衣類のみ））

**ブラジャー（スタンダード）** → `public/images/bra/standard.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a standard opaque full-cup bra with two softly molded cups, a narrow center bridge and two adjustable shoulder straps. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ノンワイヤーブラ** → `public/images/bra/wireless.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a soft wireless bra with two triangular fabric cups, a V neckline, broad soft elastic underband and shoulder straps. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**フロントホックブラ** → `public/images/bra/frontclose.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a bra with a clearly visible clasp at the center front. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**シームレスブラ** → `public/images/bra/seamless.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a smooth seamless bra with bonded edges and broad integrated straps. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**Tシャツブラ** → `public/images/bra/tshirt.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a T-shirt bra with plain molded cups and smooth hidden seams. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ブラレット** → `public/images/bra/bralette.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show an unstructured triangle cotton bralette with thin straps and a narrow elastic band. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**リラックスブラ** → `public/images/bra/lounge.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a soft knit lounge bra with a wide elastic hem and scooped back. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**脇ホックブラ** → `public/images/bra/side-hook.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a soft bra with the fastening shown clearly on one wide side panel. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**リブコットンブラ** → `public/images/bra/cotton-rib.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a cotton bra with vertical ribbed knit, softly seamed cups and a narrow band. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**授乳用ブラ** → `public/images/bra/nursing.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a plain nursing bra with two distinct release clips where the cups meet the shoulder straps. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**取り外しパッド付きブラ** → `public/images/bra/pad-pocket.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a soft pull-on bra with removable pads, one plain removable pad laid beside it. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**クロスフロントブラ** → `public/images/bra/cross-wrap.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a cross-front wrap bra with two smooth overlapping fabric panels. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**スポーツブラ** → `public/images/bra/sports.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a high-neck sports bra with a broad seamless front panel, wide supportive straps and a visible racerback band. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**前開きスポーツブラ** → `public/images/bra/zip.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a high-support sports bra with a prominent full-length front zipper. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**メッシュバック・スポーツブラ** → `public/images/bra/mesh-back.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a sports bra with a distinct fine gray mesh ventilation panel across the upper back, displayed from the back. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ハイネックスポーツブラ** → `public/images/bra/highneck-sport.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a high-neck sports bra with a broad bottom band and firm wide shoulder straps. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**長めの前開きスポーツブラ** → `public/images/bra/longline-zip-sport.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a longline sports bra with an extended ribbed bottom band and a full separating front zipper. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ストラップレスブラ** → `public/images/bra/strapless.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show an opaque strapless bra with two structured cups, a wide support band and absolutely no straps. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ハーフカップブラ** → `public/images/bra/demi.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a demi-cup bra with shallow rounded cups and close-set adjustable straps. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**バルコネットブラ** → `public/images/bra/balconette.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a balconette bra with a nearly straight neckline, lift seams and widely spaced straps. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**プランジブラ** → `public/images/bra/plunge.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a plunge bra with a deeply dipping V neckline and a very low center bridge. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ロングラインブラ** → `public/images/bra/longline.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a longline bra with molded cups and a broad structured band extending well below the bust. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**バンドゥブラ** → `public/images/bra/bandeau.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a strap-free bandeau bra with a straight tube-shaped fabric panel and no separate cups. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ミニマイザーブラ** → `public/images/bra/minimizer.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a minimizer bra with full-coverage low-profile cups, broad sides and wide straps. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**マルチウェイブラ** → `public/images/bra/convertible.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a smooth molded bra with removable straps crossed visibly behind it. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**レーサーバックブラ** → `public/images/bra/racerback.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a molded cup bra with a clearly visible Y-shaped racerback behind the cups. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**プッシュアップブラ** → `public/images/bra/pushup.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a push-up bra with deep molded cups and visible padded lower edges. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ホルターネックブラ** → `public/images/bra/halterneck.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a halter-neck bra with a single broad strap forming an uninterrupted loop above the cups. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ワンショルダーブラ** → `public/images/bra/onestrap.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show an asymmetrical bra with exactly one broad diagonal shoulder strap. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**スクエアネックブラ** → `public/images/bra/square-neck.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a soft square-neck bra with straight broad straps and a square neckline. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**カップ付きキャミソール** → `public/images/bra/bracami.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a hip-length camisole with narrow straps and a built-in shelf bra. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**カップ付きタンクトップ** → `public/images/bra/builtintank.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a hip-length tank top with broad shoulder straps and a built-in shelf bra. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**カップ付き半袖インナー** → `public/images/bra/bra-tee.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a fitted short-sleeve undershirt with subtle built-in bra-cup seams and an opaque scoop neckline. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**カップ付きスリップ** → `public/images/bra/bra-slip.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show an opaque knee-length slip with built-in cups, a straight hem and narrow straps. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

#### 下着（ショーツ・パンツ）（カテゴリID: `underwear` / 34枚 / 構図: 平置き・真上（衣類のみ））

**ショーツ（レギュラー）** → `public/images/underwear/shorts.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show regular-rise hipster shorts-style panties with a low-rise soft waistband, broad sides and short horizontal leg openings. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ハイウエストショーツ** → `public/images/underwear/highrise.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show high-waisted shorts-style panties with a conspicuously tall waist panel and moderately shaped leg openings. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ビキニショーツ** → `public/images/underwear/bikini.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of low-rise bikini briefs with narrow side panels and a high-cut leg. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ボーイレッグショーツ** → `public/images/underwear/boyshorts.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of fitted boyshorts with short nearly horizontal leg openings and a smooth front. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**シームレスショーツ** → `public/images/underwear/seamless.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of seamless mid-rise briefs with bonded, laser-cut edges and no raised waistband. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**Tバック** → `public/images/underwear/thong.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a thong with a narrow rear panel, shown from the back in the garment sample. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ヒップハングショーツ** → `public/images/underwear/hipster.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of hip-hugger briefs with a horizontal low-rise waistband and broad sides. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**フルバックショーツ** → `public/images/underwear/fullback.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of mid-rise full-back briefs, shown from the back to make the broad rear coverage visible. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ハイカットショーツ** → `public/images/underwear/highcut.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of high-cut briefs with a tall waist and dramatically curved high leg openings. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**タンガ** → `public/images/underwear/tanga.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a tanga with narrow sides and a tapered V-shaped rear panel, displayed from the back. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ハイライズTバック** → `public/images/underwear/high-thong.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a high-rise thong with a visibly deep waistband and a narrow T-shaped rear panel, displayed from the back. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**サイドストリングショーツ** → `public/images/underwear/string-bikini.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of low-rise briefs with two thin elastic side straps and a plain opaque front panel. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ハイウエストボーイレッグ** → `public/images/underwear/high-boyshorts.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of high-waisted boyshorts with a deep waistband and short square leg hems. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**吸水ショーツ** → `public/images/underwear/absorbent.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of absorbent full-coverage briefs with a visibly longer inner gusset panel, displayed neatly inside out. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ブリーフ** → `public/images/underwear/briefs.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show classic men's-style briefs with sharply angled leg openings, narrow hips and a subtle overlapping front fly seam. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ボクサーパンツ** → `public/images/underwear/boxerbriefs.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show fitted stretch boxer briefs with a broad elastic waistband, close-cut short legs and a centered seam. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**トランクス** → `public/images/underwear/trunks.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show loose woven boxer shorts with a gathered waistband and distinctly wide, loose mid-thigh legs. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ロングボクサーパンツ** → `public/images/underwear/longboxer.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of close-fitting long-leg boxer briefs reaching mid-thigh. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ローライズブリーフ** → `public/images/underwear/lowbriefs.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of low-rise flyless briefs with a low waistband and high sides. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**メッシュブリーフ** → `public/images/underwear/meshbrief.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of breathable athletic briefs with fine opaque mesh panels. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ミドル丈ボクサー** → `public/images/underwear/midboxer.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of stretch boxer briefs with a medium-length inseam and a wide elastic waistband. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**前開きトランクス** → `public/images/underwear/buttonboxer.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of loose cotton boxer shorts with a visible overlapping button fly. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**サポートブリーフ** → `public/images/underwear/high-support.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of support briefs with a wide elastic waistband and shaped double-layer support panels. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**スポーツサポーター** → `public/images/underwear/athletic-supporter.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show an athletic supporter with a wide elastic waistband, opaque support pouch and two flat rear support straps. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ニットトランクス** → `public/images/underwear/knit-boxer.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of loose knitted boxer shorts with a soft drape and a simple elastic waist. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**立体フロントボクサー** → `public/images/underwear/pouch-boxer.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of close-fit boxer briefs with distinct contoured front seams and short straight legs. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ロングタイツ（防寒インナー）** → `public/images/underwear/longjohns.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of ribbed thermal long johns reaching the ankles with knitted ankle cuffs. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ペチパンツ** → `public/images/underwear/pettipants.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of lightweight loose pettipants with softly flared legs and an elastic waistband. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**インナーショーツ（膝上）** → `public/images/underwear/cycle.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of plain cycling-length base-layer shorts ending just above the knees. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**防寒ニットショーツ** → `public/images/underwear/thermalshort.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of high-waisted rib-knit thermal undershorts with soft knitted cuffs. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ひびきにくいインナーショーツ** → `public/images/underwear/smoothing-short.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of smooth mid-thigh base-layer shorts with bonded leg edges and no prominent seams. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**七分丈の防寒インナー** → `public/images/underwear/thermal-capri.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of thermal base-layer bottoms in rib knit with cuffs ending at mid-calf. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ブルマー型ペチパンツ** → `public/images/underwear/bloomers.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of lightweight bloomer-style undershorts with full gathered legs and elasticized hems. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**キュロット型ペチパンツ** → `public/images/underwear/divided-slip.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of knee-length divided-slip pettipants with softly flared legs and a thin smooth waistband. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

#### 下着（コルセット）（カテゴリID: `corset` / 8枚 / 構図: 平置き・真上（衣類のみ））

**アンダーバストコルセット** → `public/images/corset/underbust.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show an underbust corset with a curved upper edge, fitted waist, vertical boning channels and front metal busk. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**オーバーバストコルセット** → `public/images/corset/overbust.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show an overbust corset with a structured sweetheart neckline, opaque panels and visible boning seams. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ロングラインコルセット** → `public/images/corset/longline.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a longline boned corset with a low curved hem extending over the upper hips. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ウエストコルセット（短丈）** → `public/images/corset/waspie.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a short waspie waist corset with an hourglass outline, short vertical boning and a compact center clasp. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**背面編み上げコルセット** → `public/images/corset/lace-back.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a short underbust corset with clear crossed rear lacing through metal eyelets, displayed from the back. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**前開きコルセット** → `public/images/corset/zip.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a smooth underbust corset with a prominent full-length separating front zipper and plain opaque side panels. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ストレッチウエストニッパー** → `public/images/corset/elastic.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a flexible elastic waist cincher with broad stretch panels, short flexible stays and rows of front hooks. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**肩ひも付きコルセット** → `public/images/corset/shoulder.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a corset vest with two adjustable shoulder straps, opaque structured panels and a straight front closure. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

#### 下着（ガーターベルト・ガーター）（カテゴリID: `garter` / 6枚 / 構図: 平置き・真上（衣類のみ））

**4ストラップ・ガーターベルト** → `public/images/garter/classic-four.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a classic waist-worn garter belt with exactly four adjustable stocking straps and visible metal clips. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**幅広6ストラップ・ガーターベルト** → `public/images/garter/wide-six.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a broad-panel garter belt with six short adjustable straps and simple stocking clips. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ハイウエスト8ストラップ・ガーターベルト** → `public/images/garter/high-eight.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a high-waisted garter belt with a deep opaque waist panel and eight short clip straps. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**細幅ガーターベルト** → `public/images/garter/minimal.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a minimalist thin elastic garter belt with a narrow waist band and four slim adjustable straps. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**着脱式ストラップ・ガーターベルト** → `public/images/garter/detachable.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a garter belt with detachable stocking straps, with two of the removable straps laid neatly beside the belt. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**レッグガーター** → `public/images/garter/leg-bands.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a pair of elastic leg garters with simple fabric bands, each secured by a small buckle. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

#### 靴（カテゴリID: `shoes` / 16枚 / 構図: ふくらはぎ〜足先・斜め横）

**スニーカー** → `public/images/shoes/sneakers.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up from mid-calf down to the floor, three-quarter side view, both feet visible, standing.
The lower legs of a smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing plain light-gray straight trousers, with low-top canvas sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ローファー** → `public/images/shoes/loafers.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up from mid-calf down to the floor, three-quarter side view, both feet visible, standing.
The lower legs of a smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing plain light-gray straight trousers, with classic penny loafers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ショートブーツ** → `public/images/shoes/boots.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up from mid-calf down to the floor, three-quarter side view, both feet visible, standing.
The lower legs of a smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing plain light-gray straight trousers, with ankle-high lace-up boots. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ロングブーツ** → `public/images/shoes/longboots.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up from mid-calf down to the floor, three-quarter side view, both feet visible, standing.
The lower legs of a smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing plain light-gray straight trousers, with knee-high boots. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**パンプス・ヒール** → `public/images/shoes/heels.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up from mid-calf down to the floor, three-quarter side view, both feet visible, standing.
The lower legs of a smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing plain light-gray straight trousers, with classic pointed-toe high-heel pumps. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**サンダル** → `public/images/shoes/sandals.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up from mid-calf down to the floor, three-quarter side view, both feet visible, standing.
The lower legs of a smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing plain light-gray straight trousers, with open-toe strap sandals. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**下駄・草履** → `public/images/shoes/geta.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up from mid-calf down to the floor, three-quarter side view, both feet visible, standing.
The lower legs of a smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing plain light-gray straight trousers, with traditional Japanese wooden geta sandals worn with white tabi socks. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**裸足** → `public/images/shoes/barefoot.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up from mid-calf down to the floor, three-quarter side view, both feet visible, standing.
The lower legs of a smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing plain light-gray straight trousers, with bare feet with no shoes. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ハイカットスニーカー** → `public/images/shoes/hightop.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up from mid-calf down to the floor, three-quarter side view, both feet visible, standing.
The lower legs of a smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing plain light-gray straight trousers, with high-top lace-up canvas sneakers reaching above the ankle. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**オックスフォード** → `public/images/shoes/oxford.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up from mid-calf down to the floor, three-quarter side view, both feet visible, standing.
The lower legs of a smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing plain light-gray straight trousers, with Oxford shoes with closed lacing and a simple cap toe. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**チェルシーブーツ** → `public/images/shoes/chelsea.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up from mid-calf down to the floor, three-quarter side view, both feet visible, standing.
The lower legs of a smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing plain light-gray straight trousers, with ankle boots with large elastic side panels. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**コンバットブーツ** → `public/images/shoes/combat.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up from mid-calf down to the floor, three-quarter side view, both feet visible, standing.
The lower legs of a smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing plain light-gray straight trousers, with mid-calf lace-up military-style boots with a thick lug sole. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**メリージェーン** → `public/images/shoes/maryjane.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up from mid-calf down to the floor, three-quarter side view, both feet visible, standing.
The lower legs of a smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing plain light-gray straight trousers, with low mary jane shoes with a single buckle strap across the instep. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**バレエシューズ** → `public/images/shoes/ballet.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up from mid-calf down to the floor, three-quarter side view, both feet visible, standing.
The lower legs of a smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing plain light-gray straight trousers, with flat rounded ballet pumps with a small bow. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ミュール** → `public/images/shoes/mule.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up from mid-calf down to the floor, three-quarter side view, both feet visible, standing.
The lower legs of a smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing plain light-gray straight trousers, with backless closed-toe heeled mules with open heels clearly visible. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**レインブーツ** → `public/images/shoes/rainboots.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up from mid-calf down to the floor, three-quarter side view, both feet visible, standing.
The lower legs of a smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing plain light-gray straight trousers, with mid-calf plain rubber Wellington boots with no laces. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

#### 靴下・レッグウェア（カテゴリID: `legwear` / 14枚 / 構図: 腰〜足先・斜め前）

**くるぶし丈ソックス** → `public/images/legwear/ankle.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
From the hips down to the floor, slight three-quarter front view, standing.
The legs of a smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a plain light-gray mini skirt and plain white sneakers, with short ankle socks. The legwear is mid gray or charcoal.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**クルー丈ソックス** → `public/images/legwear/crew.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
From the hips down to the floor, slight three-quarter front view, standing.
The legs of a smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a plain light-gray mini skirt and plain white sneakers, with mid-calf crew socks. The legwear is mid gray or charcoal.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ハイソックス** → `public/images/legwear/knee.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
From the hips down to the floor, slight three-quarter front view, standing.
The legs of a smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a plain light-gray mini skirt and plain white sneakers, with knee-high socks. The legwear is mid gray or charcoal.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ニーハイ** → `public/images/legwear/thigh.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
From the hips down to the floor, slight three-quarter front view, standing.
The legs of a smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a plain light-gray mini skirt and plain white sneakers, with thigh-high socks. The legwear is mid gray or charcoal.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**タイツ** → `public/images/legwear/tights.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
From the hips down to the floor, slight three-quarter front view, standing.
The legs of a smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a plain light-gray mini skirt and plain white sneakers, with opaque tights covering the legs. The legwear is mid gray or charcoal.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ストッキング** → `public/images/legwear/stockings.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
From the hips down to the floor, slight three-quarter front view, standing.
The legs of a smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a plain light-gray mini skirt and plain white sneakers, with sheer, semi-transparent stockings. The legwear is mid gray or charcoal.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**フットカバー** → `public/images/legwear/footies.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
From the hips down to the floor, slight three-quarter front view, standing.
The legs of a smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a plain light-gray mini skirt and plain white sneakers, with low-cut liner socks visible with simple ballet flats. The legwear is mid gray or charcoal.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**リブソックス** → `public/images/legwear/ribbed.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
From the hips down to the floor, slight three-quarter front view, standing.
The legs of a smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a plain light-gray mini skirt and plain white sneakers, with ribbed mid-calf socks with strong vertical ribs. The legwear is mid gray or charcoal.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ルーズソックス** → `public/images/legwear/slouch.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
From the hips down to the floor, slight three-quarter front view, standing.
The legs of a smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a plain light-gray mini skirt and plain white sneakers, with loose knee-length socks gathered around the ankles. The legwear is mid gray or charcoal.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ラインソックス** → `public/images/legwear/stripedsocks.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
From the hips down to the floor, slight three-quarter front view, standing.
The legs of a smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a plain light-gray mini skirt and plain white sneakers, with white crew socks with two bold charcoal stripes at the cuff. The legwear is mid gray or charcoal.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**足袋** → `public/images/legwear/tabi.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
From the hips down to the floor, slight three-quarter front view, standing.
The legs of a smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a plain light-gray mini skirt and plain white sneakers, with white split-toe Japanese tabi socks. The legwear is mid gray or charcoal.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**レッグウォーマー** → `public/images/legwear/legwarmers.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
From the hips down to the floor, slight three-quarter front view, standing.
The legs of a smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a plain light-gray mini skirt and plain white sneakers, with knitted leg warmers covering only the calves, with exposed pale ankles. The legwear is mid gray or charcoal.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**網タイツ** → `public/images/legwear/fishnet.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
From the hips down to the floor, slight three-quarter front view, standing.
The legs of a smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a plain light-gray mini skirt and plain white sneakers, with large-scale open diamond fishnet tights over visible pale mannequin legs. The legwear is mid gray or charcoal.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**足首丈レギンス** → `public/images/legwear/footless.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
From the hips down to the floor, slight three-quarter front view, standing.
The legs of a smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a plain light-gray mini skirt and plain white sneakers, with opaque footless ankle-length leggings stopping clearly above bare ankles. The legwear is mid gray or charcoal.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

#### 柄（カテゴリID: `pattern` / 15枚 / 構図: 布地のアップ（柄見本））

**ストライプ** → `public/images/pattern/stripe.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Flat, straight-on close-up of a piece of fabric filling the entire frame, no folds.
A flat cotton fabric swatch printed with evenly spaced vertical stripes, using only navy blue and off-white so the pattern shape is the focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ボーダー** → `public/images/pattern/border.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Flat, straight-on close-up of a piece of fabric filling the entire frame, no folds.
A flat cotton fabric swatch printed with evenly spaced horizontal stripes, using only navy blue and off-white so the pattern shape is the focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**チェック** → `public/images/pattern/check.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Flat, straight-on close-up of a piece of fabric filling the entire frame, no folds.
A flat cotton fabric swatch printed with a classic tartan plaid pattern, using only navy blue and off-white so the pattern shape is the focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**水玉** → `public/images/pattern/dot.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Flat, straight-on close-up of a piece of fabric filling the entire frame, no folds.
A flat cotton fabric swatch printed with an evenly spaced polka dot pattern, using only navy blue and off-white so the pattern shape is the focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**花柄** → `public/images/pattern/floral.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Flat, straight-on close-up of a piece of fabric filling the entire frame, no folds.
A flat cotton fabric swatch printed with a simple small floral pattern, using only navy blue and off-white so the pattern shape is the focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**迷彩** → `public/images/pattern/camo.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Flat, straight-on close-up of a piece of fabric filling the entire frame, no folds.
A flat cotton fabric swatch printed with a camouflage pattern, using only navy blue and off-white so the pattern shape is the focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**和柄** → `public/images/pattern/japanese.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Flat, straight-on close-up of a piece of fabric filling the entire frame, no folds.
A flat cotton fabric swatch printed with a traditional Japanese seigaiha wave pattern, using only navy blue and off-white so the pattern shape is the focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ヘリンボーン** → `public/images/pattern/herringbone.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Flat, straight-on close-up of a piece of fabric filling the entire frame, no folds.
A flat cotton fabric swatch printed with a small angular herringbone repeat, using only navy blue and off-white so the pattern shape is the focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**千鳥格子** → `public/images/pattern/houndstooth.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Flat, straight-on close-up of a piece of fabric filling the entire frame, no folds.
A flat cotton fabric swatch printed with a bold classic houndstooth check repeat, using only navy blue and off-white so the pattern shape is the focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ギンガムチェック** → `public/images/pattern/gingham.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Flat, straight-on close-up of a piece of fabric filling the entire frame, no folds.
A flat cotton fabric swatch printed with an even two-tone gingham check with small squares, using only navy blue and off-white so the pattern shape is the focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**アーガイル** → `public/images/pattern/argyle.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Flat, straight-on close-up of a piece of fabric filling the entire frame, no folds.
A flat cotton fabric swatch printed with a repeating argyle diamond motif crossed by thin lines, using only navy blue and off-white so the pattern shape is the focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ペイズリー** → `public/images/pattern/paisley.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Flat, straight-on close-up of a piece of fabric filling the entire frame, no folds.
A flat cotton fabric swatch printed with a small ornamental paisley teardrop repeat, using only navy blue and off-white so the pattern shape is the focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**シェブロン** → `public/images/pattern/chevron.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Flat, straight-on close-up of a piece of fabric filling the entire frame, no folds.
A flat cotton fabric swatch printed with a bold repeating chevron zigzag with broad bands, using only navy blue and off-white so the pattern shape is the focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**星柄** → `public/images/pattern/stars.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Flat, straight-on close-up of a piece of fabric filling the entire frame, no folds.
A flat cotton fabric swatch printed with evenly spaced small five-pointed stars, using only navy blue and off-white so the pattern shape is the focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**麻の葉柄** → `public/images/pattern/asanoha.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Flat, straight-on close-up of a piece of fabric filling the entire frame, no folds.
A flat cotton fabric swatch printed with a traditional Japanese asanoha hemp-leaf geometric pattern, using only navy blue and off-white so the pattern shape is the focus.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

### 小物

#### 頭の装飾（カテゴリID: `headwear` / 23枚 / 構図: 頭〜肩・斜め前）

**キャップ** → `public/images/headwear/cap.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders view at a slight three-quarter front angle.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, and wearing a baseball cap. The head item is the clear focus and is shown in neutral gray or natural material color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ニット帽** → `public/images/headwear/beanie.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders view at a slight three-quarter front angle.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, and wearing a knit beanie. The head item is the clear focus and is shown in neutral gray or natural material color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ベレー帽** → `public/images/headwear/beret.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders view at a slight three-quarter front angle.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, and wearing a beret tilted to one side. The head item is the clear focus and is shown in neutral gray or natural material color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**麦わら帽子** → `public/images/headwear/straw.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders view at a slight three-quarter front angle.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, and wearing a wide-brimmed straw hat. The head item is the clear focus and is shown in neutral gray or natural material color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**とんがり帽子** → `public/images/headwear/witch.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders view at a slight three-quarter front angle.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, and wearing a tall pointed fantasy witch hat. The head item is the clear focus and is shown in neutral gray or natural material color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**カチューシャ** → `public/images/headwear/headband.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders view at a slight three-quarter front angle.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, and wearing a plain hair headband. The head item is the clear focus and is shown in neutral gray or natural material color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**リボン** → `public/images/headwear/ribbon.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders view at a slight three-quarter front angle.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, and wearing a large hair ribbon bow tied at the back of the head. The head item is the clear focus and is shown in neutral gray or natural material color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ヘアピン** → `public/images/headwear/hairpin.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders view at a slight three-quarter front angle.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, and wearing two small hair clips on the side of the bangs. The head item is the clear focus and is shown in neutral gray or natural material color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**猫耳** → `public/images/headwear/catears.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders view at a slight three-quarter front angle.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, and wearing a pair of cat ears on top of the head. The head item is the clear focus and is shown in neutral gray or natural material color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**角** → `public/images/headwear/horns.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders view at a slight three-quarter front angle.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, and wearing a pair of small curved horns on top of the head. The head item is the clear focus and is shown in neutral gray or natural material color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ティアラ** → `public/images/headwear/tiara.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders view at a slight three-quarter front angle.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, and wearing a delicate tiara. The head item is the clear focus and is shown in neutral gray or natural material color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**フェドラハット** → `public/images/headwear/fedora.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders view at a slight three-quarter front angle.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, and wearing a felt fedora with a creased crown, dented front and narrow brim. The head item is the clear focus and is shown in neutral gray or natural material color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**バケットハット** → `public/images/headwear/bucket.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders view at a slight three-quarter front angle.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, and wearing a soft bucket hat with a short downward sloping brim. The head item is the clear focus and is shown in neutral gray or natural material color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**カウボーイハット** → `public/images/headwear/cowboy.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders view at a slight three-quarter front angle.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, and wearing a western hat with a tall pinched crown and sides rolled up. The head item is the clear focus and is shown in neutral gray or natural material color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ボーラーハット** → `public/images/headwear/bowler.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders view at a slight three-quarter front angle.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, and wearing a stiff bowler hat with a rounded dome and curled brim. The head item is the clear focus and is shown in neutral gray or natural material color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**キャスケット** → `public/images/headwear/newsboy.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders view at a slight three-quarter front angle.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, and wearing a panelled newsboy cap with a round full crown and small bill. The head item is the clear focus and is shown in neutral gray or natural material color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**サンバイザー** → `public/images/headwear/visor.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders view at a slight three-quarter front angle.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, and wearing a sports sun visor with a broad bill and an open top. The head item is the clear focus and is shown in neutral gray or natural material color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**バンダナ** → `public/images/headwear/bandana.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders view at a slight three-quarter front angle.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, and wearing a folded bandana tied around the forehead. The head item is the clear focus and is shown in neutral gray or natural material color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ベール** → `public/images/headwear/veil.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders view at a slight three-quarter front angle.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, and wearing a sheer short veil attached at the crown and draping behind the shoulders. The head item is the clear focus and is shown in neutral gray or natural material color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**花冠** → `public/images/headwear/flowercrown.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders view at a slight three-quarter front angle.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, and wearing a crown of small fresh flowers placed around the top of the head. The head item is the clear focus and is shown in neutral gray or natural material color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ヘッドスカーフ** → `public/images/headwear/headscarf.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders view at a slight three-quarter front angle.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, and wearing an opaque headscarf tucked around the hair and knotted below the chin. The head item is the clear focus and is shown in neutral gray or natural material color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**イヤーマフ** → `public/images/headwear/earmuffs.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders view at a slight three-quarter front angle.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, and wearing a pair of fluffy earmuffs connected by a narrow band across the head. The head item is the clear focus and is shown in neutral gray or natural material color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**うさ耳カチューシャ** → `public/images/headwear/bunnyband.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders view at a slight three-quarter front angle.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, and wearing a headband with two tall upright rabbit-ear decorations. The head item is the clear focus and is shown in neutral gray or natural material color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

#### メガネ・目元（カテゴリID: `eyewear` / 14枚 / 構図: 顔のアップ・正面）

**丸メガネ** → `public/images/eyewear/round.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: thin round-frame glasses.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**四角メガネ** → `public/images/eyewear/square.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: rectangular-frame glasses.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**アンダーリム** → `public/images/eyewear/halfrim.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: half-rim glasses with frames only under the lenses.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**サングラス** → `public/images/eyewear/sunglasses.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: dark sunglasses.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**片眼鏡** → `public/images/eyewear/monocle.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a monocle over one eye.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**眼帯** → `public/images/eyewear/eyepatch.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: a plain eyepatch over one eye.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ティアドロップサングラス** → `public/images/eyewear/aviator.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: aviator sunglasses with distinct teardrop lenses and a double bridge.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**キャットアイ眼鏡** → `public/images/eyewear/cateye.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: cat-eye glasses with sharply upswept outer corners.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**オーバル眼鏡** → `public/images/eyewear/oval.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: eyeglasses with slim horizontal oval lenses.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**リムレス眼鏡** → `public/images/eyewear/rimless.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: rimless glasses with tiny fastenings and no frame around the lenses.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ブロー眼鏡** → `public/images/eyewear/browline.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: browline glasses with a thick dark upper frame and light lower rims.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**大きめ丸眼鏡** → `public/images/eyewear/oversized.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: oversized round glasses with thick clear frames.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ゴーグル** → `public/images/eyewear/goggles.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: protective goggles with two padded eyecups and a thick adjustable strap.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**シールドサングラス** → `public/images/eyewear/visorglasses.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Close-up of the face from the top of the head to the collarbones, front view, eye level.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt. Feature to show clearly: wraparound shield sunglasses with one continuous dark lens.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

#### アクセサリー（カテゴリID: `accessory` / 22枚 / 構図: 胸から上・正面）

**ネックレス** → `public/images/accessory/necklace.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the top of the head to the waist, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, with a thin chain necklace with a small pendant. The accessory is the clear focus and is shown in neutral gray, black or natural metal color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**チョーカー** → `public/images/accessory/choker.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the top of the head to the waist, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, with a black ribbon choker. The accessory is the clear focus and is shown in neutral gray, black or natural metal color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ピアス・イヤリング** → `public/images/accessory/earrings.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the top of the head to the waist, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, with small hoop earrings. The accessory is the clear focus and is shown in neutral gray, black or natural metal color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ネクタイ** → `public/images/accessory/necktie.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the top of the head to the waist, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, with a necktie worn with a collared shirt. The accessory is the clear focus and is shown in neutral gray, black or natural metal color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**リボンタイ** → `public/images/accessory/bowtie.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the top of the head to the waist, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, with a ribbon bow tie at the collar. The accessory is the clear focus and is shown in neutral gray, black or natural metal color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**マフラー** → `public/images/accessory/scarf.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the top of the head to the waist, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, with a knitted scarf wrapped around the neck. The accessory is the clear focus and is shown in neutral gray, black or natural metal color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ヘッドホン** → `public/images/accessory/headphones.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the top of the head to the waist, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, with over-ear headphones resting around the neck. The accessory is the clear focus and is shown in neutral gray, black or natural metal color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**手袋** → `public/images/accessory/gloves.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the top of the head to the waist, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, with a pair of fitted gloves, hands visible in front of the chest. The accessory is the clear focus and is shown in neutral gray, black or natural metal color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**腕時計** → `public/images/accessory/watch.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the top of the head to the waist, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, with a wristwatch on the left wrist, hand raised to chest height. The accessory is the clear focus and is shown in neutral gray, black or natural metal color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ショルダーバッグ** → `public/images/accessory/bag.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the top of the head to the waist, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, with a small shoulder bag with a strap across the body. The accessory is the clear focus and is shown in neutral gray, black or natural metal color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ブレスレット** → `public/images/accessory/bracelet.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the top of the head to the waist, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, with a simple metal bracelet on a wrist held near the chest. The accessory is the clear focus and is shown in neutral gray, black or natural metal color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**イヤーカフ** → `public/images/accessory/cuff.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the top of the head to the waist, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, with a polished ear cuff wrapped around the upper ear. The accessory is the clear focus and is shown in neutral gray, black or natural metal color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ブローチ** → `public/images/accessory/brooch.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the top of the head to the waist, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, with a small ornamental brooch pinned to the upper chest. The accessory is the clear focus and is shown in neutral gray, black or natural metal color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ピンバッジ** → `public/images/accessory/badge.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the top of the head to the waist, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, with two small geometric pin badges on the chest with no writing. The accessory is the clear focus and is shown in neutral gray, black or natural metal color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**バックパック** → `public/images/accessory/backpack.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the top of the head to the waist, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, with a backpack on both shoulders with its straps and side profile visible. The accessory is the clear focus and is shown in neutral gray, black or natural metal color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**トートバッグ** → `public/images/accessory/totebag.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the top of the head to the waist, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, with a plain canvas tote bag with two handles held at the side of the torso. The accessory is the clear focus and is shown in neutral gray, black or natural metal color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ウエストポーチ** → `public/images/accessory/beltbag.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the top of the head to the waist, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, with a small zip belt bag worn around the front of the waist. The accessory is the clear focus and is shown in neutral gray, black or natural metal color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**サスペンダー** → `public/images/accessory/suspenders.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the top of the head to the waist, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, with a pair of suspenders over the shirt, with both shoulder straps clearly visible. The accessory is the clear focus and is shown in neutral gray, black or natural metal color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**指なし手袋** → `public/images/accessory/fingerless.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the top of the head to the waist, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, with a pair of fingerless gloves on hands held near the chest. The accessory is the clear focus and is shown in neutral gray, black or natural metal color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**懐中時計** → `public/images/accessory/pocketwatch.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the top of the head to the waist, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, with a closed pocket watch on a chain held up gently by one hand. The accessory is the clear focus and is shown in neutral gray, black or natural metal color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**腕章** → `public/images/accessory/armband.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the top of the head to the waist, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, with a simple solid color fabric armband around the upper arm without writing. The accessory is the clear focus and is shown in neutral gray, black or natural metal color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ネックストラップ** → `public/images/accessory/lanyard.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Upper body from the top of the head to the waist, front view.
A gender-neutral young adult around 20 with a simple calm face, light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression, short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible, wearing a plain white crew-neck T-shirt, with a simple neck lanyard with a plain card holder and no writing. The accessory is the clear focus and is shown in neutral gray, black or natural metal color.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

### ポーズ・画風

#### ポーズ（カテゴリID: `pose` / 22枚 / 構図: 全身・正面（グレーのマネキン））

**直立** → `public/images/pose/standing.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-body view, front, the whole figure from head to feet visible with margin above and below.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair), wearing nothing but its smooth gray surface, showing standing straight with arms relaxed at the sides.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**片足重心** → `public/images/pose/contrapposto.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-body view, front, the whole figure from head to feet visible with margin above and below.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair), wearing nothing but its smooth gray surface, showing standing relaxed with weight on one leg and one hand on the hip.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**腕組み** → `public/images/pose/armscrossed.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-body view, front, the whole figure from head to feet visible with margin above and below.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair), wearing nothing but its smooth gray surface, showing standing with arms crossed over the chest.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ピース** → `public/images/pose/peace.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-body view, front, the whole figure from head to feet visible with margin above and below.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair), wearing nothing but its smooth gray surface, showing standing and making a V peace sign with one hand near the face.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**手を振る** → `public/images/pose/wave.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-body view, front, the whole figure from head to feet visible with margin above and below.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair), wearing nothing but its smooth gray surface, showing standing and waving one raised hand.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**歩く** → `public/images/pose/walking.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-body view, front, the whole figure from head to feet visible with margin above and below.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair), wearing nothing but its smooth gray surface, showing walking forward mid-stride.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**走る** → `public/images/pose/running.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-body view, front, the whole figure from head to feet visible with margin above and below.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair), wearing nothing but its smooth gray surface, showing running dynamically, mid-stride.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**座る** → `public/images/pose/sitting.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-body view, front, the whole figure from head to feet visible with margin above and below.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair), wearing nothing but its smooth gray surface, showing sitting upright on a simple stool.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**振り返り** → `public/images/pose/lookback.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-body view, front, the whole figure from head to feet visible with margin above and below.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair), wearing nothing but its smooth gray surface, showing standing with the back turned, looking back over the shoulder.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ジャンプ** → `public/images/pose/jump.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-body view, front, the whole figure from head to feet visible with margin above and below.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair), wearing nothing but its smooth gray surface, showing jumping in the air with both arms raised.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**両手を腰に** → `public/images/pose/hands-on-hips.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-body view, front, the whole figure from head to feet visible with margin above and below.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair), wearing nothing but its smooth gray surface, showing standing with both hands on the hips and elbows angled out.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**後ろで手を組む** → `public/images/pose/hands-behind.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-body view, front, the whole figure from head to feet visible with margin above and below.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair), wearing nothing but its smooth gray surface, showing standing upright with both hands clasped behind the back.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**お辞儀** → `public/images/pose/bow.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-body view, front, the whole figure from head to feet visible with margin above and below.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair), wearing nothing but its smooth gray surface, showing bowing forward from the waist, with both arms hanging down.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**片膝立ち** → `public/images/pose/kneel.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-body view, front, the whole figure from head to feet visible with margin above and below.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair), wearing nothing but its smooth gray surface, showing kneeling on one knee with the other foot planted on the floor.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**あぐら** → `public/images/pose/crosslegged.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-body view, front, the whole figure from head to feet visible with margin above and below.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair), wearing nothing but its smooth gray surface, showing sitting cross-legged on the floor with relaxed hands at the knees.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**しゃがむ** → `public/images/pose/squat.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-body view, front, the whole figure from head to feet visible with margin above and below.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair), wearing nothing but its smooth gray surface, showing squatting low with both feet flat and forearms resting loosely on the knees.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**伸びをする** → `public/images/pose/stretch.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-body view, front, the whole figure from head to feet visible with margin above and below.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair), wearing nothing but its smooth gray surface, showing stretching both arms straight overhead with the hands clasped.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**指さし** → `public/images/pose/point.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-body view, front, the whole figure from head to feet visible with margin above and below.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair), wearing nothing but its smooth gray surface, showing standing with one arm stretched straight out to the side and the index finger pointing.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**あごに手を添える** → `public/images/pose/hand-chin.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-body view, front, the whole figure from head to feet visible with margin above and below.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair), wearing nothing but its smooth gray surface, showing standing with one hand gently touching the underside of the chin in thought.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**腕を広げる** → `public/images/pose/arms-open.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-body view, front, the whole figure from head to feet visible with margin above and below.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair), wearing nothing but its smooth gray surface, showing standing with both arms open widely to either side and palms up.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**ダンスポーズ** → `public/images/pose/dance.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-body view, front, the whole figure from head to feet visible with margin above and below.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair), wearing nothing but its smooth gray surface, showing dancing with one arm lifted, the opposite arm extended and one bent knee.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**つま先立ち** → `public/images/pose/tiptoe.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Full-body view, front, the whole figure from head to feet visible with margin above and below.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair), wearing nothing but its smooth gray surface, showing standing balanced on both toes with arms held slightly apart.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```
