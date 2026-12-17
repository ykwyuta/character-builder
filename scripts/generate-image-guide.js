#!/usr/bin/env node
/*
 * public/js/data.js から「サンプル画像作成指示書」(docs/image-prompts.md) を生成する。
 *   node scripts/generate-image-guide.js          … 指示書を書き出す
 *   node scripts/generate-image-guide.js --check  … public/images に未配置の画像を一覧表示
 */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "public/js/data.js"), "utf8"), ctx);
vm.runInNewContext(fs.readFileSync(path.join(root, "public/js/templates.js"), "utf8"), ctx);
const DATA = ctx.window.CHARACTER_DATA;
const TEMPLATES = ctx.window.CHARACTER_TEMPLATES;
vm.runInNewContext(fs.readFileSync(path.join(root, "public/js/prompt.js"), "utf8"), ctx);
const PROMPT = ctx.window.CHARACTER_PROMPT;

/* ---------- 共通ルール ---------- */
const STYLE =
  "Clean, neutral character reference illustration for a selection catalog. " +
  "Simple digital illustration with uniform thin dark-gray outlines and soft flat shading (one shadow tone). " +
  "Use clean 2D anime character design with natural proportions and simplified facial features. " +
  "For feminine-presenting characters, use gently rounded features and expressive eyes for a cute anime look. " +
  "Avoid realistic portrait rendering, heavy detail and extreme exaggeration. " +
  "Plain solid light gray background (#F2F3F5) with no gradient, no scenery and no props. " +
  "Even, soft front lighting. Subject centered with comfortable margins. Square 1:1 image.";

const AVOID =
  "No text, no letters, no labels, no logos, no watermark, no signature, no frame or border, " +
  "no extra people, no background objects, no patterns on clothing unless specified.";

const NEGATIVE =
  "text, letters, watermark, signature, logo, frame, border, multiple people, busy background, scenery, " +
  "dramatic lighting, heavy shadows, strong art style, sketch, lineart only, blurry, low quality, cropped subject, " +
  "deformed hands, extra fingers";

// 画像に登場させる「基準モデル」。全画像で同じ人物・マネキンに見えるよう固定する。
const MODEL =
  "a gender-neutral young adult around 20 with a simple calm face, " +
  "light beige skin, dark brown eyes, natural medium-thickness eyebrows, neutral closed-mouth expression";
const MODEL_HAIR = "medium brown hair (#6B4A35)";
const MODEL_SHORT_HAIR = "short medium brown hair (#6B4A35) neatly tucked behind the ears, forehead fully visible";
const MANNEQUIN =
  "a smooth, featureless light-gray mannequin with standard adult proportions (no face, no hair)";
const NEUTRAL_CLOTH =
  "The item is rendered in plain neutral tones (white, light gray, mid gray or charcoal) with no prints, " +
  "unless the item description names a specific color or material.";

