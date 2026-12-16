# サンプル画像 作成指示書

キャラクタービルダーの選択肢に表示するサンプル画像を、画像生成AIで作成するための指示書です。
このファイルは `npm run guide`（`scripts/generate-image-guide.js`）で `public/js/data.js` から自動生成しています。選択肢を増減したら再生成してください。

- 作成枚数：**233 枚**（25 カテゴリ）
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

- 同じ構図・基準モデルの差分は、1回の生成で2×2や3×3の正方形グリッドに並べられます。マスの順番をプロンプトに書き、見本が境界をまたがないように配置します。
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
| `flatLay` | 平置き・真上（衣類のみ） | 水着、下着（ブラジャー・カップ付きインナー）、下着（ショーツ・パンツ） |
| `swatch` | 布地のアップ（柄見本） | 柄 |

## 5. 仕上がりの確認ポイント

- [ ] 同じカテゴリの画像を並べたとき、比べたい部分以外（顔・肌・髪色・服・背景・明るさ・構図）がそろっている
- [ ] 比べたい部分がサムネイル（約100px）に縮小しても見分けられる
- [ ] 文字・透かし・ロゴ・枠が入っていない
- [ ] 手指や顔に破綻がない
- [ ] ファイル名と配置先が一覧のとおりになっている

## 6. プロンプト一覧

### 基本

#### 種族（カテゴリID: `species` / 6枚 / 構図: 頭〜膝・斜め前（耳・翼・尾まで））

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

#### 年齢層（カテゴリID: `age` / 6枚 / 構図: 頭〜肩のバストアップ・正面）

**子ども（〜12歳）** → `public/images/age/child.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders portrait, front view, eye level; the head fills about half of the frame.
A gender-neutral person: a child around 8 years old. Simple calm face, light beige skin, dark brown eyes, neutral closed-mouth expression, simple short neat medium brown hair (gray if elderly). Wearing a plain white crew-neck T-shirt. Age is the only thing that should differ between images.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

**10代** → `public/images/age/teen.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Head-and-shoulders portrait, front view, eye level; the head fills about half of the frame.
A gender-neutral person: a teenager around 16 years old. Simple calm face, light beige skin, dark brown eyes, neutral closed-mouth expression, simple short neat medium brown hair (gray if elderly). Wearing a plain white crew-neck T-shirt. Age is the only thing that should differ between images.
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

#### 体型（カテゴリID: `body` / 6枚 / 構図: 全身・正面（グレーのマネキン））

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

### 顔

#### 輪郭（カテゴリID: `faceShape` / 5枚 / 構図: 顔のアップ・正面）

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

#### 目の形（カテゴリID: `eyeShape` / 6枚 / 構図: 目元のアップ（眉〜鼻先））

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

#### 眉（カテゴリID: `eyebrows` / 6枚 / 構図: 目元のアップ（眉〜鼻先））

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

#### 表情（カテゴリID: `expression` / 8枚 / 構図: 顔のアップ・正面）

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

#### 顔の特徴（カテゴリID: `faceMark` / 6枚 / 構図: 顔のアップ・正面）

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

### 髪

#### 髪型（カテゴリID: `hairstyle` / 23枚 / 構図: 胸から上・斜め前（髪の長さが分かるよう長髪は腰まで））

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

#### 前髪（カテゴリID: `bangs` / 6枚 / 構図: 顔のアップ・正面）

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

#### 髪質（カテゴリID: `hairTexture` / 5枚 / 構図: 胸から上・斜め前（髪の長さが分かるよう長髪は腰まで））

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

### 服装

#### 時代衣装・民族衣装（一式）（カテゴリID: `costume` / 13枚 / 構図: 全身・斜め前（衣装を着せたグレーのマネキン））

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

#### 水着（カテゴリID: `swimwear` / 16枚 / 構図: 平置き・真上（衣類のみ））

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

#### トップス（カテゴリID: `tops` / 17枚 / 構図: 頭〜膝・正面（グレーのマネキンに着用））

**Tシャツ** → `public/images/tops/tshirt.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a plain short-sleeved crew-neck T-shirt, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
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

**パーカー** → `public/images/tops/hoodie.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a pullover hoodie with the hood down, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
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

**タンクトップ** → `public/images/tops/tanktop.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a plain sleeveless tank top, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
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

**ジャージ** → `public/images/tops/jersey.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees (extend to the feet for full-length garments).
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing a zip-up track jacket, with plain light-gray fitted trousers if the lower body is not covered by the garment. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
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

#### ボトムス（カテゴリID: `bottoms` / 11枚 / 構図: 腰〜足先・正面（グレーのマネキンに着用））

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

**ショートパンツ** → `public/images/bottoms/shorts.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing shorts ending mid-thigh, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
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

**袴** → `public/images/bottoms/hakama.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the waist to the feet.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing traditional Japanese hakama trousers with wide pleated legs, with a plain white tucked-in top and plain white sneakers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

#### アウター（カテゴリID: `outer` / 10枚 / 構図: 頭〜膝・正面（グレーのマネキンに着用））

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

**カーディガン** → `public/images/outer/cardigan.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Front view from the top of the head to the knees.
A smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair) wearing an open knit cardigan over a plain white crew-neck T-shirt and plain light-gray trousers. The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, unless the item description names a specific color or material.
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

#### 下着（ブラジャー・カップ付きインナー）（カテゴリID: `bra` / 12枚 / 構図: 平置き・真上（衣類のみ））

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

**スポーツブラ** → `public/images/bra/sports.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a high-neck sports bra with a broad seamless front panel, wide supportive straps and a visible racerback band. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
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

**カップ付きキャミソール** → `public/images/bra/bracami.webp`

```
Clean, neutral character reference illustration for a selection catalog. Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). Use clean 2D anime character design with natural proportions and simplified facial features. For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. Avoid realistic portrait rendering, heavy detail and extreme exaggeration. Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.
Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.
Show a hip-length camisole with narrow straps and a built-in shelf bra. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.
No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, no extra people, no background objects, no patterns on clothing unless specified.
```

#### 下着（ショーツ・パンツ）（カテゴリID: `underwear` / 13枚 / 構図: 平置き・真上（衣類のみ））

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

#### 靴（カテゴリID: `shoes` / 8枚 / 構図: ふくらはぎ〜足先・斜め横）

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

#### 靴下・レッグウェア（カテゴリID: `legwear` / 6枚 / 構図: 腰〜足先・斜め前）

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

#### 柄（カテゴリID: `pattern` / 7枚 / 構図: 布地のアップ（柄見本））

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

### 小物

#### 頭の装飾（カテゴリID: `headwear` / 11枚 / 構図: 頭〜肩・斜め前）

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

#### メガネ・目元（カテゴリID: `eyewear` / 6枚 / 構図: 顔のアップ・正面）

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

#### アクセサリー（カテゴリID: `accessory` / 10枚 / 構図: 胸から上・正面）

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

### ポーズ・画風

#### ポーズ（カテゴリID: `pose` / 10枚 / 構図: 全身・正面（グレーのマネキン））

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
