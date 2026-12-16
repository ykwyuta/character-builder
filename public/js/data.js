/*
 * キャラクタービルダーの選択肢データ
 *
 * - type: "image" … サンプル画像から選ぶ（images/<カテゴリID>/<選択肢ID>.webp または .png）
 *         "color" … 色見本から選ぶ（hex を使う）
 *         "text"  … 言葉で十分に伝わる項目
 * - shot: サンプル画像の構図テンプレート（scripts/generate-image-guide.js が指示書の生成に使う）
 * - 英語プロンプトの文章表現は js/prompt.js にまとめています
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
        { id: "female", label: "女性" },
        { id: "male", label: "男性" },
        { id: "androgynous", label: "中性的" }
      ]
    },
    {
      id: "species", group: "basic", label: "種族", type: "image", shot: "species", random: false,
      options: [
        { id: "human", label: "人間", img: "a human with rounded human ears and no supernatural features" },
        { id: "elf", label: "エルフ", img: "a graceful adult elf with very long, unmistakable pointed ears, fully visible" },
        { id: "dwarf", label: "ドワーフ", img: "a short, stocky adult fantasy dwarf with a broad build and a thick braided beard" },
        { id: "fairy", label: "妖精", img: "a tiny adult fairy with two pairs of translucent veined wings and a delicate build" },
        { id: "orc", label: "オーク", img: "a broad adult orc with muted green skin, a broad jaw and two modest upturned lower tusks" },
        { id: "dragonkin", label: "竜人", img: "an adult humanoid dragonfolk character with subtle facial scales, swept-back horns and a visible reptilian tail" }
      ]
    },
    {
      id: "age", group: "basic", label: "年齢層", type: "image", shot: "portrait",
      options: [
        { id: "child", label: "子ども（〜12歳）", img: "a child around 8 years old" },
        { id: "teen", label: "10代", img: "a teenager around 16 years old" },
        { id: "twenties", label: "20代", img: "a young adult around 25 years old" },
        { id: "thirties", label: "30〜40代", img: "an adult around 38 years old" },
        { id: "middle", label: "50〜60代", img: "a middle-aged adult around 55 years old with subtle wrinkles" },
        { id: "elder", label: "高齢", img: "an elderly person around 75 years old with wrinkles and gray hair" }
      ]
    },
    {
      id: "height", group: "basic", label: "身長", type: "text",
      options: [
        { id: "short", label: "低め", desc: "〜150cm くらい" },
        { id: "average", label: "平均的", desc: "160cm 前後" },
        { id: "tall", label: "高め", desc: "175cm 前後" },
        { id: "verytall", label: "とても高い", desc: "185cm 以上" }
      ]
    },
    {
      id: "body", group: "basic", label: "体型", type: "image", shot: "mannequinFull",
      options: [
        { id: "slim", label: "細身", img: "a slim, slender body build" },
        { id: "standard", label: "標準", img: "an average, standard body build" },
        { id: "athletic", label: "筋肉質", img: "an athletic, visibly muscular body build" },
        { id: "sturdy", label: "がっしり", img: "a broad-shouldered, sturdy and solid body build" },
        { id: "chubby", label: "ぽっちゃり", img: "a soft, chubby, plump body build" },
        { id: "petite", label: "小柄", img: "a small, petite body build with short limbs" }
      ]
    },
    {
      id: "skin", group: "basic", label: "肌の色", type: "color",
      options: [
        { id: "fair", label: "色白", hex: "#F8E4D6" },
        { id: "light", label: "明るい肌", hex: "#EFCDB2" },
        { id: "medium", label: "標準", hex: "#DDB08A" },
        { id: "tan", label: "小麦色", hex: "#C48B5F" },
        { id: "brown", label: "褐色", hex: "#8F5B3A" },
        { id: "dark", label: "濃い褐色", hex: "#5A3622" },
        { id: "pale", label: "青白い", hex: "#E4E2EA" }
      ]
    },

    /* ───────── 顔 ───────── */
    {
      id: "faceShape", group: "face", label: "輪郭", type: "image", shot: "faceFront",
      options: [
        { id: "round", label: "丸顔", img: "a round face shape with full cheeks" },
        { id: "oval", label: "卵型", img: "a balanced oval face shape" },
        { id: "long", label: "面長", img: "a long, narrow face shape" },
        { id: "square", label: "四角（エラ張り）", img: "a square face shape with a strong, angular jawline" },
        { id: "heart", label: "逆三角（シャープ）", img: "a heart-shaped face with a wide forehead and a narrow pointed chin" }
      ]
    },
    {
      id: "eyeShape", group: "face", label: "目の形", type: "image", shot: "eyes",
      options: [
        { id: "round", label: "丸目（ぱっちり）", img: "large, round, wide-open eyes" },
        { id: "upturned", label: "つり目", img: "eyes with outer corners clearly lifted upward (upturned eyes)" },
        { id: "droopy", label: "たれ目", img: "eyes with outer corners gently drooping downward (droopy eyes)" },
        { id: "almond", label: "切れ長", img: "long, narrow, almond-shaped eyes" },
        { id: "narrow", label: "細目（糸目）", img: "very thin, almost closed narrow eyes" },
        { id: "halfclosed", label: "ジト目（半目）", img: "half-lidded eyes with the upper lids covering the top half of the irises" }
      ]
    },
    {
      id: "eyeColor", group: "face", label: "目の色", type: "color",
      sections: { natural: "現実にある目の色", fantasy: "アニメ・ファンタジーの目の色" },
      options: [
        { id: "black", label: "黒", hex: "#1E1B1A", section: "natural" },
        { id: "darkbrown", label: "焦げ茶", hex: "#4A2E1F", section: "natural" },
        { id: "brown", label: "茶", hex: "#8A5A35", section: "natural" },
        { id: "hazel", label: "ヘーゼル", hex: "#8E7A3E", section: "natural" },
        { id: "amber", label: "琥珀", hex: "#B9852F", section: "natural" },
        { id: "green", label: "緑", hex: "#5E8A5C", section: "natural" },
        { id: "blue", label: "青", hex: "#4A72A8", section: "natural" },
        { id: "lightblue", label: "淡い青", hex: "#8DB3CF", section: "natural" },
        { id: "gray", label: "灰", hex: "#8C939B", section: "natural" },
        { id: "gold", label: "金", hex: "#E6C14A", section: "fantasy" },
        { id: "red", label: "赤", hex: "#C0323A", section: "fantasy" },
        { id: "purple", label: "紫", hex: "#7B4BB0", section: "fantasy" },
        { id: "pink", label: "ピンク", hex: "#E07AA8", section: "fantasy" },
        { id: "vividblue", label: "鮮やかな青", hex: "#2F6BE0", section: "fantasy" },
        { id: "vividgreen", label: "鮮やかな緑", hex: "#2FB86A", section: "fantasy" }
      ]
    },
    {
      id: "eyebrows", group: "face", label: "眉", type: "image", shot: "eyes",
      options: [
        { id: "natural", label: "ナチュラル", img: "natural, medium-thickness eyebrows with a soft curve" },
        { id: "thick", label: "太眉", img: "thick, bold, dense eyebrows" },
        { id: "thin", label: "細眉", img: "thin, fine eyebrows" },
        { id: "straight", label: "平行眉", img: "straight, horizontal flat eyebrows" },
        { id: "arched", label: "アーチ眉", img: "high, clearly arched eyebrows" },
        { id: "worried", label: "困り眉", img: "eyebrows with inner ends raised and outer ends lowered, a worried look" }
      ]
    },
    {
      id: "expression", group: "face", label: "表情", type: "image", shot: "faceFront",
      options: [
        { id: "neutral", label: "無表情", img: "a calm, neutral expression with a closed mouth" },
        { id: "smile", label: "微笑み", img: "a gentle closed-mouth smile" },
        { id: "grin", label: "満面の笑み", img: "a big, bright open-mouth smile" },
        { id: "cool", label: "クール", img: "a cool, confident expression with slightly narrowed eyes" },
        { id: "angry", label: "怒り", img: "an angry expression with furrowed brows" },
        { id: "shy", label: "照れ", img: "a shy expression with blushing cheeks and averted gaze" },
        { id: "surprised", label: "驚き", img: "a surprised expression with wide eyes and open mouth" },
        { id: "sad", label: "悲しみ", img: "a sad expression with teary eyes" }
      ]
    },
    {
      id: "faceMark", group: "face", label: "顔の特徴", type: "image", shot: "faceFront", multi: true,
      options: [
        { id: "none", label: "なし", none: true },
        { id: "freckles", label: "そばかす", img: "light freckles across the nose and cheeks" },
        { id: "mole", label: "泣きぼくろ", img: "a small mole just below the outer corner of one eye" },
        { id: "scar", label: "頬の傷", img: "a thin healed scar across one cheek" },
        { id: "fang", label: "八重歯", img: "a slightly open smile showing one small pointed fang tooth" },
        { id: "blush", label: "頬の赤み", img: "naturally rosy, flushed cheeks" },
        { id: "beard", label: "ひげ", img: "a short, neatly trimmed beard and mustache" }
      ]
    },

    /* ───────── 髪 ───────── */
    {
      id: "hairstyle", group: "hair", label: "髪型", type: "image", shot: "hair",
      options: [
        { id: "buzz", label: "坊主", img: "a very short buzz cut" },
        { id: "veryshort", label: "ベリーショート", img: "a very short pixie cut" },
        { id: "short", label: "ショート", img: "short hair ending above the ears" },
        { id: "twoblock", label: "ツーブロック", img: "a two-block undercut: shaved short sides with longer hair on top" },
        { id: "mash", label: "マッシュ", img: "a rounded mushroom cut with even length all around" },
        { id: "slicked", label: "オールバック", img: "medium-short hair slicked straight back from the forehead" },
        { id: "wolf", label: "ウルフカット", img: "a layered wolf cut: shaggy short top and longer layers at the nape" },
        { id: "bob", label: "ボブ", img: "a chin-length bob cut" },
        { id: "medium", label: "ミディアム", img: "loose shoulder-length hair" },
        { id: "semilong", label: "セミロング", img: "loose hair reaching just below the shoulder blades" },
        { id: "long", label: "ロング", img: "loose long hair reaching the middle of the back" },
        { id: "verylong", label: "スーパーロング", img: "very long loose hair reaching the hips" },
        { id: "ponytail", label: "ポニーテール", img: "long hair tied in a single high ponytail at the back of the head" },
        { id: "lowtail", label: "ひとつ結び（低め）", img: "long hair tied in a single low ponytail at the nape" },
        { id: "sidetail", label: "サイドテール", img: "long hair tied in a single ponytail on one side of the head" },
        { id: "twintails", label: "ツインテール", img: "long hair tied in two ponytails, one on each side of the head" },
        { id: "bun", label: "お団子", img: "hair gathered into a single round bun on top of the head" },
        { id: "doublebun", label: "ダブルお団子", img: "hair gathered into two round buns, one on each side of the top of the head" },
        { id: "braid", label: "三つ編み（1本）", img: "long hair in one thick braid hanging down the back" },
        { id: "twinbraids", label: "おさげ（2本）", img: "long hair in two braids hanging in front of the shoulders" },
        { id: "halfup", label: "ハーフアップ", img: "long loose hair with the upper half tied back at the crown" },
        { id: "afro", label: "アフロ", img: "a large, round afro" },
        { id: "dreads", label: "ドレッドロックス", img: "shoulder-length dreadlocks" }
      ]
    },
    {
      id: "bangs", group: "hair", label: "前髪", type: "image", shot: "faceFront",
      options: [
        { id: "blunt", label: "ぱっつん", img: "straight-cut blunt bangs ending just above the eyebrows" },
        { id: "side", label: "流し前髪", img: "side-swept bangs falling diagonally across the forehead" },
        { id: "center", label: "センター分け", img: "bangs parted in the center, framing both sides of the face" },
        { id: "seethrough", label: "シースルー", img: "thin, sparse see-through bangs with the forehead partly visible" },
        { id: "none", label: "おでこ出し", img: "no bangs, hair pulled back so the whole forehead is visible" },
        { id: "covering", label: "目隠れ", img: "long bangs falling over and covering one eye" }
      ]
    },
    {
      id: "hairTexture", group: "hair", label: "髪質", type: "image", shot: "hair",
      options: [
        { id: "straight", label: "ストレート", img: "medium-long, perfectly straight hair" },
        { id: "wavy", label: "ゆるふわウェーブ", img: "medium-long hair with soft, loose waves" },
        { id: "curly", label: "強いカール", img: "medium-long hair with tight, springy curls" },
        { id: "messy", label: "くせ毛・はね毛", img: "medium-long hair that is messy and unruly with flicked-out ends" },
        { id: "ahoge", label: "アホ毛つき", img: "medium-long straight hair with a single strand sticking up and curving from the top of the head" }
      ]
    },
    {
      id: "hairColor", group: "hair", label: "髪の色", type: "color",
      sections: { natural: "地毛の色（現実にある色）", fantasy: "染髪・アニメ調の色" },
      options: [
        { id: "black", label: "黒", hex: "#1C1A1A", section: "natural" },
        { id: "darkbrown", label: "濃い茶", hex: "#3E2A1F", section: "natural" },
        { id: "brown", label: "茶", hex: "#6B4A32", section: "natural" },
        { id: "lightbrown", label: "明るい茶", hex: "#9C7350", section: "natural" },
        { id: "auburn", label: "赤褐色（オーバーン）", hex: "#7A3A22", section: "natural" },
        { id: "ginger", label: "赤毛", hex: "#B0582F", section: "natural" },
        { id: "blonde", label: "金（ブロンド）", hex: "#D2B26E", section: "natural" },
        { id: "platinum", label: "プラチナブロンド", hex: "#E8DDBF", section: "natural" },
        { id: "gray", label: "白髪まじり", hex: "#8A8B8E", section: "natural" },
        { id: "white", label: "白髪", hex: "#ECEBE6", section: "natural" },
        { id: "silver", label: "銀", hex: "#BFC4CB", section: "fantasy" },
        { id: "red", label: "赤", hex: "#C2272D", section: "fantasy" },
        { id: "orange", label: "オレンジ", hex: "#E67A2E", section: "fantasy" },
        { id: "pink", label: "ピンク", hex: "#EE97B9", section: "fantasy" },
        { id: "purple", label: "紫", hex: "#7C55B5", section: "fantasy" },
        { id: "blue", label: "青", hex: "#2D58B0", section: "fantasy" },
        { id: "lightblue", label: "水色", hex: "#86C9E8", section: "fantasy" },
        { id: "green", label: "緑", hex: "#3F8C55", section: "fantasy" }
      ]
    },

    /* ───────── 服装 ───────── */
    {
      id: "costume", group: "outfit", label: "時代衣装・民族衣装（一式）", type: "image", shot: "historicalOutfit", random: false,
      hint: "時代衣装は、トップス・ボトムス・アウターや水着と切り替えて使います。靴や小物は別に選べます。",
      sections: {
        heian: "日本・平安時代",
        china: "中国・唐〜宋",
        europe: "中世ヨーロッパ",
        middleEast: "中世の中東",
        samurai: "日本・武士の甲冑",
        pacific: "太平洋の島々"
      },
      options: [
        { id: "junihitoe", label: "十二単", img: "a late-Heian Japanese jūnihitoe court ensemble with many softly colored layered collars, long sleeves and a trailing white mo skirt", section: "heian", desc: "平安時代の女房装束" },
        { id: "sokutai", label: "束帯", img: "a late-Heian Japanese civil court sokutai with a dark round-neck outer robe, white wide trousers, black court cap and long trailing under-robe", section: "heian", desc: "平安時代の文官の正装" },
        { id: "tang", label: "唐の宮廷衣装", img: "a Tang-dynasty Chinese court ensemble with a short jacket, a high-waisted long skirt and a silk stole draped over both arms", section: "china", desc: "唐代の宮廷服" },
        { id: "song", label: "南宋の褙子", img: "a Southern Song Chinese ensemble with a long straight open-front beizi jacket, narrow sleeves and a wrapped skirt", section: "china", desc: "南宋の上着と巻きスカート" },
        { id: "cotehardie", label: "コタルディ", img: "a late-medieval western European côte-hardie, a fitted full-length gown with close sleeves and a row of small front buttons", section: "europe", desc: "中世後期の西欧の服" },
        { id: "houppelande", label: "ウプランド", img: "an early-15th-century Burgundian houppelande with a high collar, a belted full skirt and long, wide hanging sleeves", section: "europe", desc: "中世後期のブルゴーニュ風の長衣" },
        { id: "seljuk", label: "セルジューク朝風の宮廷衣装", img: "a medieval Iranian court ensemble inspired by Seljuq art, with a crossed-front patterned silk caftan belted at the waist, fitted trousers and soft boots", section: "middleEast", desc: "中世イランの宮廷衣装を参考にした見本" },
        { id: "mamluk", label: "マムルーク朝風の儀礼服", img: "a Mamluk-inspired ceremonial robe with a floor-length open silk layer, repeated ogival floral medallions and a plain ankle-length under-robe", section: "middleEast", desc: "中世エジプト・シリアの宮廷織物を参考にした見本" },
        { id: "oyoroi", label: "大鎧", img: "a Japanese samurai ō-yoroi with a box-shaped lacquered lamellar cuirass, broad rectangular shoulder guards, a four-sided divided skirt and a kabuto helmet", section: "samurai", desc: "大袖と四面の草摺を備えた騎馬武者の甲冑" },
        { id: "domaru", label: "胴丸", img: "a Japanese samurai dō-maru with a close-fitting wraparound lamellar cuirass fastened at the right side, a many-panel skirt and a simple kabuto helmet", section: "samurai", desc: "胴に沿って巻き、右脇で留める甲冑" },
        { id: "ahuula", label: "ʻAhu ʻula（羽根のケープ）", img: "a Native Hawaiian aliʻi ceremonial ensemble with a curved ʻahu ʻula feather cloak, natural red and yellow geometric featherwork and a plain barkcloth wrap", section: "pacific", desc: "ハワイの首長の装い" },
        { id: "pau", label: "Pāʻū（カパの巻きスカート）", img: "a Native Hawaiian pāʻū wrapped skirt in ochre kapa barkcloth, with hand-stamped geometric bands and a simple opaque neutral display top", section: "pacific", desc: "ハワイの樹皮布を使った装い" },
        { id: "taovala", label: "Taʻovala（腰に巻く敷物）", img: "a Tongan formal ensemble with a rectangular woven pandanus taʻovala waist mat tied with a cord over a long plain tupenu wrap and a collared shirt", section: "pacific", desc: "トンガの正装に用いる腰巻き" }
      ]
    },
    {
      id: "swimwear", group: "outfit", label: "水着", type: "image", shot: "flatLay", random: false,
      hint: "水着は、トップス・ボトムス・アウターや時代衣装と切り替えて使います。",
      sections: {
        beach: "ビーチ・プール",
        sport: "競泳",
        surf: "海・サーフィン",
        coverage: "フルカバー・ウェットスーツ"
      },
      options: [
        { id: "onepiece", label: "ワンピース水着", section: "beach", desc: "定番の一体型", img: "a classic one-piece swimsuit with a scoop neckline and broad shoulder straps" },
        { id: "highneck", label: "ハイネックワンピース", section: "beach", desc: "首元まで覆うワンピース", img: "a sleeveless high-neck one-piece swimsuit with a high rounded neckline and regular leg openings" },
        { id: "bikini", label: "ビキニ", section: "beach", desc: "上下に分かれた定番の水着", img: "a two-piece bikini with a structured triangle top and regular-rise bottoms" },
        { id: "highwaist", label: "ハイウエストビキニ", section: "beach", desc: "おへそ付近まで覆うボトム", img: "a two-piece bikini with a supportive straight-edged top and conspicuously high-waisted bottoms" },
        { id: "tankini", label: "タンキニ", section: "beach", desc: "タンクトップ型の上下別水着", img: "a tankini set with a hip-length sleeveless swim tank and separate swim bottoms" },
        { id: "swimdress", label: "スイムドレス", section: "beach", desc: "スカート付きの水着", img: "a one-piece swim dress with a short flared skirt over built-in swim briefs" },
        { id: "racerback", label: "競泳用ワンピース", section: "sport", desc: "動きやすいレーサーバック", img: "a streamlined racing one-piece swimsuit with wide straps and a visible racerback cut" },
        { id: "kneeskin", label: "競泳用ニースキン", section: "sport", desc: "肩から膝上までの一体型", img: "a sleeveless competitive kneeskin swimsuit extending to just above the knees with fitted legs" },
        { id: "swimbriefs", label: "競泳ブリーフ", section: "sport", desc: "股下の短い競泳パンツ", img: "a pair of low-drag competition swim briefs with high-cut sides and a drawstring waist" },
        { id: "jammer", label: "ジャマー", section: "sport", desc: "膝上まで密着する競泳パンツ", img: "a pair of fitted racing swim jammers from the waist to just above the knee" },
        { id: "trunks", label: "スイムトランクス", section: "surf", desc: "ゴムウエストの短め水着", img: "a pair of loose mid-thigh swim trunks with a gathered elastic waistband and an exterior drawstring" },
        { id: "boardshorts", label: "ボードショーツ", section: "surf", desc: "サーフィン向けの膝丈", img: "a pair of knee-length boardshorts with a flat lace-up waistband and a small flap cargo pocket" },
        { id: "rashguard", label: "ラッシュガードセット", section: "surf", desc: "長袖トップスとスイムショーツ", img: "a long-sleeved rash guard with separate mid-thigh swim shorts" },
        { id: "fullcoverage", label: "フード付きフルカバー水着", section: "coverage", desc: "頭・腕・脚まで覆う3点セット", img: "a full-coverage swim set with a separate fitted swim hood, a long-sleeved tunic and ankle-length swim leggings" },
        { id: "shorty", label: "ショーティー・ウェットスーツ", section: "coverage", desc: "半袖・膝上のネオプレンスーツ", img: "a shorty neoprene wetsuit with short sleeves, mid-thigh legs and a front zipper" },
        { id: "wetsuit", label: "フルウェットスーツ", section: "coverage", desc: "長袖・足首丈のネオプレンスーツ", img: "a full-length neoprene wetsuit with long sleeves, ankle-length legs, a zip front and reinforced knee panels" }
      ]
    },
    {
      id: "tops", group: "outfit", label: "トップス", type: "image", shot: "mannequinUpper",
      hint: "ワンピースなど上下一体のものもここで選びます",
      options: [
        { id: "tshirt", label: "Tシャツ", img: "a plain short-sleeved crew-neck T-shirt" },
        { id: "shirt", label: "シャツ（襟付き）", img: "a long-sleeved collared button-up shirt" },
        { id: "blouse", label: "ブラウス", img: "a soft blouse with a small frilled collar" },
        { id: "hoodie", label: "パーカー", img: "a pullover hoodie with the hood down" },
        { id: "sweater", label: "ニット・セーター", img: "a crew-neck cable-knit sweater" },
        { id: "turtleneck", label: "タートルネック", img: "a fitted long-sleeved turtleneck" },
        { id: "tanktop", label: "タンクトップ", img: "a plain sleeveless tank top" },
        { id: "sailor", label: "セーラー服", img: "a Japanese sailor-style school uniform top with a large square sailor collar and a neckerchief" },
        { id: "gakuran", label: "学ラン", img: "a Japanese gakuran school uniform jacket with a standing collar and a single row of buttons" },
        { id: "jersey", label: "ジャージ", img: "a zip-up track jacket" },
        { id: "onepiece", label: "ワンピース（膝丈）", img: "a simple knee-length one-piece dress with short sleeves (top and skirt in one piece)" },
        { id: "longdress", label: "ロングドレス", img: "an elegant floor-length gown" },
        { id: "kimono", label: "着物", img: "a traditional Japanese kimono with an obi sash (full length)" },
        { id: "china", label: "チャイナ服", img: "a cheongsam (Chinese dress) with a mandarin collar and side slit" },
        { id: "robe", label: "ローブ（魔法使い風）", img: "a long, loose fantasy wizard robe with wide sleeves" },
        { id: "armor", label: "鎧", img: "fantasy knight plate armor covering the torso and arms" },
        { id: "maid", label: "メイド服", img: "a classic maid outfit: dark dress with a white apron and white collar" }
      ]
    },
    {
      id: "bottoms", group: "outfit", label: "ボトムス", type: "image", shot: "mannequinLower",
      options: [
        { id: "none", label: "なし（トップスが一体型）", none: true },
        { id: "jeans", label: "ジーンズ", img: "straight-leg indigo denim jeans" },
        { id: "slacks", label: "スラックス", img: "tailored straight slacks with a center crease" },
        { id: "wide", label: "ワイドパンツ", img: "loose, wide-leg trousers" },
        { id: "cargo", label: "カーゴパンツ", img: "cargo pants with large side pockets" },
        { id: "sweatpants", label: "スウェットパンツ", img: "jogger sweatpants with elastic cuffs" },
        { id: "shorts", label: "ショートパンツ", img: "shorts ending mid-thigh" },
        { id: "pleated", label: "プリーツスカート（ミニ）", img: "a pleated miniskirt ending mid-thigh" },
        { id: "flare", label: "フレアスカート（膝丈）", img: "a knee-length flared skirt" },
        { id: "longskirt", label: "ロングスカート", img: "an ankle-length long skirt" },
        { id: "tight", label: "タイトスカート", img: "a knee-length fitted pencil skirt" },
        { id: "hakama", label: "袴", img: "traditional Japanese hakama trousers with wide pleated legs" }
      ]
    },
    {
      id: "outer", group: "outfit", label: "アウター", type: "image", shot: "mannequinKnee",
      options: [
        { id: "none", label: "なし", none: true },
        { id: "blazer", label: "ブレザー", img: "an open school-style blazer" },
        { id: "suit", label: "スーツジャケット", img: "a tailored business suit jacket, buttoned" },
        { id: "cardigan", label: "カーディガン", img: "an open knit cardigan" },
        { id: "denim", label: "デニムジャケット", img: "an open indigo denim jacket" },
        { id: "leather", label: "レザージャケット", img: "a black leather biker jacket" },
        { id: "trench", label: "トレンチコート", img: "a belted knee-length trench coat" },
        { id: "down", label: "ダウンジャケット", img: "a quilted puffer down jacket" },
        { id: "labcoat", label: "白衣", img: "an open white lab coat" },
        { id: "haori", label: "羽織", img: "an open traditional Japanese haori jacket" },
        { id: "cape", label: "マント", img: "a long cape fastened at the neck, reaching the knees" }
      ]
    },
    {
      id: "bra", group: "outfit", label: "下着（ブラジャー・カップ付きインナー）", type: "image", shot: "flatLay", random: false,
      hint: "上に着る服とは別に指定できます。",
      sections: {
        daily: "デイリー",
        sport: "スポーツ",
        design: "カップ・ストラップの形",
        inner: "カップ付きインナー"
      },
      options: [
        { id: "none", label: "なし", none: true },
        { id: "standard", label: "ブラジャー（スタンダード）", section: "daily", desc: "カップに丸みのある定番型", img: "a standard opaque full-cup bra with two softly molded cups, a narrow center bridge and two adjustable shoulder straps" },
        { id: "wireless", label: "ノンワイヤーブラ", section: "daily", desc: "ワイヤーのないやわらかいタイプ", img: "a soft wireless bra with two triangular fabric cups, a V neckline, broad soft elastic underband and shoulder straps" },
        { id: "frontclose", label: "フロントホックブラ", section: "daily", desc: "胸の中央で留めるタイプ", img: "a bra with a clearly visible clasp at the center front" },
        { id: "seamless", label: "シームレスブラ", section: "daily", desc: "縫い目を抑えた一体型", img: "a smooth seamless bra with bonded edges and broad integrated straps" },
        { id: "sports", label: "スポーツブラ", section: "sport", desc: "運動時に使う幅広ストラップ", img: "a high-neck sports bra with a broad seamless front panel, wide supportive straps and a visible racerback band" },
        { id: "strapless", label: "ストラップレスブラ", section: "design", desc: "肩ひものないカップ付きタイプ", img: "an opaque strapless bra with two structured cups, a wide support band and absolutely no straps" },
        { id: "demi", label: "ハーフカップブラ", section: "design", desc: "浅めのカップで上辺がゆるくカーブ", img: "a demi-cup bra with shallow rounded cups and close-set adjustable straps" },
        { id: "balconette", label: "バルコネットブラ", section: "design", desc: "横に広いネックラインと外側寄りの肩ひも", img: "a balconette bra with a nearly straight neckline, lift seams and widely spaced straps" },
        { id: "plunge", label: "プランジブラ", section: "design", desc: "中心が深いV字", img: "a plunge bra with a deeply dipping V neckline and a very low center bridge" },
        { id: "longline", label: "ロングラインブラ", section: "design", desc: "アンダーバンドがウエスト側まで長い", img: "a longline bra with molded cups and a broad structured band extending well below the bust" },
        { id: "bandeau", label: "バンドゥブラ", section: "design", desc: "肩ひものないチューブ型", img: "a strap-free bandeau bra with a straight tube-shaped fabric panel and no separate cups" },
        { id: "bracami", label: "カップ付きキャミソール", section: "inner", desc: "ブラカップを内蔵したキャミソール", img: "a hip-length camisole with narrow straps and a built-in shelf bra" }
      ]
    },
    {
      id: "underwear", group: "outfit", label: "下着（ショーツ・パンツ）", type: "image", shot: "flatLay", random: false,
      hint: "上に着る服とは別に指定できます。",
      sections: {
        shorts: "ショーツ",
        briefs: "ブリーフ・ボクサー・トランクス",
        inner: "重ね着・防寒インナー"
      },
      options: [
        { id: "none", label: "なし", none: true },
        { id: "shorts", label: "ショーツ（レギュラー）", section: "shorts", desc: "標準的な股上と幅のある脇", img: "regular-rise hipster shorts-style panties with a low-rise soft waistband, broad sides and short horizontal leg openings" },
        { id: "highrise", label: "ハイウエストショーツ", section: "shorts", desc: "ウエスト高めのショーツ", img: "high-waisted shorts-style panties with a conspicuously tall waist panel and moderately shaped leg openings" },
        { id: "bikini", label: "ビキニショーツ", section: "shorts", desc: "浅めのウエストと高めの脚ぐり", img: "a pair of low-rise bikini briefs with narrow side panels and a high-cut leg" },
        { id: "boyshorts", label: "ボーイレッグショーツ", section: "shorts", desc: "脚ぐりが水平に近い短丈", img: "a pair of fitted boyshorts with short nearly horizontal leg openings and a smooth front" },
        { id: "seamless", label: "シームレスショーツ", section: "shorts", desc: "縫い目や段差の目立ちにくいタイプ", img: "a pair of seamless mid-rise briefs with bonded, laser-cut edges and no raised waistband" },
        { id: "thong", label: "Tバック", section: "shorts", desc: "背面が細いT字型", img: "a thong with a narrow rear panel, shown from the back in the garment sample" },
        { id: "briefs", label: "ブリーフ", section: "briefs", desc: "前開きのある定番のブリーフ", img: "classic men's-style briefs with sharply angled leg openings, narrow hips and a subtle overlapping front fly seam" },
        { id: "boxerbriefs", label: "ボクサーパンツ", section: "briefs", desc: "太ももに沿う短丈のボクサー", img: "fitted stretch boxer briefs with a broad elastic waistband, close-cut short legs and a centered seam" },
        { id: "trunks", label: "トランクス", section: "briefs", desc: "締め付けの少ないゆったりした形", img: "loose woven boxer shorts with a gathered waistband and distinctly wide, loose mid-thigh legs" },
        { id: "longboxer", label: "ロングボクサーパンツ", section: "briefs", desc: "太もも中ほどまでのフィット型", img: "a pair of close-fitting long-leg boxer briefs reaching mid-thigh" },
        { id: "lowbriefs", label: "ローライズブリーフ", section: "briefs", desc: "腰骨の下に収まる浅ばき", img: "a pair of low-rise flyless briefs with a low waistband and high sides" },
        { id: "longjohns", label: "ロングタイツ（防寒インナー）", section: "inner", desc: "足首まで覆う防寒用の下ばき", img: "a pair of ribbed thermal long johns reaching the ankles with knitted ankle cuffs" },
        { id: "pettipants", label: "ペチパンツ", section: "inner", desc: "スカートの下に重ねるゆったりした短丈", img: "a pair of lightweight loose pettipants with softly flared legs and an elastic waistband" }
      ]
    },
    {
      id: "shoes", group: "outfit", label: "靴", type: "image", shot: "feet",
      options: [
        { id: "sneakers", label: "スニーカー", img: "low-top canvas sneakers" },
        { id: "loafers", label: "ローファー", img: "classic penny loafers" },
        { id: "boots", label: "ショートブーツ", img: "ankle-high lace-up boots" },
        { id: "longboots", label: "ロングブーツ", img: "knee-high boots" },
        { id: "heels", label: "パンプス・ヒール", img: "classic pointed-toe high-heel pumps" },
        { id: "sandals", label: "サンダル", img: "open-toe strap sandals" },
        { id: "geta", label: "下駄・草履", img: "traditional Japanese wooden geta sandals worn with white tabi socks" },
        { id: "barefoot", label: "裸足", img: "bare feet with no shoes" }
      ]
    },
    {
      id: "legwear", group: "outfit", label: "靴下・レッグウェア", type: "image", shot: "legs",
      options: [
        { id: "none", label: "なし・見えない", none: true },
        { id: "ankle", label: "くるぶし丈ソックス", img: "short ankle socks" },
        { id: "crew", label: "クルー丈ソックス", img: "mid-calf crew socks" },
        { id: "knee", label: "ハイソックス", img: "knee-high socks" },
        { id: "thigh", label: "ニーハイ", img: "thigh-high socks" },
        { id: "tights", label: "タイツ", img: "opaque tights covering the legs" },
        { id: "stockings", label: "ストッキング", img: "sheer, semi-transparent stockings" }
      ]
    },
    {
      id: "mainColor", group: "outfit", label: "服のメインカラー", type: "color",
      options: [
        { id: "white", label: "白", hex: "#F7F7F5" },
        { id: "black", label: "黒", hex: "#1F1F22" },
        { id: "gray", label: "グレー", hex: "#8B8E94" },
        { id: "navy", label: "紺", hex: "#22305A" },
        { id: "beige", label: "ベージュ", hex: "#D9C3A0" },
        { id: "brown", label: "茶", hex: "#7A5235" },
        { id: "red", label: "赤", hex: "#C2272D" },
        { id: "pink", label: "ピンク", hex: "#EE97B9" },
        { id: "orange", label: "オレンジ", hex: "#E67A2E" },
        { id: "yellow", label: "黄", hex: "#EFC93A" },
        { id: "green", label: "緑", hex: "#3F8C55" },
        { id: "khaki", label: "カーキ", hex: "#7D7A4F" },
        { id: "blue", label: "青", hex: "#2D58B0" },
        { id: "lightblue", label: "水色", hex: "#86C9E8" },
        { id: "purple", label: "紫", hex: "#7C55B5" }
      ]
    },
    {
      id: "subColor", group: "outfit", label: "服のサブカラー", type: "color",
      optionsFrom: "mainColor"
    },
    {
      id: "pattern", group: "outfit", label: "柄", type: "image", shot: "swatch",
      options: [
        { id: "plain", label: "無地", none: true },
        { id: "stripe", label: "ストライプ", img: "evenly spaced vertical stripes" },
        { id: "border", label: "ボーダー", img: "evenly spaced horizontal stripes" },
        { id: "check", label: "チェック", img: "a classic tartan plaid pattern" },
        { id: "dot", label: "水玉", img: "an evenly spaced polka dot pattern" },
        { id: "floral", label: "花柄", img: "a simple small floral pattern" },
        { id: "camo", label: "迷彩", img: "a camouflage pattern" },
        { id: "japanese", label: "和柄", img: "a traditional Japanese seigaiha wave pattern" }
      ]
    },

    /* ───────── 小物 ───────── */
    {
      id: "headwear", group: "item", label: "頭の装飾", type: "image", shot: "headItem",
      options: [
        { id: "none", label: "なし", none: true },
        { id: "cap", label: "キャップ", img: "a baseball cap" },
        { id: "beanie", label: "ニット帽", img: "a knit beanie" },
        { id: "beret", label: "ベレー帽", img: "a beret tilted to one side" },
        { id: "straw", label: "麦わら帽子", img: "a wide-brimmed straw hat" },
        { id: "witch", label: "とんがり帽子", img: "a tall pointed fantasy witch hat" },
        { id: "headband", label: "カチューシャ", img: "a plain hair headband" },
        { id: "ribbon", label: "リボン", img: "a large hair ribbon bow tied at the back of the head" },
        { id: "hairpin", label: "ヘアピン", img: "two small hair clips on the side of the bangs" },
        { id: "catears", label: "猫耳", img: "a pair of cat ears on top of the head" },
        { id: "horns", label: "角", img: "a pair of small curved horns on top of the head" },
        { id: "tiara", label: "ティアラ", img: "a delicate tiara" }
      ]
    },
    {
      id: "eyewear", group: "item", label: "メガネ・目元", type: "image", shot: "faceFront",
      options: [
        { id: "none", label: "なし", none: true },
        { id: "round", label: "丸メガネ", img: "thin round-frame glasses" },
        { id: "square", label: "四角メガネ", img: "rectangular-frame glasses" },
        { id: "halfrim", label: "アンダーリム", img: "half-rim glasses with frames only under the lenses" },
        { id: "sunglasses", label: "サングラス", img: "dark sunglasses" },
        { id: "monocle", label: "片眼鏡", img: "a monocle over one eye" },
        { id: "eyepatch", label: "眼帯", img: "a plain eyepatch over one eye" }
      ]
    },
    {
      id: "accessory", group: "item", label: "アクセサリー", type: "image", shot: "itemBust", multi: true,
      hint: "複数選べます",
      options: [
        { id: "none", label: "なし", none: true },
        { id: "necklace", label: "ネックレス", img: "a thin chain necklace with a small pendant" },
        { id: "choker", label: "チョーカー", img: "a black ribbon choker" },
        { id: "earrings", label: "ピアス・イヤリング", img: "small hoop earrings" },
        { id: "necktie", label: "ネクタイ", img: "a necktie worn with a collared shirt" },
        { id: "bowtie", label: "リボンタイ", img: "a ribbon bow tie at the collar" },
        { id: "scarf", label: "マフラー", img: "a knitted scarf wrapped around the neck" },
        { id: "headphones", label: "ヘッドホン", img: "over-ear headphones resting around the neck" },
        { id: "gloves", label: "手袋", img: "a pair of fitted gloves, hands visible in front of the chest" },
        { id: "watch", label: "腕時計", img: "a wristwatch on the left wrist, hand raised to chest height" },
        { id: "bag", label: "ショルダーバッグ", img: "a small shoulder bag with a strap across the body" }
      ]
    },

    /* ───────── ポーズ・画風 ───────── */
    {
      id: "pose", group: "finish", label: "ポーズ", type: "image", shot: "mannequinFull",
      options: [
        { id: "standing", label: "直立", img: "standing straight with arms relaxed at the sides" },
        { id: "contrapposto", label: "片足重心", img: "standing relaxed with weight on one leg and one hand on the hip" },
        { id: "armscrossed", label: "腕組み", img: "standing with arms crossed over the chest" },
        { id: "peace", label: "ピース", img: "standing and making a V peace sign with one hand near the face" },
        { id: "wave", label: "手を振る", img: "standing and waving one raised hand" },
        { id: "walking", label: "歩く", img: "walking forward mid-stride" },
        { id: "running", label: "走る", img: "running dynamically, mid-stride" },
        { id: "sitting", label: "座る", img: "sitting upright on a simple stool" },
        { id: "lookback", label: "振り返り", img: "standing with the back turned, looking back over the shoulder" },
        { id: "jump", label: "ジャンプ", img: "jumping in the air with both arms raised" }
      ]
    },
    {
      id: "framing", group: "finish", label: "構図", type: "text",
      options: [
        { id: "full", label: "全身", desc: "頭からつま先まで" },
        { id: "knee", label: "膝上", desc: "膝から上" },
        { id: "upper", label: "上半身", desc: "腰から上" },
        { id: "bust", label: "バストアップ", desc: "胸から上" },
        { id: "face", label: "顔アップ", desc: "顔中心" }
      ]
    },
    {
      id: "artStyle", group: "finish", label: "画風", type: "text",
      options: [
        { id: "anime", label: "アニメ調", desc: "セル塗り・はっきりした線" },
        { id: "illust", label: "イラスト調", desc: "柔らかい塗りのイラスト" },
        { id: "semireal", label: "セミリアル", desc: "アニメと写実の中間" },
        { id: "real", label: "写実的", desc: "写真に近い" },
        { id: "chibi", label: "デフォルメ（ちびキャラ）", desc: "2〜3頭身" },
        { id: "watercolor", label: "水彩風", desc: "にじみのある淡い塗り" },
        { id: "pixel", label: "ドット絵", desc: "レトロゲーム風" }
      ]
    },
    {
      id: "background", group: "finish", label: "背景", type: "text",
      options: [
        { id: "white", label: "白背景", desc: "キャラクターのみ" },
        { id: "simple", label: "シンプル（単色）", desc: "淡い単色" },
        { id: "school", label: "学校" },
        { id: "city", label: "街中" },
        { id: "nature", label: "自然・森" },
        { id: "fantasy", label: "ファンタジー" },
        { id: "night", label: "夜景" }
      ]
    }
  ]
};