/* ---------- 構図テンプレート ---------- */
const SHOTS = {
  portrait: {
    ja: "頭〜肩のバストアップ・正面",
    framing: "Head-and-shoulders portrait, front view, eye level; the head fills about half of the frame.",
    subject: (o) => `A gender-neutral person: ${o.img}. Simple calm face, light beige skin, dark brown eyes, neutral closed-mouth expression, simple short neat medium brown hair (gray if elderly). Wearing a plain white crew-neck T-shirt. Age is the only thing that should differ between images.`
  },
  faceFront: {
    ja: "顔のアップ・正面",
    framing: "Close-up of the face from the top of the head to the collarbones, front view, eye level.",
    subject: (o) => `${cap(MODEL)}, ${MODEL_SHORT_HAIR}, wearing a plain white crew-neck T-shirt. Feature to show clearly: ${o.img}.`
  },
  eyes: {
    ja: "目元のアップ（眉〜鼻先）",
    framing: "Tight close-up of the eye area showing both eyes and both eyebrows, cropped from the forehead to the tip of the nose, front view.",
    subject: (o) => `${cap(MODEL)}, forehead clear of hair. Feature to show clearly: ${o.img}. Dark brown irises.`
  },
  hair: {
    ja: "胸から上・斜め前（髪の長さが分かるよう長髪は腰まで）",
    framing: "Upper body from the chest up at a three-quarter front angle so both the front and the back of the hair are visible; for long hairstyles, extend the frame down to the waist so the full length is visible.",
    subject: (o) => `${cap(MODEL)}, with ${MODEL_HAIR} styled as ${o.img}. Wearing a plain white crew-neck T-shirt. The hairstyle is the clear focus.`
  },
  headItem: {
    ja: "頭〜肩・斜め前",
    framing: "Head-and-shoulders view at a slight three-quarter front angle.",
    subject: (o) => `${cap(MODEL)}, ${MODEL_SHORT_HAIR}, wearing a plain white crew-neck T-shirt, and wearing ${o.img}. The head item is the clear focus and is shown in neutral gray or natural material color.`
  },
  itemBust: {
    ja: "胸から上・正面",
    framing: "Upper body from the top of the head to the waist, front view.",
    subject: (o) => `${cap(MODEL)}, ${MODEL_SHORT_HAIR}, wearing a plain white crew-neck T-shirt, with ${o.img}. The accessory is the clear focus and is shown in neutral gray, black or natural metal color.`
  },
  mannequinFull: {
    ja: "全身・正面（グレーのマネキン）",
    framing: "Full-body view, front, the whole figure from head to feet visible with margin above and below.",
    subject: (o) => `${cap(MANNEQUIN)}, wearing nothing but its smooth gray surface, showing ${o.img}.`
  },
  mannequinUpper: {
    ja: "頭〜膝・正面（グレーのマネキンに着用）",
    framing: "Front view from the top of the head to the knees (extend to the feet for full-length garments).",
    subject: (o) => `${cap(MANNEQUIN)} wearing ${o.img}, with plain light-gray fitted trousers if the lower body is not covered by the garment. ${NEUTRAL_CLOTH}`
  },
  mannequinLower: {
    ja: "腰〜足先・正面（グレーのマネキンに着用）",
    framing: "Front view from the waist to the feet.",
    subject: (o) => `${cap(MANNEQUIN)} wearing ${o.img}, with a plain white tucked-in top and plain white sneakers. ${NEUTRAL_CLOTH}`
  },
  mannequinKnee: {
    ja: "頭〜膝・正面（グレーのマネキンに着用）",
    framing: "Front view from the top of the head to the knees.",
    subject: (o) => `${cap(MANNEQUIN)} wearing ${o.img} over a plain white crew-neck T-shirt and plain light-gray trousers. ${NEUTRAL_CLOTH}`
  },
  feet: {
    ja: "ふくらはぎ〜足先・斜め横",
    framing: "Close-up from mid-calf down to the floor, three-quarter side view, both feet visible, standing.",
    subject: (o) => `The lower legs of ${MANNEQUIN} wearing plain light-gray straight trousers, with ${o.img}. ${NEUTRAL_CLOTH}`
  },
  legs: {
    ja: "腰〜足先・斜め前",
    framing: "From the hips down to the floor, slight three-quarter front view, standing.",
    subject: (o) => `The legs of ${MANNEQUIN} wearing a plain light-gray mini skirt and plain white sneakers, with ${o.img}. The legwear is mid gray or charcoal.`
  },
  species: {
    ja: "頭〜膝・斜め前（耳・翼・尾まで）",
    framing: "Three-quarter front view, from head to knees. Pull back enough to show defining anatomy such as the ears, wings or tail in full.",
    subject: (o) => `One adult character: ${o.img}. Plain opaque neutral clothing, natural standing pose. Make the defining anatomy visible.`
  },
  historicalOutfit: {
    ja: "全身・斜め前（衣装を着せたグレーのマネキン）",
    framing: "Full-length catalog view, slightly three-quarter front, with room around the widest sleeves, headwear and hem.",
    subject: (o) => `${cap(MANNEQUIN)} wearing ${o.img}. Use historically informed fabric, colors and construction. Show the garments without props or weapons.`
  },
  flatLay: {
    ja: "平置き・真上（衣類のみ）",
    framing: "Straight overhead flat lay on the background, with every unworn piece fully visible and separated by a little space.",
    subject: (o) => `Show ${o.img}. Use plain neutral colored opaque fabric and clear seams. Show only the unworn garment or complete set, without a person, mannequin or hanger.`
  },
  swatch: {
    ja: "布地のアップ（柄見本）",
    framing: "Flat, straight-on close-up of a piece of fabric filling the entire frame, no folds.",
    subject: (o) => `A flat cotton fabric swatch printed with ${o.img}, using only navy blue and off-white so the pattern shape is the focus.`
  }
};

