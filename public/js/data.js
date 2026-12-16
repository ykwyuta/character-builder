/*
 * キャラクタービルダーの選択肢データ
 *
 * - type: "image" … サンプル画像から選ぶ（images/<カテゴリID>/<選択肢ID>.webp または .png）
 *         "color" … 色見本から選ぶ（hex を使う）
 *         "text"  … 言葉で十分に伝わる項目
 * - shot: サンプル画像の構図テンプレート（scripts/generate-image-guide.js が指示書の生成に使う）
 * - en:   英語プロンプト出力に使う語句
 * - img:  サンプル画像生成用の被写体の説明（英語）
 * - none: true の選択肢は画像不要（「なし」アイコンを表示）
 */
window.CHARACTER_DATA = {
  groups: [
    { id: "basic", label: "基本" },
    { id: "face", label: "顔" },
    { id: "hair", label: "髪" },
    { id: "outfit", label: "服装" },
    { id: "item", label: "小物" },
    { id: "finish", label: "ポーズ・画風" }
  ],

  categories: [
    /* ───────── 基本 ───────── */
    {
      id: "gender", group: "basic", label: "性別", type: "text",
      options: [
        { id: "female", label: "女性", en: "female character" },
        { id: "male", label: "男性", en: "male character" },
        { id: "androgynous", label: "中性的", en: "androgynous character" }
      ]
    },
    {
      id: "age", group: "basic", label: "年齢層", type: "image", shot: "portrait",
      options: [
        { id: "child", label: "子ども（〜12歳）", en: "child, around 8 years old", img: "a child around 8 years old" },
        { id: "teen", label: "10代", en: "teenager, around 16 years old", img: "a teenager around 16 years old" },
        { id: "twenties", label: "20代", en: "young adult in their twenties", img: "a young adult around 25 years old" },
        { id: "thirties", label: "30〜40代", en: "adult in their late thirties", img: "an adult around 38 years old" },
        { id: "middle", label: "50〜60代", en: "middle-aged, around 55 years old", img: "a middle-aged adult around 55 years old with subtle wrinkles" },
        { id: "elder", label: "高齢", en: "elderly, around 75 years old", img: "an elderly person around 75 years old with wrinkles and gray hair" }
      ]
    },
    {
      id: "height", group: "basic", label: "身長", type: "text",
      options: [
        { id: "short", label: "低め", desc: "〜150cm くらい", en: "short stature" },
        { id: "average", label: "平均的", desc: "160cm 前後", en: "average height" },
        { id: "tall", label: "高め", desc: "175cm 前後", en: "tall" },
        { id: "verytall", label: "とても高い", desc: "185cm 以上", en: "very tall" }
      ]
    },
    {
      id: "body", group: "basic", label: "体型", type: "image", shot: "mannequinFull",
      options: [
        { id: "slim", label: "細身", en: "slim build", img: "a slim, slender body build" },
        { id: "standard", label: "標準", en: "average build", img: "an average, standard body build" },
        { id: "athletic", label: "筋肉質", en: "athletic muscular build", img: "an athletic, visibly muscular body build" },
        { id: "sturdy", label: "がっしり", en: "broad sturdy build", img: "a broad-shouldered, sturdy and solid body build" },
        { id: "chubby", label: "ぽっちゃり", en: "chubby build", img: "a soft, chubby, plump body build" },
        { id: "petite", label: "小柄", en: "petite build", img: "a small, petite body build with short limbs" }
      ]
    },
    {
      id: "skin", group: "basic", label: "肌の色", type: "color",
      options: [
        { id: "fair", label: "色白", hex: "#F8E4D6", en: "fair skin" },
        { id: "light", label: "明るい肌", hex: "#EFCDB2", en: "light skin" },
        { id: "medium", label: "標準", hex: "#DDB08A", en: "medium skin tone" },
        { id: "tan", label: "小麦色", hex: "#C48B5F", en: "tanned skin" },
        { id: "brown", label: "褐色", hex: "#8F5B3A", en: "brown skin" },
        { id: "dark", label: "濃い褐色", hex: "#5A3622", en: "dark skin" },
        { id: "pale", label: "青白い", hex: "#E4E2EA", en: "pale bluish-white skin" }
      ]
    },

    /* ───────── 顔 ───────── */
    {
      id: "faceShape", group: "face", label: "輪郭", type: "image", shot: "faceFront",
      options: [
        { id: "round", label: "丸顔", en: "round face", img: "a round face shape with full cheeks" },
        { id: "oval", label: "卵型", en: "oval face", img: "a balanced oval face shape" },
        { id: "long", label: "面長", en: "long face", img: "a long, narrow face shape" },
        { id: "square", label: "四角（エラ張り）", en: "square jawline", img: "a square face shape with a strong, angular jawline" },
        { id: "heart", label: "逆三角（シャープ）", en: "sharp heart-shaped face with pointed chin", img: "a heart-shaped face with a wide forehead and a narrow pointed chin" }
      ]
    },
    {
      id: "eyeShape", group: "face", label: "目の形", type: "image", shot: "eyes",
      options: [
        { id: "round", label: "丸目（ぱっちり）", en: "large round eyes", img: "large, round, wide-open eyes" },
        { id: "upturned", label: "つり目", en: "upturned sharp eyes", img: "eyes with outer corners clearly lifted upward (upturned eyes)" },
        { id: "droopy", label: "たれ目", en: "droopy eyes", img: "eyes with outer corners gently drooping downward (droopy eyes)" },
        { id: "almond", label: "切れ長", en: "narrow almond-shaped eyes", img: "long, narrow, almond-shaped eyes" },
        { id: "narrow", label: "細目（糸目）", en: "very narrow squinting eyes", img: "very thin, almost closed narrow eyes" },
        { id: "halfclosed", label: "ジト目（半目）", en: "half-lidded eyes", img: "half-lidded eyes with the upper lids covering the top half of the irises" }
      ]
    },
    {
      id: "eyeColor", group: "face", label: "目の色", type: "color",
      sections: { natural: "現実にある目の色", fantasy: "アニメ・ファンタジーの目の色" },
      options: [
        { id: "black", label: "黒", hex: "#1E1B1A", en: "black eyes", section: "natural" },
        { id: "darkbrown", label: "焦げ茶", hex: "#4A2E1F", en: "dark brown eyes", section: "natural" },
        { id: "brown", label: "茶", hex: "#8A5A35", en: "brown eyes", section: "natural" },
        { id: "hazel", label: "ヘーゼル", hex: "#8E7A3E", en: "hazel eyes", section: "natural" },
        { id: "amber", label: "琥珀", hex: "#B9852F", en: "amber eyes", section: "natural" },
        { id: "green", label: "緑", hex: "#5E8A5C", en: "green eyes", section: "natural" },
        { id: "blue", label: "青", hex: "#4A72A8", en: "blue eyes", section: "natural" },
        { id: "lightblue", label: "淡い青", hex: "#8DB3CF", en: "pale blue eyes", section: "natural" },
        { id: "gray", label: "灰", hex: "#8C939B", en: "gray eyes", section: "natural" },
        { id: "gold", label: "金", hex: "#E6C14A", en: "golden eyes", section: "fantasy" },
        { id: "red", label: "赤", hex: "#C0323A", en: "red eyes", section: "fantasy" },
        { id: "purple", label: "紫", hex: "#7B4BB0", en: "purple eyes", section: "fantasy" },
        { id: "pink", label: "ピンク", hex: "#E07AA8", en: "pink eyes", section: "fantasy" },
        { id: "vividblue", label: "鮮やかな青", hex: "#2F6BE0", en: "vivid bright blue eyes", section: "fantasy" },
        { id: "vividgreen", label: "鮮やかな緑", hex: "#2FB86A", en: "vivid emerald green eyes", section: "fantasy" }
      ]
    },
    {
      id: "eyebrows", group: "face", label: "眉", type: "image", shot: "eyes",
      options: [
        { id: "natural", label: "ナチュラル", en: "natural eyebrows", img: "natural, medium-thickness eyebrows with a soft curve" },
        { id: "thick", label: "太眉", en: "thick eyebrows", img: "thick, bold, dense eyebrows" },
        { id: "thin", label: "細眉", en: "thin eyebrows", img: "thin, fine eyebrows" },
        { id: "straight", label: "平行眉", en: "straight flat eyebrows", img: "straight, horizontal flat eyebrows" },
        { id: "arched", label: "アーチ眉", en: "high arched eyebrows", img: "high, clearly arched eyebrows" },
        { id: "worried", label: "困り眉", en: "worried slanted eyebrows", img: "eyebrows with inner ends raised and outer ends lowered, a worried look" }
      ]
    },
    {
      id: "expression", group: "face", label: "表情", type: "image", shot: "faceFront",
      options: [
        { id: "neutral", label: "無表情", en: "neutral expression", img: "a calm, neutral expression with a closed mouth" },
        { id: "smile", label: "微笑み", en: "gentle smile", img: "a gentle closed-mouth smile" },
        { id: "grin", label: "満面の笑み", en: "big open smile", img: "a big, bright open-mouth smile" },
        { id: "cool", label: "クール", en: "cool confident expression", img: "a cool, confident expression with slightly narrowed eyes" },
        { id: "angry", label: "怒り", en: "angry expression", img: "an angry expression with furrowed brows" },
        { id: "shy", label: "照れ", en: "shy blushing expression", img: "a shy expression with blushing cheeks and averted gaze" },
        { id: "surprised", label: "驚き", en: "surprised expression", img: "a surprised expression with wide eyes and open mouth" },
        { id: "sad", label: "悲しみ", en: "sad teary expression", img: "a sad expression with teary eyes" }
      ]
    },
    {
      id: "faceMark", group: "face", label: "顔の特徴", type: "image", shot: "faceFront", multi: true,
      options: [
        { id: "none", label: "なし", en: "", none: true },
        { id: "freckles", label: "そばかす", en: "freckles", img: "light freckles across the nose and cheeks" },
        { id: "mole", label: "泣きぼくろ", en: "beauty mark under the eye", img: "a small mole just below the outer corner of one eye" },
        { id: "scar", label: "頬の傷", en: "scar on cheek", img: "a thin healed scar across one cheek" },
        { id: "fang", label: "八重歯", en: "small fang visible", img: "a slightly open smile showing one small pointed fang tooth" },
        { id: "blush", label: "頬の赤み", en: "rosy cheeks", img: "naturally rosy, flushed cheeks" },
        { id: "beard", label: "ひげ", en: "short beard", img: "a short, neatly trimmed beard and mustache" }
      ]
    },

    /* ───────── 髪 ───────── */
    {
      id: "hairstyle", group: "hair", label: "髪型", type: "image", shot: "hair",
      options: [
        { id: "buzz", label: "坊主", en: "buzz cut", img: "a very short buzz cut" },
        { id: "veryshort", label: "ベリーショート", en: "very short pixie cut", img: "a very short pixie cut" },
        { id: "short", label: "ショート", en: "short hair", img: "short hair ending above the ears" },
        { id: "twoblock", label: "ツーブロック", en: "undercut two-block hairstyle", img: "a two-block undercut: shaved short sides with longer hair on top" },
        { id: "mash", label: "マッシュ", en: "mushroom cut", img: "a rounded mushroom cut with even length all around" },
        { id: "slicked", label: "オールバック", en: "slicked-back hair", img: "medium-short hair slicked straight back from the forehead" },
        { id: "wolf", label: "ウルフカット", en: "wolf cut", img: "a layered wolf cut: shaggy short top and longer layers at the nape" },
        { id: "bob", label: "ボブ", en: "bob cut", img: "a chin-length bob cut" },
        { id: "medium", label: "ミディアム", en: "shoulder-length hair", img: "loose shoulder-length hair" },
        { id: "semilong", label: "セミロング", en: "semi-long hair past the shoulders", img: "loose hair reaching just below the shoulder blades" },
        { id: "long", label: "ロング", en: "long hair", img: "loose long hair reaching the middle of the back" },
        { id: "verylong", label: "スーパーロング", en: "very long hair reaching the hips", img: "very long loose hair reaching the hips" },
        { id: "ponytail", label: "ポニーテール", en: "high ponytail", img: "long hair tied in a single high ponytail at the back of the head" },
        { id: "lowtail", label: "ひとつ結び（低め）", en: "low ponytail", img: "long hair tied in a single low ponytail at the nape" },
        { id: "sidetail", label: "サイドテール", en: "side ponytail", img: "long hair tied in a single ponytail on one side of the head" },
        { id: "twintails", label: "ツインテール", en: "twin tails", img: "long hair tied in two ponytails, one on each side of the head" },
        { id: "bun", label: "お団子", en: "hair bun", img: "hair gathered into a single round bun on top of the head" },
        { id: "doublebun", label: "ダブルお団子", en: "double buns", img: "hair gathered into two round buns, one on each side of the top of the head" },
        { id: "braid", label: "三つ編み（1本）", en: "single long braid", img: "long hair in one thick braid hanging down the back" },
        { id: "twinbraids", label: "おさげ（2本）", en: "twin braids", img: "long hair in two braids hanging in front of the shoulders" },
        { id: "halfup", label: "ハーフアップ", en: "half-up hairstyle", img: "long loose hair with the upper half tied back at the crown" },
        { id: "afro", label: "アフロ", en: "afro", img: "a large, round afro" },
        { id: "dreads", label: "ドレッドロックス", en: "dreadlocks", img: "shoulder-length dreadlocks" }
      ]
    },
    {
      id: "bangs", group: "hair", label: "前髪", type: "image", shot: "faceFront",
      options: [
        { id: "blunt", label: "ぱっつん", en: "blunt bangs", img: "straight-cut blunt bangs ending just above the eyebrows" },
        { id: "side", label: "流し前髪", en: "side-swept bangs", img: "side-swept bangs falling diagonally across the forehead" },
        { id: "center", label: "センター分け", en: "center-parted bangs", img: "bangs parted in the center, framing both sides of the face" },
        { id: "seethrough", label: "シースルー", en: "thin see-through bangs", img: "thin, sparse see-through bangs with the forehead partly visible" },
        { id: "none", label: "おでこ出し", en: "no bangs, forehead visible", img: "no bangs, hair pulled back so the whole forehead is visible" },
        { id: "covering", label: "目隠れ", en: "long bangs covering one eye", img: "long bangs falling over and covering one eye" }
      ]
    },
    {
      id: "hairTexture", group: "hair", label: "髪質", type: "image", shot: "hair",
      options: [
        { id: "straight", label: "ストレート", en: "straight hair", img: "medium-long, perfectly straight hair" },
        { id: "wavy", label: "ゆるふわウェーブ", en: "soft wavy hair", img: "medium-long hair with soft, loose waves" },
        { id: "curly", label: "強いカール", en: "curly hair", img: "medium-long hair with tight, springy curls" },
        { id: "messy", label: "くせ毛・はね毛", en: "messy unruly hair", img: "medium-long hair that is messy and unruly with flicked-out ends" },
        { id: "ahoge", label: "アホ毛つき", en: "ahoge, single strand sticking up", img: "medium-long straight hair with a single strand sticking up and curving from the top of the head" }
      ]
    },
    {
      id: "hairColor", group: "hair", label: "髪の色", type: "color",
      sections: { natural: "地毛の色（現実にある色）", fantasy: "染髪・アニメ調の色" },
      options: [
        { id: "black", label: "黒", hex: "#1C1A1A", en: "black hair", section: "natural" },
        { id: "darkbrown", label: "濃い茶", hex: "#3E2A1F", en: "dark brown hair", section: "natural" },
        { id: "brown", label: "茶", hex: "#6B4A32", en: "brown hair", section: "natural" },
        { id: "lightbrown", label: "明るい茶", hex: "#9C7350", en: "light brown hair", section: "natural" },
        { id: "auburn", label: "赤褐色（オーバーン）", hex: "#7A3A22", en: "auburn hair", section: "natural" },
        { id: "ginger", label: "赤毛", hex: "#B0582F", en: "natural ginger hair", section: "natural" },
        { id: "blonde", label: "金（ブロンド）", hex: "#D2B26E", en: "blonde hair", section: "natural" },
        { id: "platinum", label: "プラチナブロンド", hex: "#E8DDBF", en: "platinum blonde hair", section: "natural" },
        { id: "gray", label: "白髪まじり", hex: "#8A8B8E", en: "graying salt-and-pepper hair", section: "natural" },
        { id: "white", label: "白髪", hex: "#ECEBE6", en: "white hair", section: "natural" },
        { id: "silver", label: "銀", hex: "#BFC4CB", en: "silver hair", section: "fantasy" },
        { id: "red", label: "赤", hex: "#C2272D", en: "bright red hair", section: "fantasy" },
        { id: "orange", label: "オレンジ", hex: "#E67A2E", en: "orange hair", section: "fantasy" },
        { id: "pink", label: "ピンク", hex: "#EE97B9", en: "pink hair", section: "fantasy" },
        { id: "purple", label: "紫", hex: "#7C55B5", en: "purple hair", section: "fantasy" },
        { id: "blue", label: "青", hex: "#2D58B0", en: "blue hair", section: "fantasy" },
        { id: "lightblue", label: "水色", hex: "#86C9E8", en: "light blue hair", section: "fantasy" },
        { id: "green", label: "緑", hex: "#3F8C55", en: "green hair", section: "fantasy" }
      ]
    },

    /* ───────── 服装 ───────── */
    {
      id: "tops", group: "outfit", label: "トップス", type: "image", shot: "mannequinUpper",
      hint: "ワンピースなど上下一体のものもここで選びます",
      options: [
        { id: "tshirt", label: "Tシャツ", en: "t-shirt", img: "a plain short-sleeved crew-neck T-shirt" },
        { id: "shirt", label: "シャツ（襟付き）", en: "collared button-up shirt", img: "a long-sleeved collared button-up shirt" },
        { id: "blouse", label: "ブラウス", en: "frilled blouse", img: "a soft blouse with a small frilled collar" },
        { id: "hoodie", label: "パーカー", en: "hoodie", img: "a pullover hoodie with the hood down" },
        { id: "sweater", label: "ニット・セーター", en: "knit sweater", img: "a crew-neck cable-knit sweater" },
        { id: "turtleneck", label: "タートルネック", en: "turtleneck", img: "a fitted long-sleeved turtleneck" },
        { id: "tanktop", label: "タンクトップ", en: "tank top", img: "a plain sleeveless tank top" },
        { id: "sailor", label: "セーラー服", en: "sailor school uniform top", img: "a Japanese sailor-style school uniform top with a large square sailor collar and a neckerchief" },
        { id: "gakuran", label: "学ラン", en: "gakuran school uniform", img: "a Japanese gakuran school uniform jacket with a standing collar and a single row of buttons" },
        { id: "jersey", label: "ジャージ", en: "track jacket", img: "a zip-up track jacket" },
        { id: "onepiece", label: "ワンピース（膝丈）", en: "knee-length dress", img: "a simple knee-length one-piece dress with short sleeves (top and skirt in one piece)" },
        { id: "longdress", label: "ロングドレス", en: "elegant long gown", img: "an elegant floor-length gown" },
        { id: "kimono", label: "着物", en: "kimono", img: "a traditional Japanese kimono with an obi sash (full length)" },
        { id: "china", label: "チャイナ服", en: "cheongsam", img: "a cheongsam (Chinese dress) with a mandarin collar and side slit" },
        { id: "robe", label: "ローブ（魔法使い風）", en: "wizard robe", img: "a long, loose fantasy wizard robe with wide sleeves" },
        { id: "armor", label: "鎧", en: "plate armor", img: "fantasy knight plate armor covering the torso and arms" },
        { id: "maid", label: "メイド服", en: "maid outfit", img: "a classic maid outfit: dark dress with a white apron and white collar" }
      ]
    },
    {
      id: "bottoms", group: "outfit", label: "ボトムス", type: "image", shot: "mannequinLower",
      options: [
        { id: "none", label: "なし（トップスが一体型）", en: "", none: true },
        { id: "jeans", label: "ジーンズ", en: "jeans", img: "straight-leg indigo denim jeans" },
        { id: "slacks", label: "スラックス", en: "slacks", img: "tailored straight slacks with a center crease" },
        { id: "wide", label: "ワイドパンツ", en: "wide-leg pants", img: "loose, wide-leg trousers" },
        { id: "cargo", label: "カーゴパンツ", en: "cargo pants", img: "cargo pants with large side pockets" },
        { id: "sweatpants", label: "スウェットパンツ", en: "sweatpants", img: "jogger sweatpants with elastic cuffs" },
        { id: "shorts", label: "ショートパンツ", en: "shorts", img: "shorts ending mid-thigh" },
        { id: "pleated", label: "プリーツスカート（ミニ）", en: "pleated miniskirt", img: "a pleated miniskirt ending mid-thigh" },
        { id: "flare", label: "フレアスカート（膝丈）", en: "knee-length flared skirt", img: "a knee-length flared skirt" },
        { id: "longskirt", label: "ロングスカート", en: "long skirt", img: "an ankle-length long skirt" },
        { id: "tight", label: "タイトスカート", en: "pencil skirt", img: "a knee-length fitted pencil skirt" },
        { id: "hakama", label: "袴", en: "hakama", img: "traditional Japanese hakama trousers with wide pleated legs" }
      ]
    },
    {
      id: "outer", group: "outfit", label: "アウター", type: "image", shot: "mannequinKnee",
      options: [
        { id: "none", label: "なし", en: "", none: true },
        { id: "blazer", label: "ブレザー", en: "blazer", img: "an open school-style blazer" },
        { id: "suit", label: "スーツジャケット", en: "suit jacket", img: "a tailored business suit jacket, buttoned" },
        { id: "cardigan", label: "カーディガン", en: "cardigan", img: "an open knit cardigan" },
        { id: "denim", label: "デニムジャケット", en: "denim jacket", img: "an open indigo denim jacket" },
        { id: "leather", label: "レザージャケット", en: "leather jacket", img: "a black leather biker jacket" },
        { id: "trench", label: "トレンチコート", en: "trench coat", img: "a belted knee-length trench coat" },
        { id: "down", label: "ダウンジャケット", en: "puffer jacket", img: "a quilted puffer down jacket" },
        { id: "labcoat", label: "白衣", en: "white lab coat", img: "an open white lab coat" },
        { id: "haori", label: "羽織", en: "haori jacket", img: "an open traditional Japanese haori jacket" },
        { id: "cape", label: "マント", en: "cape", img: "a long cape fastened at the neck, reaching the knees" }
      ]
    },
    {
      id: "shoes", group: "outfit", label: "靴", type: "image", shot: "feet",
      options: [
        { id: "sneakers", label: "スニーカー", en: "sneakers", img: "low-top canvas sneakers" },
        { id: "loafers", label: "ローファー", en: "loafers", img: "classic penny loafers" },
        { id: "boots", label: "ショートブーツ", en: "ankle boots", img: "ankle-high lace-up boots" },
        { id: "longboots", label: "ロングブーツ", en: "knee-high boots", img: "knee-high boots" },
        { id: "heels", label: "パンプス・ヒール", en: "high heels", img: "classic pointed-toe high-heel pumps" },
        { id: "sandals", label: "サンダル", en: "sandals", img: "open-toe strap sandals" },
        { id: "geta", label: "下駄・草履", en: "geta sandals", img: "traditional Japanese wooden geta sandals worn with white tabi socks" },
        { id: "barefoot", label: "裸足", en: "barefoot", img: "bare feet with no shoes" }
      ]
    },
    {
      id: "legwear", group: "outfit", label: "靴下・レッグウェア", type: "image", shot: "legs",
      options: [
        { id: "none", label: "なし・見えない", en: "", none: true },
        { id: "ankle", label: "くるぶし丈ソックス", en: "ankle socks", img: "short ankle socks" },
        { id: "crew", label: "クルー丈ソックス", en: "crew socks", img: "mid-calf crew socks" },
        { id: "knee", label: "ハイソックス", en: "knee-high socks", img: "knee-high socks" },
        { id: "thigh", label: "ニーハイ", en: "thigh-high socks", img: "thigh-high socks" },
        { id: "tights", label: "タイツ", en: "opaque tights", img: "opaque tights covering the legs" },
        { id: "stockings", label: "ストッキング", en: "sheer stockings", img: "sheer, semi-transparent stockings" }
      ]
    },
    {
      id: "mainColor", group: "outfit", label: "服のメインカラー", type: "color",
      options: [
        { id: "white", label: "白", hex: "#F7F7F5", en: "white" },
        { id: "black", label: "黒", hex: "#1F1F22", en: "black" },
        { id: "gray", label: "グレー", hex: "#8B8E94", en: "gray" },
        { id: "navy", label: "紺", hex: "#22305A", en: "navy blue" },
        { id: "beige", label: "ベージュ", hex: "#D9C3A0", en: "beige" },
        { id: "brown", label: "茶", hex: "#7A5235", en: "brown" },
        { id: "red", label: "赤", hex: "#C2272D", en: "red" },
        { id: "pink", label: "ピンク", hex: "#EE97B9", en: "pink" },
        { id: "orange", label: "オレンジ", hex: "#E67A2E", en: "orange" },
        { id: "yellow", label: "黄", hex: "#EFC93A", en: "yellow" },
        { id: "green", label: "緑", hex: "#3F8C55", en: "green" },
        { id: "khaki", label: "カーキ", hex: "#7D7A4F", en: "khaki" },
        { id: "blue", label: "青", hex: "#2D58B0", en: "blue" },
        { id: "lightblue", label: "水色", hex: "#86C9E8", en: "light blue" },
        { id: "purple", label: "紫", hex: "#7C55B5", en: "purple" }
      ],
      enTemplate: "outfit mainly in {en}"
    },
    {
      id: "subColor", group: "outfit", label: "服のサブカラー", type: "color",
      optionsFrom: "mainColor",
      enTemplate: "with {en} accents"
    },
    {
      id: "pattern", group: "outfit", label: "柄", type: "image", shot: "swatch",
      options: [
        { id: "plain", label: "無地", en: "", none: true },
        { id: "stripe", label: "ストライプ", en: "striped pattern", img: "evenly spaced vertical stripes" },
        { id: "border", label: "ボーダー", en: "horizontal striped pattern", img: "evenly spaced horizontal stripes" },
        { id: "check", label: "チェック", en: "plaid pattern", img: "a classic tartan plaid pattern" },
        { id: "dot", label: "水玉", en: "polka dot pattern", img: "an evenly spaced polka dot pattern" },
        { id: "floral", label: "花柄", en: "floral pattern", img: "a simple small floral pattern" },
        { id: "camo", label: "迷彩", en: "camouflage pattern", img: "a camouflage pattern" },
        { id: "japanese", label: "和柄", en: "traditional Japanese pattern", img: "a traditional Japanese seigaiha wave pattern" }
      ]
    },

    /* ───────── 小物 ───────── */
    {
      id: "headwear", group: "item", label: "頭の装飾", type: "image", shot: "headItem",
      options: [
        { id: "none", label: "なし", en: "", none: true },
        { id: "cap", label: "キャップ", en: "baseball cap", img: "a baseball cap" },
        { id: "beanie", label: "ニット帽", en: "beanie", img: "a knit beanie" },
        { id: "beret", label: "ベレー帽", en: "beret", img: "a beret tilted to one side" },
        { id: "straw", label: "麦わら帽子", en: "straw hat", img: "a wide-brimmed straw hat" },
        { id: "witch", label: "とんがり帽子", en: "witch hat", img: "a tall pointed fantasy witch hat" },
        { id: "headband", label: "カチューシャ", en: "headband", img: "a plain hair headband" },
        { id: "ribbon", label: "リボン", en: "hair ribbon", img: "a large hair ribbon bow tied at the back of the head" },
        { id: "hairpin", label: "ヘアピン", en: "hairpins", img: "two small hair clips on the side of the bangs" },
        { id: "catears", label: "猫耳", en: "cat ears", img: "a pair of cat ears on top of the head" },
        { id: "horns", label: "角", en: "small horns", img: "a pair of small curved horns on top of the head" },
        { id: "tiara", label: "ティアラ", en: "tiara", img: "a delicate tiara" }
      ]
    },
    {
      id: "eyewear", group: "item", label: "メガネ・目元", type: "image", shot: "faceFront",
      options: [
        { id: "none", label: "なし", en: "", none: true },
        { id: "round", label: "丸メガネ", en: "round glasses", img: "thin round-frame glasses" },
        { id: "square", label: "四角メガネ", en: "rectangular glasses", img: "rectangular-frame glasses" },
        { id: "halfrim", label: "アンダーリム", en: "half-rim glasses", img: "half-rim glasses with frames only under the lenses" },
        { id: "sunglasses", label: "サングラス", en: "sunglasses", img: "dark sunglasses" },
        { id: "monocle", label: "片眼鏡", en: "monocle", img: "a monocle over one eye" },
        { id: "eyepatch", label: "眼帯", en: "eyepatch", img: "a plain eyepatch over one eye" }
      ]
    },
    {
      id: "accessory", group: "item", label: "アクセサリー", type: "image", shot: "itemBust", multi: true,
      hint: "複数選べます",
      options: [
        { id: "none", label: "なし", en: "", none: true },
        { id: "necklace", label: "ネックレス", en: "pendant necklace", img: "a thin chain necklace with a small pendant" },
        { id: "choker", label: "チョーカー", en: "choker", img: "a black ribbon choker" },
        { id: "earrings", label: "ピアス・イヤリング", en: "earrings", img: "small hoop earrings" },
        { id: "necktie", label: "ネクタイ", en: "necktie", img: "a necktie worn with a collared shirt" },
        { id: "bowtie", label: "リボンタイ", en: "ribbon bow tie", img: "a ribbon bow tie at the collar" },
        { id: "scarf", label: "マフラー", en: "scarf", img: "a knitted scarf wrapped around the neck" },
        { id: "headphones", label: "ヘッドホン", en: "headphones around neck", img: "over-ear headphones resting around the neck" },
        { id: "gloves", label: "手袋", en: "gloves", img: "a pair of fitted gloves, hands visible in front of the chest" },
        { id: "watch", label: "腕時計", en: "wristwatch", img: "a wristwatch on the left wrist, hand raised to chest height" },
        { id: "bag", label: "ショルダーバッグ", en: "shoulder bag", img: "a small shoulder bag with a strap across the body" }
      ]
    },

    /* ───────── ポーズ・画風 ───────── */
    {
      id: "pose", group: "finish", label: "ポーズ", type: "image", shot: "mannequinFull",
      options: [
        { id: "standing", label: "直立", en: "standing straight", img: "standing straight with arms relaxed at the sides" },
        { id: "contrapposto", label: "片足重心", en: "relaxed standing pose", img: "standing relaxed with weight on one leg and one hand on the hip" },
        { id: "armscrossed", label: "腕組み", en: "arms crossed", img: "standing with arms crossed over the chest" },
        { id: "peace", label: "ピース", en: "making a peace sign", img: "standing and making a V peace sign with one hand near the face" },
        { id: "wave", label: "手を振る", en: "waving", img: "standing and waving one raised hand" },
        { id: "walking", label: "歩く", en: "walking", img: "walking forward mid-stride" },
        { id: "running", label: "走る", en: "running", img: "running dynamically, mid-stride" },
        { id: "sitting", label: "座る", en: "sitting on a chair", img: "sitting upright on a simple stool" },
        { id: "lookback", label: "振り返り", en: "looking back over the shoulder", img: "standing with the back turned, looking back over the shoulder" },
        { id: "jump", label: "ジャンプ", en: "jumping", img: "jumping in the air with both arms raised" }
      ]
    },
    {
      id: "framing", group: "finish", label: "構図", type: "text",
      options: [
        { id: "full", label: "全身", desc: "頭からつま先まで", en: "full body shot" },
        { id: "knee", label: "膝上", desc: "膝から上", en: "knee-up shot" },
        { id: "upper", label: "上半身", desc: "腰から上", en: "upper body shot" },
        { id: "bust", label: "バストアップ", desc: "胸から上", en: "bust-up portrait" },
        { id: "face", label: "顔アップ", desc: "顔中心", en: "close-up of face" }
      ]
    },
    {
      id: "artStyle", group: "finish", label: "画風", type: "text",
      options: [
        { id: "anime", label: "アニメ調", desc: "セル塗り・はっきりした線", en: "anime style" },
        { id: "illust", label: "イラスト調", desc: "柔らかい塗りのイラスト", en: "soft digital illustration" },
        { id: "semireal", label: "セミリアル", desc: "アニメと写実の中間", en: "semi-realistic digital painting" },
        { id: "real", label: "写実的", desc: "写真に近い", en: "photorealistic" },
        { id: "chibi", label: "デフォルメ（ちびキャラ）", desc: "2〜3頭身", en: "chibi, super deformed" },
        { id: "watercolor", label: "水彩風", desc: "にじみのある淡い塗り", en: "watercolor painting" },
        { id: "pixel", label: "ドット絵", desc: "レトロゲーム風", en: "pixel art" }
      ],
      prefix: true
    },
    {
      id: "background", group: "finish", label: "背景", type: "text",
      options: [
        { id: "white", label: "白背景", desc: "キャラクターのみ", en: "plain white background" },
        { id: "simple", label: "シンプル（単色）", desc: "淡い単色", en: "simple solid color background" },
        { id: "school", label: "学校", en: "school classroom background" },
        { id: "city", label: "街中", en: "city street background" },
        { id: "nature", label: "自然・森", en: "forest background" },
        { id: "fantasy", label: "ファンタジー", en: "fantasy landscape background" },
        { id: "night", label: "夜景", en: "night cityscape background" }
      ]
    }
  ]
};