function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

function buildPrompt(c, o) {
  const shot = SHOTS[c.shot];
  if (!shot) throw new Error(`Unknown shot "${c.shot}" in category ${c.id}`);
  return [STYLE, shot.framing, shot.subject(o), AVOID].join("\n");
}

const imageCats = DATA.categories.filter((c) => c.type === "image");
const jobs = [];
imageCats.forEach((c) => c.options.forEach((o) => { if (!o.none) jobs.push({ c, o }); }));

/* ---------- --check: 未配置の画像を表示 ---------- */
if (process.argv.includes("--check")) {
  const missing = jobs.filter(({ c, o }) =>
    !["webp", "png", "jpg"].some((ext) => fs.existsSync(path.join(root, "public/images", c.id, `${o.id}.${ext}`))));
  missing.forEach(({ c, o }) => console.log(`public/images/${c.id}/${o.id}.webp  (${c.label}：${o.label})`));
  console.log(`\n${jobs.length - missing.length} / ${jobs.length} 枚 配置済み`);

  // テンプレートの値が data.js の選択肢と合っているか
  const catMap = {};
  DATA.categories.forEach((c) => {
    const opts = c.optionsFrom ? DATA.categories.find((x) => x.id === c.optionsFrom).options : c.options;
    catMap[c.id] = { c, ids: new Set(opts.map((o) => o.id)) };
  });
  let bad = 0;
  TEMPLATES.templates.forEach((t) => {
    Object.entries(t.values).forEach(([cid, v]) => {
      const m = catMap[cid];
      if (!m) { bad++; return console.log(`テンプレート ${t.id}: 不明な項目 ${cid}`); }
      (Array.isArray(v) ? v : [v]).forEach((id) => {
        if (!m.ids.has(id)) { bad++; console.log(`テンプレート ${t.id}: ${cid} に選択肢 ${id} はありません`); }
      });
      if (Array.isArray(v) !== !!m.c.multi) { bad++; console.log(`テンプレート ${t.id}: ${cid} は${m.c.multi ? "配列" : "単一の値"}で指定してください`); }
    });
  });
  // 英文プロンプトの表現が全選択肢にあるか（gender は代名詞の切り替えに使うので対象外）
  DATA.categories.forEach((c) => {
    if (c.id === "gender") return;
    const table = PROMPT.PHRASES[c.id];
    const opts = c.optionsFrom ? DATA.categories.find((x) => x.id === c.optionsFrom).options : c.options;
    opts.forEach((o) => {
      if (!table || !(o.id in table)) { bad++; console.log(`prompt.js: ${c.id}.${o.id} の英文表現がありません`); }
    });
  });
  console.log(bad ? `${bad} 件の問題があります` : `テンプレート ${TEMPLATES.templates.length} 件・英文表現：問題なし`);
  process.exitCode = bad ? 1 : 0;
  return;
}

/* ---------- 指示書の生成 ---------- */
const md = [];
md.push(`# サンプル画像 作成指示書

キャラクタービルダーの選択肢に表示するサンプル画像を、画像生成AIで作成するための指示書です。
このファイルは \`npm run guide\`（\`scripts/generate-image-guide.js\`）で \`public/js/data.js\` から自動生成しています。選択肢を増減したら再生成してください。

- 作成枚数：**${jobs.length} 枚**（${imageCats.length} カテゴリ）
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
| 配置先 | \`public/images/<カテゴリID>/<選択肢ID>.webp\` |

サイトは \`.webp\` → \`.png\` → \`.jpg\` の順に探し、見つからなければ「画像準備中」を表示します。表示サイズは最大でも 300px 程度なので、512 × 512 px に縮小して WebP にすると、スマホでも軽く表示できます。

配置状況は \`npm run check-images\` で確認できます（まだ置いていない画像のファイル名が一覧表示されます）。

### 差分シートからまとめて作る場合

- 同じ構図・基準モデルの差分は、1回の生成で2×2や3×3の正方形グリッドに並べられます。輪郭が見分けやすい見本には4×4も使えます。マスの順番をプロンプトに書き、見本が境界をまたがないように配置します。
- 表情差分は、無表情の基準画像を参照し、各マスに眉・まぶた・目・頬・口元がつながった顔全体を描きます。
- 色付きの仕切りを除いて1マスずつ切り出し、選択肢ごとのパスに512 × 512 pxのWebPで保存します。原寸と約100pxの両方で、マスの順番、特徴の違い、仕切りの残り、顔や髪の位置を確認します。

## 3. 共通の指定（すべてのプロンプトに含めています）

**スタイル**
\`\`\`
${STYLE}
\`\`\`

**禁止事項（プロンプト内）**
\`\`\`
${AVOID}
\`\`\`

**ネガティブプロンプト**（Stable Diffusion など、別欄に入力できるツールの場合）
\`\`\`
${NEGATIVE}
\`\`\`

**基準モデル**
\`\`\`
${MODEL}
\`\`\`

**マネキン**
\`\`\`
${MANNEQUIN}
\`\`\`

## 4. 構図テンプレート

| テンプレート | 内容 | 使うカテゴリ |
| --- | --- | --- |
${Object.entries(SHOTS).filter(([k]) => imageCats.some((c) => c.shot === k)).map(([k, s]) =>
  `| \`${k}\` | ${s.ja} | ${imageCats.filter((c) => c.shot === k).map((c) => c.label).join("、")} |`).join("\n")}

## 5. 仕上がりの確認ポイント

- [ ] 同じカテゴリの画像を並べたとき、比べたい部分以外（顔・肌・髪色・服・背景・明るさ・構図）がそろっている
- [ ] 比べたい部分がサムネイル（約100px）に縮小しても見分けられる
- [ ] 文字・透かし・ロゴ・枠が入っていない
- [ ] 手指や顔に破綻がない
- [ ] ファイル名と配置先が一覧のとおりになっている

## 6. プロンプト一覧
`);

DATA.groups.forEach((g) => {
  const cs = imageCats.filter((c) => c.group === g.id);
  if (!cs.length) return;
  md.push(`### ${g.label}\n`);
  cs.forEach((c) => {
    const n = c.options.filter((o) => !o.none).length;
    md.push(`#### ${c.label}（カテゴリID: \`${c.id}\` / ${n}枚 / 構図: ${SHOTS[c.shot].ja}）\n`);
    c.options.forEach((o) => {
      if (o.none) return;
      md.push(`**${o.label}** → \`public/images/${c.id}/${o.id}.webp\`\n\n\`\`\`\n${buildPrompt(c, o)}\n\`\`\`\n`);
    });
  });
});

const out = path.join(root, "docs/image-prompts.md");
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, md.join("\n"));
console.log(`docs/image-prompts.md を生成しました（${jobs.length} 枚分）`);
