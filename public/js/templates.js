/*
 * 組み合わせテンプレート集
 *
 * - values のキーは data.js のカテゴリID、値は選択肢ID（複数選択の項目は配列）
 * - 省略した項目は「未選択」になります
 * - 不正なIDは読み込み時に無視されます（node scripts/generate-image-guide.js --check で検出できます）
 */
window.CHARACTER_TEMPLATES = {
  sections: [
    { id: "school", label: "学園" },
    { id: "daily", label: "日常・街" },
    { id: "work", label: "仕事" },
    { id: "formal", label: "フォーマル・式典" },
    { id: "japanese", label: "和風" },
    { id: "historical", label: "歴史・民族衣装" },
    { id: "sport", label: "スポーツ・屋外活動" },
    { id: "water", label: "水辺・マリンスポーツ" },
    { id: "fantasy", label: "ファンタジー" },
    { id: "scifi", label: "近未来・SF" },
    { id: "family", label: "子ども・シニア" }
  ],

  templates: [
    /* ───── 学園 ───── */
    {
      id: "sailor", section: "school", label: "セーラー服の女子高生", desc: "黒髪ロング・ぱっつん前髪の王道スタイル",
      values: {
        gender: "female", age: "teen", height: "average", body: "standard", skin: "light",
        faceShape: "oval", eyeShape: "round", eyeColor: "darkbrown", eyebrows: "natural", expression: "smile", faceMark: ["none"],
        hairstyle: "long", bangs: "blunt", hairTexture: "straight", hairColor: "black",
        tops: "sailor", bottoms: "pleated", outer: "none", shoes: "loafers", legwear: "knee",
        mainColor: "navy", subColor: "white", pattern: "plain",
        headwear: "none", eyewear: "none", accessory: ["none"],
        pose: "standing", framing: "full", artStyle: "anime", background: "school"
      }
    },
    {
      id: "gakuran", section: "school", label: "学ランの男子高生", desc: "短髪・切れ長の目のクールな学生",
      values: {
        gender: "male", age: "teen", height: "tall", body: "slim", skin: "light",
        faceShape: "oval", eyeShape: "almond", eyeColor: "black", eyebrows: "straight", expression: "neutral", faceMark: ["none"],
        hairstyle: "short", bangs: "side", hairTexture: "straight", hairColor: "black",
        tops: "gakuran", bottoms: "slacks", outer: "none", shoes: "loafers", legwear: "none",
        mainColor: "black", subColor: "gray", pattern: "plain",
        headwear: "none", eyewear: "none", accessory: ["none"],
        pose: "contrapposto", framing: "full", artStyle: "anime", background: "school"
      }
    },
    {
      id: "blazer", section: "school", label: "ブレザーの学生", desc: "チェックスカートとネクタイの制服",
      values: {
        gender: "female", age: "teen", height: "average", body: "standard", skin: "light",
        faceShape: "round", eyeShape: "droopy", eyeColor: "brown", eyebrows: "natural", expression: "smile", faceMark: ["blush"],
        hairstyle: "bob", bangs: "side", hairTexture: "straight", hairColor: "brown",
        tops: "shirt", bottoms: "pleated", outer: "blazer", shoes: "loafers", legwear: "crew",
        mainColor: "navy", subColor: "red", pattern: "check",
        headwear: "hairpin", eyewear: "none", accessory: ["necktie"],
        pose: "peace", framing: "full", artStyle: "anime", background: "school"
      }
    },
    {
      id: "sporty", section: "school", label: "元気なスポーツ少女", desc: "ポニーテールに日焼け肌、ジャージ姿",
      values: {
        gender: "female", age: "teen", height: "average", body: "athletic", skin: "tan",
        faceShape: "round", eyeShape: "round", eyeColor: "brown", eyebrows: "thick", expression: "grin", faceMark: ["fang"],
        hairstyle: "ponytail", bangs: "side", hairTexture: "straight", hairColor: "brown",
        tops: "jersey", bottoms: "shorts", outer: "none", shoes: "sneakers", legwear: "ankle",
        mainColor: "blue", subColor: "white", pattern: "plain",
        headwear: "none", eyewear: "none", accessory: ["watch"],
        pose: "running", framing: "full", artStyle: "anime", background: "nature"
      }
    },
    {
      id: "bookish", section: "school", label: "図書委員タイプ", desc: "おさげと丸メガネのおとなしい学生",
      values: {
        gender: "female", age: "teen", height: "short", body: "petite", skin: "fair",
        faceShape: "oval", eyeShape: "droopy", eyeColor: "darkbrown", eyebrows: "worried", expression: "shy", faceMark: ["freckles"],
        hairstyle: "twinbraids", bangs: "blunt", hairTexture: "straight", hairColor: "darkbrown",
        tops: "blouse", bottoms: "longskirt", outer: "cardigan", shoes: "loafers", legwear: "tights",
        mainColor: "beige", subColor: "brown", pattern: "plain",
        headwear: "none", eyewear: "round", accessory: ["bowtie"],
        pose: "standing", framing: "knee", artStyle: "illust", background: "school"
      }
    },
    {
      id: "class-president", section: "school", label: "学級委員", desc: "ブレザーと平行眉のきちんとした制服姿",
      values: {
        gender: "female", age: "teen", eyebrows: "straight", expression: "neutral", hairstyle: "lowtail",
        bangs: "side", hairColor: "black", tops: "shirt", bottoms: "boxpleat-midi", outer: "blazer",
        shoes: "loafers", mainColor: "navy", subColor: "white", accessory: ["necktie"], pose: "standing",
        framing: "full", artStyle: "anime", background: "school"
      }
    },
    {
      id: "art-club", section: "school", label: "美術部員", desc: "スモックとひとつ結びで放課後の制作へ",
      values: {
        gender: "female", age: "teen", expression: "thinking", hairstyle: "lowbun", hairColor: "darkbrown",
        tops: "smock", bottoms: "chinos", shoes: "sneakers", mainColor: "sage", accessory: ["totebag"],
        pose: "standing", framing: "full", artStyle: "anime", background: "school"
      }
    },
    {
      id: "brass-band", section: "school", label: "吹奏楽部員", desc: "紺の制服にボウタイとお団子を合わせる",
      values: {
        gender: "female", age: "teen", expression: "smile", hairstyle: "bun", bangs: "seethrough", tops: "blouse",
        bottoms: "pleated", outer: "blazer", shoes: "loafers", mainColor: "navy", subColor: "burgundy",
        accessory: ["bowtie"], pose: "standing", framing: "full", artStyle: "anime", background: "school"
      }
    },
    {
      id: "school-runner", section: "school", label: "陸上部員", desc: "ラグランTシャツとラインパンツの練習着",
      values: {
        gender: "male", age: "teen", body: "athletic", expression: "determined", hairstyle: "crew",
        tops: "raglan-tee", bottoms: "stripe-track", shoes: "sneakers", mainColor: "blue", subColor: "white",
        pose: "running", framing: "full", artStyle: "anime", background: "school"
      }
    },
    {
      id: "transfer-student", section: "school", label: "転校生", desc: "ショートボブにネックストラップ、緊張した表情",
      values: {
        gender: "androgynous", age: "teen", eyeShape: "droopy", expression: "shy", hairstyle: "stackedbob",
        tops: "shirt", bottoms: "slacks", outer: "blazer", shoes: "loafers", mainColor: "charcoal",
        accessory: ["lanyard"], pose: "standing", framing: "full", artStyle: "anime", background: "school"
      }
    },
    {
      id: "after-school", section: "school", label: "放課後の制服", desc: "セーラー服にカーディガンを重ねた帰り道",
      values: {
        gender: "female", age: "teen", expression: "relief", hairstyle: "lob", bangs: "curtain", tops: "sailor",
        bottoms: "pleated", outer: "cardigan", shoes: "loafers", legwear: "knee", mainColor: "ivory",
        subColor: "navy", pose: "standing", framing: "full", artStyle: "anime", background: "city"
      }
    },
    {
      id: "science-club", section: "school", label: "科学部員", desc: "制服に白衣とゴーグルを合わせる",
      values: {
        gender: "male", age: "teen", expression: "thinking", hairstyle: "mash", tops: "shirt", bottoms: "slacks",
        outer: "labcoat", shoes: "loafers", mainColor: "white", subColor: "gray", eyewear: "goggles",
        pose: "standing", framing: "full", artStyle: "anime", background: "school"
      }
    },
    {
      id: "school-festival", section: "school", label: "文化祭の実行委員", desc: "おそろいのTシャツに腕章とネックストラップ",
      values: {
        gender: "androgynous", age: "teen", expression: "grin", hairstyle: "short", tops: "pocket-tee",
        bottoms: "chinos", shoes: "sneakers", mainColor: "orange", accessory: ["armband", "lanyard"], pose: "wave",
        framing: "full", artStyle: "anime", background: "school"
      }
    },
    {
      id: "winter-uniform", section: "school", label: "冬服の通学生", desc: "ダッフルコートとニットマフラーの通学姿",
      values: {
        gender: "female", age: "earlyteen", hairstyle: "twinbraids", bangs: "rounded", tops: "shirt",
        bottoms: "boxpleat-midi", outer: "duffle", shoes: "loafers", legwear: "tights", mainColor: "camel",
        subColor: "navy", accessory: ["scarf"], pose: "standing", framing: "full", artStyle: "anime",
        background: "school"
      }
    },
    {
      id: "school-photographer", section: "school", label: "写真部員", desc: "丸眼鏡とリュックで街へ出る制服姿",
      values: {
        gender: "male", age: "teen", expression: "cool", hairstyle: "shag", tops: "shirt", bottoms: "slacks",
        outer: "blazer", shoes: "loafers", mainColor: "gray", eyewear: "round", accessory: ["backpack"],
        pose: "standing", framing: "full", artStyle: "anime", background: "city"
      }
    },

    /* ───── 日常・街 ───── */
    {
      id: "campus", section: "daily", label: "ゆるふわ大学生", desc: "ベレー帽とニットの秋らしいコーデ",
      values: {
        gender: "female", age: "twenties", height: "average", body: "slim", skin: "light",
        faceShape: "oval", eyeShape: "droopy", eyeColor: "brown", eyebrows: "natural", expression: "smile", faceMark: ["none"],
        hairstyle: "semilong", bangs: "seethrough", hairTexture: "wavy", hairColor: "lightbrown",
        tops: "sweater", bottoms: "flare", outer: "none", shoes: "boots", legwear: "tights",
        mainColor: "beige", subColor: "brown", pattern: "plain",
        headwear: "beret", eyewear: "none", accessory: ["necklace", "bag"],
        pose: "walking", framing: "full", artStyle: "illust", background: "city"
      }
    },
    {
      id: "street", section: "daily", label: "ストリート系", desc: "ツーブロックにパーカーとキャップ",
      values: {
        gender: "male", age: "twenties", height: "tall", body: "slim", skin: "medium",
        faceShape: "heart", eyeShape: "upturned", eyeColor: "darkbrown", eyebrows: "straight", expression: "cool", faceMark: ["none"],
        hairstyle: "twoblock", bangs: "side", hairTexture: "straight", hairColor: "platinum",
        tops: "hoodie", bottoms: "cargo", outer: "none", shoes: "sneakers", legwear: "none",
        mainColor: "black", subColor: "orange", pattern: "plain",
        headwear: "cap", eyewear: "none", accessory: ["headphones", "earrings"],
        pose: "contrapposto", framing: "full", artStyle: "illust", background: "city"
      }
    },
    {
      id: "band", section: "daily", label: "バンドマン", desc: "ウルフカットとレザージャケット",
      values: {
        gender: "male", age: "twenties", height: "tall", body: "slim", skin: "fair",
        faceShape: "long", eyeShape: "halfclosed", eyeColor: "gray", eyebrows: "thin", expression: "cool", faceMark: ["mole"],
        hairstyle: "wolf", bangs: "covering", hairTexture: "messy", hairColor: "black",
        tops: "tanktop", bottoms: "jeans", outer: "leather", shoes: "boots", legwear: "none",
        mainColor: "black", subColor: "red", pattern: "plain",
        headwear: "none", eyewear: "none", accessory: ["earrings", "necklace", "choker"],
        pose: "armscrossed", framing: "knee", artStyle: "semireal", background: "night"
      }
    },
    {
      id: "gothic", section: "daily", label: "ゴシック系", desc: "黒×赤のツインテール、ジト目",
      values: {
        gender: "female", age: "teen", height: "short", body: "petite", skin: "pale",
        faceShape: "oval", eyeShape: "halfclosed", eyeColor: "red", eyebrows: "thin", expression: "neutral", faceMark: ["none"],
        hairstyle: "twintails", bangs: "blunt", hairTexture: "straight", hairColor: "black",
        tops: "blouse", bottoms: "longskirt", outer: "none", shoes: "longboots", legwear: "tights",
        mainColor: "black", subColor: "red", pattern: "plain",
        headwear: "ribbon", eyewear: "none", accessory: ["choker"],
        pose: "standing", framing: "full", artStyle: "anime", background: "night"
      }
    },
    {
      id: "morning-cafe", section: "daily", label: "朝のカフェ", desc: "Vネックニットとワイドパンツのくつろいだ装い",
      values: {
        gender: "female", age: "twenties", expression: "smile", hairstyle: "lob", bangs: "curtain",
        hairColor: "ashbrown", tops: "vneck", bottoms: "wide", shoes: "loafers", mainColor: "greige",
        subColor: "ivory", accessory: ["totebag"], pose: "standing", framing: "full", artStyle: "illust",
        background: "city"
      }
    },
    {
      id: "rainy-commute", section: "daily", label: "雨の日の通勤", desc: "レインコートとレインブーツで街を歩く",
      values: {
        gender: "androgynous", age: "twenties", hairstyle: "short", tops: "long-tee", bottoms: "ankle-slacks",
        outer: "raincoat", shoes: "rainboots", mainColor: "mustard", subColor: "charcoal", pose: "walking",
        framing: "full", artStyle: "illust", background: "city"
      }
    },
    {
      id: "denim-weekend", section: "daily", label: "デニムの休日", desc: "ボア襟デニムとチノパンの肩の力を抜いたスタイル",
      values: {
        gender: "male", age: "twenties", expression: "smile", hairstyle: "quiff", tops: "henley", bottoms: "chinos",
        outer: "sherpa-denim", shoes: "chelsea", mainColor: "indigo", subColor: "camel", pose: "standing",
        framing: "full", artStyle: "illust", background: "city"
      }
    },
    {
      id: "thrift-regular", section: "daily", label: "古着屋の常連", desc: "ラガーシャツとコーデュロイ、バケットハット",
      values: {
        gender: "androgynous", age: "twenties", hairstyle: "wolf", hairColor: "copper", tops: "rugby",
        bottoms: "corduroy", shoes: "hightop", mainColor: "forest", subColor: "mustard", headwear: "bucket",
        pose: "standing", framing: "full", artStyle: "illust", background: "city"
      }
    },
    {
      id: "bookstore-stroll", section: "daily", label: "本屋めぐり", desc: "ピンタックブラウスにロングのニットガウン",
      values: {
        gender: "female", age: "twenties", hairstyle: "lowbun", tops: "pintuck-blouse", bottoms: "bias-slip",
        outer: "knit-duster", shoes: "oxford", mainColor: "ivory", subColor: "olive", eyewear: "oval",
        accessory: ["totebag"], pose: "standing", framing: "full", artStyle: "illust", background: "library"
      }
    },
    {
      id: "monochrome-street", section: "daily", label: "モノトーンの街歩き", desc: "アシンメトリートップとバレルレッグパンツ",
      values: {
        gender: "androgynous", age: "twenties", expression: "cool", hairstyle: "asymbob", hairColor: "softblack",
        tops: "asym-top", bottoms: "barrel", shoes: "chelsea", mainColor: "charcoal", subColor: "white",
        accessory: ["beltbag"], pose: "standing", framing: "full", artStyle: "illust", background: "city"
      }
    },
    {
      id: "spring-walk", section: "daily", label: "春の散歩", desc: "パフスリーブと白いスカート、花の髪飾り",
      values: {
        gender: "female", age: "twenties", expression: "smile", hairstyle: "halfup", hairTexture: "loosecurl",
        tops: "puff-blouse", bottoms: "circle-mini", shoes: "maryjane", mainColor: "peach", subColor: "white",
        headwear: "hairpin", pose: "standing", framing: "full", artStyle: "illust", background: "nature"
      }
    },
    {
      id: "weekend-market", section: "daily", label: "週末のマルシェ", desc: "開襟シャツとリネンパンツ、布のトートバッグ",
      values: {
        gender: "male", age: "twenties", expression: "smile", hairstyle: "caesar", tops: "camp-shirt",
        bottoms: "linen-drawstring", shoes: "sandals", mainColor: "sage", subColor: "beige", accessory: ["totebag"],
        pose: "standing", framing: "full", artStyle: "illust", background: "city"
      }
    },
    {
      id: "winter-gallery", section: "daily", label: "冬のギャラリー", desc: "コクーンコートとスクエア眼鏡",
      values: {
        gender: "female", age: "twenties", hairstyle: "stackedbob", tops: "mockneck-knit", bottoms: "tapered",
        outer: "cocoon", shoes: "chelsea", mainColor: "greige", subColor: "black", eyewear: "square",
        pose: "standing", framing: "full", artStyle: "illust", background: "studio"
      }
    },
    {
      id: "evening-city", section: "daily", label: "夜の街歩き", desc: "光沢のあるスリップワンピースに革ジャケット",
      values: {
        gender: "female", age: "twenties", expression: "smirk", hairstyle: "shag", hairColor: "burgundy",
        tops: "slip-dress", outer: "cafe-racer", shoes: "boots", mainColor: "plum", subColor: "black",
        accessory: ["cuff"], pose: "standing", framing: "full", artStyle: "illust", background: "night"
      }
    },
    {
      id: "sunny-picnic", section: "daily", label: "晴れた日のピクニック", desc: "ショートオーバーオールと麦わら帽子",
      values: {
        gender: "female", age: "twenties", expression: "grin", hairstyle: "twinbraids", tops: "short-overalls",
        shoes: "sneakers", mainColor: "indigo", subColor: "ivory", headwear: "straw", pose: "standing",
        framing: "full", artStyle: "illust", background: "nature"
      }
    },
    {
      id: "minimal-weekend", section: "daily", label: "休日のミニマルコーデ", desc: "モックネックと足首丈スラックス、ミュール",
      values: {
        gender: "androgynous", age: "twenties", hairstyle: "veryshort", tops: "mockneck-knit",
        bottoms: "ankle-slacks", shoes: "mule", mainColor: "ivory", subColor: "charcoal", eyewear: "rimless",
        pose: "standing", framing: "full", artStyle: "illust", background: "city"
      }
    },
    {
      id: "layered-autumn", section: "daily", label: "秋の重ね着", desc: "ヘリンボーンのコートにコーデュロイ",
      values: {
        gender: "male", age: "thirties", hairstyle: "slicked", tops: "stand-shirt", bottoms: "corduroy",
        outer: "overcoat", shoes: "oxford", mainColor: "chocolate", subColor: "camel", pattern: "herringbone",
        accessory: ["scarf"], pose: "standing", framing: "full", artStyle: "illust", background: "city"
      }
    },
    {
      id: "street-dancer", section: "daily", label: "ストリートダンサー", desc: "ショート丈ジャケットと太めのトラックパンツ",
      values: {
        gender: "androgynous", age: "twenties", body: "wiry", expression: "grin", hairstyle: "cornrows",
        tops: "raglan-tee", bottoms: "stripe-track", outer: "bomber", shoes: "hightop", mainColor: "red",
        subColor: "charcoal", accessory: ["headphones"], pose: "dance", framing: "full", artStyle: "illust",
        background: "city"
      }
    },
    {
      id: "pastel-street", section: "daily", label: "パステルの街着", desc: "色違いの小物とプルオーバーの軽い組み合わせ",
      values: {
        gender: "female", age: "twenties", hairstyle: "bubble", hairColor: "lavender", tops: "sweatshirt",
        bottoms: "denimskirt", shoes: "sneakers", mainColor: "mint", subColor: "lilac", headwear: "beanie",
        accessory: ["beltbag"], pose: "standing", framing: "full", artStyle: "illust", background: "city"
      }
    },

    /* ───── 仕事 ───── */
    {
      id: "businessman", section: "work", label: "ビジネスマン", desc: "オールバックにスーツとネクタイ",
      values: {
        gender: "male", age: "thirties", height: "tall", body: "standard", skin: "light",
        faceShape: "square", eyeShape: "almond", eyeColor: "darkbrown", eyebrows: "thick", expression: "smile", faceMark: ["none"],
        hairstyle: "slicked", bangs: "none", hairTexture: "straight", hairColor: "darkbrown",
        tops: "shirt", bottoms: "slacks", outer: "suit", shoes: "loafers", legwear: "none",
        mainColor: "navy", subColor: "white", pattern: "plain",
        headwear: "none", eyewear: "square", accessory: ["necktie", "watch"],
        pose: "standing", framing: "upper", artStyle: "semireal", background: "city"
      }
    },
    {
      id: "careerwoman", section: "work", label: "キャリアウーマン", desc: "タイトスカートのスーツ、知的な印象",
      values: {
        gender: "female", age: "thirties", height: "tall", body: "slim", skin: "light",
        faceShape: "oval", eyeShape: "almond", eyeColor: "darkbrown", eyebrows: "arched", expression: "cool", faceMark: ["mole"],
        hairstyle: "semilong", bangs: "side", hairTexture: "straight", hairColor: "darkbrown",
        tops: "blouse", bottoms: "tight", outer: "suit", shoes: "heels", legwear: "stockings",
        mainColor: "gray", subColor: "white", pattern: "plain",
        headwear: "none", eyewear: "halfrim", accessory: ["earrings", "watch"],
        pose: "armscrossed", framing: "knee", artStyle: "semireal", background: "city"
      }
    },
    {
      id: "scientist", section: "work", label: "白衣の研究者", desc: "ぼさぼさ髪に丸メガネ",
      values: {
        gender: "androgynous", age: "twenties", height: "average", body: "slim", skin: "fair",
        faceShape: "long", eyeShape: "narrow", eyeColor: "gray", eyebrows: "worried", expression: "neutral", faceMark: ["none"],
        hairstyle: "medium", bangs: "covering", hairTexture: "messy", hairColor: "darkbrown",
        tops: "turtleneck", bottoms: "slacks", outer: "labcoat", shoes: "sneakers", legwear: "none",
        mainColor: "black", subColor: "white", pattern: "plain",
        headwear: "none", eyewear: "round", accessory: ["none"],
        pose: "standing", framing: "knee", artStyle: "illust", background: "simple"
      }
    },
    {
      id: "maid", section: "work", label: "メイド", desc: "クラシカルなメイド服とお団子",
      values: {
        gender: "female", age: "twenties", height: "average", body: "standard", skin: "fair",
        faceShape: "oval", eyeShape: "round", eyeColor: "blue", eyebrows: "natural", expression: "smile", faceMark: ["none"],
        hairstyle: "bun", bangs: "blunt", hairTexture: "straight", hairColor: "blonde",
        tops: "maid", bottoms: "none", outer: "none", shoes: "loafers", legwear: "tights",
        mainColor: "black", subColor: "white", pattern: "plain",
        headwear: "headband", eyewear: "none", accessory: ["bowtie"],
        pose: "standing", framing: "full", artStyle: "anime", background: "white"
      }
    },
    {
      id: "butler", section: "work", label: "老執事", desc: "白髪のオールバックに片眼鏡と手袋",
      values: {
        gender: "male", age: "elder", height: "tall", body: "slim", skin: "light",
        faceShape: "long", eyeShape: "narrow", eyeColor: "gray", eyebrows: "thick", expression: "smile", faceMark: ["beard"],
        hairstyle: "slicked", bangs: "none", hairTexture: "straight", hairColor: "white",
        tops: "shirt", bottoms: "slacks", outer: "suit", shoes: "loafers", legwear: "none",
        mainColor: "black", subColor: "white", pattern: "plain",
        headwear: "none", eyewear: "monocle", accessory: ["bowtie", "gloves"],
        pose: "standing", framing: "full", artStyle: "semireal", background: "simple"
      }
    },
    {
      id: "chef", section: "work", label: "レストランの料理人", desc: "ダブルボタンのコックコートと簡潔な仕事着",
      values: {
        gender: "male", age: "thirties", expression: "determined", hairstyle: "crew", tops: "chef-top",
        bottoms: "slacks", shoes: "oxford", mainColor: "white", subColor: "charcoal", pose: "standing",
        framing: "full", artStyle: "illust", background: "simple"
      }
    },
    {
      id: "medical-worker", section: "work", label: "医療スタッフ", desc: "スクラブと歩きやすい靴の勤務スタイル",
      values: {
        gender: "female", age: "twenties", expression: "relief", hairstyle: "lowbun", tops: "scrub-top",
        bottoms: "ankle-slacks", shoes: "sneakers", mainColor: "teal", accessory: ["lanyard"], pose: "standing",
        framing: "full", artStyle: "illust", background: "simple"
      }
    },
    {
      id: "carpenter-worker", section: "work", label: "木工職人", desc: "工具用ループのあるパンツとワークシャツ",
      values: {
        gender: "male", age: "thirties", body: "sturdy", hairstyle: "caesar", tops: "work-shirt",
        bottoms: "carpenter", shoes: "combat", mainColor: "olive", subColor: "indigo", accessory: ["fingerless"],
        pose: "standing", framing: "full", artStyle: "illust", background: "simple"
      }
    },
    {
      id: "greenhouse-grower", section: "work", label: "温室の園芸スタッフ", desc: "スモックとレインブーツの作業姿",
      values: {
        gender: "female", age: "thirties", hairstyle: "topknot", tops: "smock", bottoms: "cargo", shoes: "rainboots",
        mainColor: "forest", subColor: "terracotta", accessory: ["gloves"], pose: "standing", framing: "full",
        artStyle: "illust", background: "nature"
      }
    },
    {
      id: "hotel-reception", section: "work", label: "ホテルのフロント係", desc: "ウエストコートとネクタイの整った服装",
      values: {
        gender: "androgynous", age: "twenties", expression: "smile", hairstyle: "slicked", tops: "waistcoat",
        bottoms: "slacks", shoes: "oxford", mainColor: "charcoal", subColor: "white",
        accessory: ["necktie", "lanyard"], pose: "standing", framing: "full", artStyle: "illust",
        background: "simple"
      }
    },
    {
      id: "bike-courier", section: "work", label: "自転車の配達員", desc: "アノラックにウエストポーチの軽装",
      values: {
        gender: "male", age: "twenties", body: "wiry", hairstyle: "fade", tops: "pocket-tee",
        bottoms: "cargo-shorts", outer: "anorak", shoes: "sneakers", mainColor: "mustard", subColor: "charcoal",
        accessory: ["beltbag", "backpack"], pose: "standing", framing: "full", artStyle: "illust",
        background: "simple"
      }
    },
    {
      id: "atelier-tailor", section: "work", label: "アトリエの仕立て屋", desc: "シャツとサスペンダー、手に懐中時計",
      values: {
        gender: "female", age: "thirties", hairstyle: "frenchtwist", tops: "stand-shirt", bottoms: "slacks",
        shoes: "oxford", mainColor: "ivory", subColor: "camel", eyewear: "rimless",
        accessory: ["suspenders", "pocketwatch"], pose: "standing", framing: "full", artStyle: "illust",
        background: "studio"
      }
    },
    {
      id: "mechanic", section: "work", label: "整備士", desc: "ジャンプスーツと編み上げブーツ",
      values: {
        gender: "androgynous", age: "twenties", body: "athletic", hairstyle: "undercutbun", tops: "jumpsuit",
        shoes: "combat", mainColor: "indigo", subColor: "charcoal", eyewear: "goggles", accessory: ["gloves"],
        pose: "standing", framing: "full", artStyle: "illust", background: "simple"
      }
    },
    {
      id: "museum-guide", section: "work", label: "美術館の案内係", desc: "立ち襟のシャツにブローチとネームカード",
      values: {
        gender: "female", age: "middle", hairstyle: "frenchtwist", hairColor: "silver", tops: "pintuck-blouse",
        bottoms: "tight", outer: "tweed-crop", shoes: "loafers", mainColor: "navy", subColor: "ivory",
        accessory: ["brooch", "lanyard"], pose: "standing", framing: "full", artStyle: "illust", background: "simple"
      }
    },
    {
      id: "field-surveyor", section: "work", label: "現地調査員", desc: "フィールドジャケットとカーゴパンツ",
      values: {
        gender: "male", age: "thirties", hairstyle: "short", tops: "polo", bottoms: "cargo", outer: "field",
        shoes: "boots", mainColor: "olive", subColor: "camel", eyewear: "aviator", accessory: ["backpack"],
        pose: "standing", framing: "full", artStyle: "illust", background: "nature"
      }
    },
    {
      id: "library-staff", section: "work", label: "図書館司書", desc: "眼鏡とニットベストの落ち着いた装い",
      values: {
        gender: "androgynous", age: "thirties", expression: "thinking", hairstyle: "lob", tops: "knitvest",
        bottoms: "boxpleat-midi", shoes: "loafers", mainColor: "camel", subColor: "ivory", eyewear: "browline",
        pose: "standing", framing: "full", artStyle: "illust", background: "library"
      }
    },
    {
      id: "studio-illustrator", section: "work", label: "スタジオのイラストレーター", desc: "袖口の締まるスモックと大きめの眼鏡",
      values: {
        gender: "female", age: "twenties", hairstyle: "topknot", hairColor: "chestnut", tops: "smock",
        bottoms: "wide", shoes: "ballet", mainColor: "lilac", subColor: "gray", eyewear: "oversized",
        pose: "standing", framing: "full", artStyle: "illust", background: "studio"
      }
    },
    {
      id: "news-reporter", section: "work", label: "街頭レポーター", desc: "チェスターコートに腕時計を合わせた仕事着",
      values: {
        gender: "male", age: "thirties", expression: "determined", hairstyle: "quiff", tops: "shirt",
        bottoms: "slacks", outer: "overcoat", shoes: "oxford", mainColor: "navy", subColor: "white",
        accessory: ["watch"], pose: "standing", framing: "full", artStyle: "illust", background: "city"
      }
    },
    {
      id: "front-of-house", section: "work", label: "カフェの接客スタッフ", desc: "白シャツにベストと小ぶりのボウタイ",
      values: {
        gender: "androgynous", age: "twenties", expression: "smile", hairstyle: "short", tops: "waistcoat",
        bottoms: "ankle-slacks", shoes: "loafers", mainColor: "brown", subColor: "ivory", accessory: ["bowtie"],
        pose: "standing", framing: "full", artStyle: "illust", background: "simple"
      }
    },

    /* ───── フォーマル・式典 ───── */
    {
      id: "black-tie", section: "formal", label: "ブラックタイの装い", desc: "黒いスーツとボウタイ、つやのある革靴",
      values: {
        gender: "male", age: "thirties", hairstyle: "slicked", tops: "shirt", bottoms: "slacks", outer: "suit",
        shoes: "oxford", mainColor: "black", subColor: "white", accessory: ["bowtie"], pose: "standing",
        framing: "full", artStyle: "illust", background: "studio"
      }
    },
    {
      id: "garden-reception", section: "formal", label: "ガーデンレセプション", desc: "花柄の巻きワンピースと細いネックレス",
      values: {
        gender: "female", age: "twenties", expression: "smile", hairstyle: "waterfall", tops: "wrapdress",
        shoes: "heels", mainColor: "peach", subColor: "sage", pattern: "floral", accessory: ["necklace"],
        pose: "standing", framing: "full", artStyle: "illust", background: "nature"
      }
    },
    {
      id: "evening-gown", section: "formal", label: "イブニングドレス", desc: "深い緑のホルタードレスに小さなイヤーカフ",
      values: {
        gender: "female", age: "twenties", hairstyle: "frenchtwist", tops: "halter-gown", shoes: "heels",
        mainColor: "forest", subColor: "ivory", accessory: ["cuff"], pose: "standing", framing: "full",
        artStyle: "illust", background: "studio"
      }
    },
    {
      id: "city-wedding", section: "formal", label: "都会の式典スタイル", desc: "ツイードジャケットと前スリットスカート",
      values: {
        gender: "female", age: "thirties", hairstyle: "lowbun", tops: "bow-blouse", bottoms: "frontslit",
        outer: "tweed-crop", shoes: "heels", mainColor: "ivory", subColor: "navy", accessory: ["brooch"],
        pose: "standing", framing: "full", artStyle: "illust", background: "studio"
      }
    },
    {
      id: "graduation-ceremony", section: "formal", label: "卒業式の装い", desc: "立ち襟シャツに落ち着いた色のスーツ",
      values: {
        gender: "androgynous", age: "youngadult", hairstyle: "short", tops: "stand-shirt", bottoms: "ankle-slacks",
        outer: "suit", shoes: "loafers", mainColor: "charcoal", subColor: "white", accessory: ["watch"],
        pose: "standing", framing: "full", artStyle: "illust", background: "studio"
      }
    },
    {
      id: "concert-audience", section: "formal", label: "演奏会へ", desc: "シフトワンピースと短いボレロ",
      values: {
        gender: "female", age: "middle", hairstyle: "lob", tops: "shift-dress", outer: "bolero", shoes: "heels",
        mainColor: "burgundy", subColor: "black", accessory: ["earrings"], pose: "standing", framing: "full",
        artStyle: "illust", background: "studio"
      }
    },
    {
      id: "gallery-opening", section: "formal", label: "ギャラリーのオープニング", desc: "ワイドなスラックスにブローチを一点",
      values: {
        gender: "androgynous", age: "twenties", hairstyle: "asymbob", tops: "stand-shirt", bottoms: "palazzo",
        outer: "wrapcoat", shoes: "oxford", mainColor: "plum", subColor: "ivory", accessory: ["brooch"],
        pose: "standing", framing: "full", artStyle: "illust", background: "studio"
      }
    },
    {
      id: "morning-ceremony", section: "formal", label: "昼の式典スタイル", desc: "ベストと小さな時計を合わせた明るい礼装",
      values: {
        gender: "male", age: "middle", hairstyle: "quiff", tops: "waistcoat", bottoms: "slacks", outer: "suit",
        shoes: "oxford", mainColor: "gray", subColor: "ivory", accessory: ["necktie", "pocketwatch"],
        pose: "standing", framing: "full", artStyle: "illust", background: "studio"
      }
    },
    {
      id: "lace-reception", section: "formal", label: "レースの羽織を合わせた会食", desc: "透かし編みの羽織とサテンのワンピース",
      values: {
        gender: "female", age: "twenties", hairstyle: "lowbun", tops: "slip-dress", outer: "sheer-layer",
        shoes: "mule", mainColor: "peach", subColor: "greige", accessory: ["bracelet"], pose: "standing",
        framing: "full", artStyle: "illust", background: "studio"
      }
    },

    /* ───── 和風 ───── */
    {
      id: "kimono", section: "japanese", label: "着物の女性", desc: "黒髪のお団子に和柄の着物",
      values: {
        gender: "female", age: "twenties", height: "average", body: "slim", skin: "fair",
        faceShape: "oval", eyeShape: "almond", eyeColor: "black", eyebrows: "natural", expression: "smile", faceMark: ["mole"],
        hairstyle: "bun", bangs: "center", hairTexture: "straight", hairColor: "black",
        tops: "kimono", bottoms: "none", outer: "none", shoes: "geta", legwear: "none",
        mainColor: "red", subColor: "white", pattern: "japanese",
        headwear: "hairpin", eyewear: "none", accessory: ["none"],
        pose: "lookback", framing: "full", artStyle: "illust", background: "nature"
      }
    },
    {
      id: "swordsman", section: "japanese", label: "袴の剣士", desc: "ひとつ結びの長髪に羽織",
      values: {
        gender: "male", age: "twenties", height: "tall", body: "athletic", skin: "light",
        faceShape: "heart", eyeShape: "upturned", eyeColor: "darkbrown", eyebrows: "straight", expression: "cool", faceMark: ["scar"],
        hairstyle: "lowtail", bangs: "side", hairTexture: "straight", hairColor: "black",
        tops: "kimono", bottoms: "hakama", outer: "haori", shoes: "geta", legwear: "none",
        mainColor: "navy", subColor: "white", pattern: "plain",
        headwear: "none", eyewear: "none", accessory: ["none"],
        pose: "contrapposto", framing: "full", artStyle: "semireal", background: "nature"
      }
    },
    {
      id: "spring-kimono", section: "japanese", label: "春の着物姿", desc: "薄桃の着物と編み込みの髪、花の簪",
      values: {
        gender: "female", age: "twenties", expression: "smile", hairstyle: "braidcrown", hairColor: "black",
        tops: "kimono", shoes: "geta", legwear: "tabi", mainColor: "peach", subColor: "ivory", pattern: "floral",
        headwear: "hairpin", pose: "standing", framing: "full", artStyle: "illust", background: "nature"
      }
    },
    {
      id: "summer-haori", section: "japanese", label: "夏祭りの羽織コーデ", desc: "藍の羽織を白いインナーに重ねる",
      values: {
        gender: "male", age: "twenties", expression: "grin", hairstyle: "short", tops: "stand-shirt",
        bottoms: "hakama", outer: "haori", shoes: "geta", mainColor: "indigo", subColor: "white", pose: "standing",
        framing: "full", artStyle: "illust", background: "night"
      }
    },
    {
      id: "autumn-asanoha", section: "japanese", label: "麻の葉柄の和装", desc: "深い緑の着物とまとめ髪の秋色",
      values: {
        gender: "female", age: "thirties", hairstyle: "lowbun", hairColor: "darkbrown", tops: "kimono",
        shoes: "geta", mainColor: "forest", subColor: "camel", pattern: "asanoha", headwear: "hairpin",
        pose: "standing", framing: "full", artStyle: "illust", background: "simple"
      }
    },
    {
      id: "modern-hakama", section: "japanese", label: "モダン袴スタイル", desc: "黒い立ち襟と深紅の袴を組み合わせる",
      values: {
        gender: "androgynous", age: "twenties", expression: "cool", hairstyle: "slicked", tops: "stand-shirt",
        bottoms: "hakama", outer: "haori", shoes: "boots", mainColor: "burgundy", subColor: "black",
        pose: "standing", framing: "full", artStyle: "illust", background: "simple"
      }
    },
    {
      id: "ink-kimono", section: "japanese", label: "墨色の着物", desc: "淡い帯としっとりした黒髪の装い",
      values: {
        gender: "male", age: "middle", hairstyle: "lowtail", hairColor: "charcoal", tops: "kimono", shoes: "geta",
        mainColor: "charcoal", subColor: "ivory", pose: "standing", framing: "full", artStyle: "ink",
        background: "simple"
      }
    },
    {
      id: "tea-room", section: "japanese", label: "茶席へ向かう人", desc: "無地の着物と控えめな髪飾り",
      values: {
        gender: "female", age: "middle", expression: "neutral", hairstyle: "lowbun", hairColor: "chestnut",
        tops: "kimono", shoes: "geta", mainColor: "sage", subColor: "greige", headwear: "hairpin", pose: "bow",
        framing: "full", artStyle: "illust", background: "simple"
      }
    },
    {
      id: "wa-street", section: "japanese", label: "和洋ミックスの街着", desc: "羽織にデニムとハイカットスニーカー",
      values: {
        gender: "androgynous", age: "twenties", hairstyle: "asymbob", hairColor: "platinum", tops: "pocket-tee",
        bottoms: "flaredjeans", outer: "haori", shoes: "hightop", mainColor: "navy", subColor: "ivory",
        pattern: "japanese", pose: "standing", framing: "full", artStyle: "illust", background: "city"
      }
    },

    /* ───── 歴史・民族衣装 ───── */
    {
      id: "heian-lady", section: "historical", label: "平安の女房", desc: "十二単に垂髪を合わせた宮廷の装い",
      values: {
        age: "twenties", costume: "junihitoe", pose: "standing", framing: "full", artStyle: "illust", background:
        "simple", gender: "female", hairstyle: "verylong", hairColor: "black"
      }
    },
    {
      id: "heian-official", section: "historical", label: "平安の文官", desc: "束帯を着た宮廷の文官",
      values: {
        age: "thirties", costume: "sokutai", pose: "standing", framing: "full", artStyle: "illust", background:
        "simple", gender: "male"
      }
    },
    {
      id: "samurai", section: "historical", label: "大鎧の武士", desc: "大袖のある大鎧を着た武士",
      values: {
        age: "twenties", costume: "oyoroi", pose: "standing", framing: "full", artStyle: "illust", background:
        "simple", gender: "male", body: "athletic", expression: "cool"
      }
    },
    {
      id: "tang-court", section: "historical", label: "唐の宮廷の女性", desc: "高い腰位置の長いスカートと肩掛け",
      values: {
        age: "twenties", costume: "tang", pose: "standing", framing: "full", artStyle: "illust", background: "simple",
        gender: "female", hairstyle: "bun"
      }
    },
    {
      id: "burgundian", section: "historical", label: "ブルゴーニュの宮廷人", desc: "長く垂れる袖のウプランド",
      values: {
        age: "twenties", costume: "houppelande", pose: "standing", framing: "full", artStyle: "illust", background:
        "simple", gender: "androgynous", hairstyle: "medium"
      }
    },
    {
      id: "seljuk-court", section: "historical", label: "セルジューク朝の宮廷人", desc: "文様のある絹の長衣",
      values: {
        age: "twenties", costume: "seljuk", pose: "standing", framing: "full", artStyle: "illust", background:
        "simple", gender: "androgynous", expression: "neutral"
      }
    },
    {
      id: "hawaiian-feather", section: "historical", label: "ハワイの首長の装い", desc: "ʻAhu ʻulaをまとった儀礼の装い",
      values: {
        age: "thirties", costume: "ahuula", pose: "standing", framing: "full", artStyle: "illust", background:
        "simple", gender: "androgynous"
      }
    },
    {
      id: "tongan-formal", section: "historical", label: "トンガの正装", desc: "腰に編み敷物のTaʻovalaを巻いた装い",
      values: {
        age: "twenties", costume: "taovala", pose: "standing", framing: "full", artStyle: "illust", background:
        "simple", gender: "androgynous"
      }
    },
    {
      id: "heian-kariginu", section: "historical", label: "狩衣の宮廷人", desc: "袖口を絞った狩衣と烏帽子",
      values: {
        gender: "male", age: "thirties", expression: "neutral", costume: "kariginu", pose: "standing",
        framing: "full", artStyle: "illust", background: "simple"
      }
    },
    {
      id: "heian-noshi", section: "historical", label: "直衣の公家", desc: "淡色の直衣と幅の広い袴",
      values: {
        gender: "male", age: "twenties", expression: "thinking", costume: "noshi", pose: "standing", framing: "full",
        artStyle: "illust", background: "simple"
      }
    },
    {
      id: "heian-suikan", section: "historical", label: "水干の若者", desc: "結び紐が見える水干の装い",
      values: {
        gender: "androgynous", age: "youngadult", hairstyle: "lowtail", hairColor: "black", costume: "suikan",
        pose: "standing", framing: "full", artStyle: "illust", background: "simple"
      }
    },
    {
      id: "song-lady", section: "historical", label: "南宋の褙子姿", desc: "細袖の褙子と巻きスカート",
      values: {
        gender: "female", age: "twenties", expression: "smile", hairstyle: "bun", hairColor: "black",
        costume: "song", pose: "standing", framing: "full", artStyle: "illust", background: "simple"
      }
    },
    {
      id: "yuan-court", section: "historical", label: "元の帯腰の袍", desc: "幅の広い腰帯で絞った袍",
      values: {
        gender: "androgynous", age: "thirties", expression: "neutral", costume: "yuan", pose: "standing",
        framing: "full", artStyle: "illust", background: "simple"
      }
    },
    {
      id: "medieval-cotehardie", section: "historical", label: "コタルディの宮廷人", desc: "前に小さなボタンが並ぶ細身の長衣",
      values: {
        gender: "female", age: "twenties", hairstyle: "braidcrown", hairColor: "auburn", costume: "cotehardie",
        pose: "standing", framing: "full", artStyle: "illust", background: "simple"
      }
    },
    {
      id: "nordic-strapdress", section: "historical", label: "北欧の肩ひも衣装", desc: "ブローチ留めのウールドレス",
      values: {
        gender: "female", age: "thirties", hairstyle: "braid", hairColor: "honey", costume: "viking-dress",
        pose: "standing", framing: "full", artStyle: "illust", background: "simple"
      }
    },
    {
      id: "nordic-tunic", section: "historical", label: "北欧のベルト付きチュニック", desc: "長袖のチュニックと脚の巻き布",
      values: {
        gender: "male", age: "thirties", faceMark: ["beard"], hairstyle: "medium", costume: "viking-tunic",
        pose: "standing", framing: "full", artStyle: "illust", background: "simple"
      }
    },
    {
      id: "byzantine-robes", section: "historical", label: "ビザンツ風の長衣", desc: "縦に織り帯が走る長衣と外套",
      values: {
        gender: "androgynous", age: "middle", expression: "neutral", costume: "byzantine", pose: "standing",
        framing: "full", artStyle: "illust", background: "simple"
      }
    },
    {
      id: "mamluk-court", section: "historical", label: "マムルーク朝風の儀礼服", desc: "花文様のある長い絹の上衣",
      values: {
        gender: "male", age: "thirties", expression: "cool", costume: "mamluk", pose: "standing", framing: "full",
        artStyle: "illust", background: "simple"
      }
    },
    {
      id: "samurai-domaru", section: "historical", label: "胴丸を着た武士", desc: "脇で留める甲冑と細かな草摺",
      values: {
        gender: "male", age: "twenties", body: "athletic", expression: "determined", costume: "domaru",
        pose: "standing", framing: "full", artStyle: "illust", background: "simple"
      }
    },
    {
      id: "maori-cloak", section: "historical", label: "コロワイの装い", desc: "房飾りのあるマオリの外套",
      values: {
        gender: "androgynous", age: "thirties", expression: "neutral", costume: "korowai", pose: "standing",
        framing: "full", artStyle: "illust", background: "simple"
      }
    },

    /* ───── スポーツ・屋外活動 ───── */
    {
      id: "park-jogger", section: "sport", label: "公園のランナー", desc: "ラグランTシャツとスプリットショーツ",
      values: {
        gender: "androgynous", age: "twenties", body: "wiry", hairstyle: "ponytail", tops: "raglan-tee",
        bottoms: "split-running", shoes: "sneakers", mainColor: "teal", headwear: "visor", pose: "running",
        framing: "full", artStyle: "anime", background: "nature"
      }
    },
    {
      id: "hill-hiker", section: "sport", label: "低山ハイカー", desc: "マウンテンパーカーとカーゴパンツで軽快に",
      values: {
        gender: "female", age: "twenties", body: "athletic", hairstyle: "braid", tops: "henley", bottoms: "cargo",
        outer: "parka", shoes: "boots", mainColor: "olive", subColor: "mustard", accessory: ["backpack"],
        pose: "standing", framing: "full", artStyle: "anime", background: "nature"
      }
    },
    {
      id: "outdoor-climber", section: "sport", label: "クライミングジムの練習着", desc: "タンクトップとカプリパンツの身軽な装い",
      values: {
        gender: "male", age: "twenties", body: "wiry", expression: "determined", hairstyle: "crew", tops: "tanktop",
        bottoms: "capri", shoes: "sneakers", mainColor: "coral", subColor: "charcoal", pose: "stretch",
        framing: "full", artStyle: "anime", background: "simple"
      }
    },
    {
      id: "warm-up", section: "sport", label: "ウォームアップ中の選手", desc: "ジャージとサイドラインパンツ",
      values: {
        gender: "female", age: "twenties", body: "athletic", hairstyle: "ponytail", tops: "jersey",
        bottoms: "stripe-track", shoes: "sneakers", mainColor: "navy", subColor: "white", pose: "stretch",
        framing: "full", artStyle: "anime", background: "simple"
      }
    },
    {
      id: "studio-yoga", section: "sport", label: "ヨガスタジオの練習着", desc: "柔らかなトップと足首丈レギンス",
      values: {
        gender: "androgynous", age: "twenties", body: "slim", hairstyle: "lowbun", tops: "tanktop",
        bottoms: "leggings", shoes: "barefoot", mainColor: "sage", subColor: "charcoal", pose: "crosslegged",
        framing: "full", artStyle: "anime", background: "studio"
      }
    },
    {
      id: "city-cyclist", section: "sport", label: "街のサイクリスト", desc: "薄手の風よけとシールドサングラス",
      values: {
        gender: "male", age: "twenties", body: "wiry", hairstyle: "short", tops: "pocket-tee", bottoms: "bermuda",
        outer: "windbreaker", shoes: "sneakers", mainColor: "yellow", subColor: "charcoal", eyewear: "visorglasses",
        accessory: ["fingerless"], pose: "standing", framing: "full", artStyle: "anime", background: "city"
      }
    },
    {
      id: "winter-hiker", section: "sport", label: "冬のハイカー", desc: "厚手のダウンとイヤーマフ",
      values: {
        gender: "female", age: "twenties", hairstyle: "lowtail", tops: "turtleneck", bottoms: "cargo",
        outer: "puffer-gilet", shoes: "longboots", mainColor: "orange", subColor: "navy", headwear: "earmuffs",
        accessory: ["gloves", "backpack"], pose: "standing", framing: "full", artStyle: "anime",
        background: "snowfield"
      }
    },
    {
      id: "ballpark-casual", section: "sport", label: "球場での観戦", desc: "キャップとスタジアムジャンパー",
      values: {
        gender: "male", age: "twenties", hairstyle: "mash", tops: "raglan-tee", bottoms: "jeans", outer: "varsity",
        shoes: "hightop", mainColor: "navy", subColor: "red", headwear: "cap", pose: "wave", framing: "full",
        artStyle: "anime", background: "simple"
      }
    },
    {
      id: "dance-rehearsal", section: "sport", label: "ダンスのリハーサル", desc: "レッグウォーマーとボートネック",
      values: {
        gender: "female", age: "twenties", body: "slim", hairstyle: "bun", tops: "boatneck", bottoms: "leggings",
        shoes: "ballet", legwear: "legwarmers", mainColor: "lilac", subColor: "gray", pose: "dance", framing: "full",
        artStyle: "anime", background: "studio"
      }
    },
    {
      id: "court-practice", section: "sport", label: "コートで練習", desc: "ポロシャツとスコート、サンバイザー",
      values: {
        gender: "female", age: "twenties", body: "athletic", hairstyle: "ponytail", tops: "polo", bottoms: "skort",
        shoes: "sneakers", legwear: "stripedsocks", mainColor: "white", subColor: "forest", headwear: "visor",
        pose: "standing", framing: "full", artStyle: "anime", background: "simple"
      }
    },

    /* ───── 水辺・マリンスポーツ ───── */
    {
      id: "beach-day", section: "water", label: "海辺の休日", desc: "タンキニで過ごす海辺の一日",
      values: {
        age: "twenties", swimwear: "tankini", shoes: "sandals", mainColor: "blue",
        pose: "standing", framing: "full", artStyle: "illust", background: "nature"
      }
    },
    {
      id: "pool-racer", section: "water", label: "競泳選手", desc: "ニースキンを着たスイマー",
      values: {
        age: "twenties", body: "athletic", swimwear: "kneeskin", shoes: "barefoot",
        pose: "standing", framing: "full", artStyle: "anime", background: "simple"
      }
    },
    {
      id: "surfer", section: "water", label: "海のサーファー", desc: "ラッシュガードとショーツのセット",
      values: {
        age: "twenties", body: "athletic", swimwear: "rashguard", shoes: "barefoot",
        pose: "contrapposto", framing: "full", artStyle: "illust", background: "nature"
      }
    },
    {
      id: "water-polo", section: "water", label: "水球選手", desc: "背面ファスナーのハイネック水着",
      values: {
        gender: "female", age: "twenties", body: "athletic", hairstyle: "bun", swimwear: "waterpolo",
        shoes: "barefoot", mainColor: "navy", pose: "standing", framing: "rear", artStyle: "anime",
        background: "simple"
      }
    },
    {
      id: "masters-swim", section: "water", label: "マスターズスイマー", desc: "ジャマーに競泳ゴーグルの組み合わせ",
      values: {
        gender: "male", age: "middle", body: "athletic", hairstyle: "short", swimwear: "jammer", shoes: "barefoot",
        mainColor: "indigo", eyewear: "goggles", pose: "standing", framing: "full", artStyle: "anime",
        background: "simple"
      }
    },
    {
      id: "ocean-diver", section: "water", label: "海のダイバー", desc: "フード一体型ウェットスーツとゴーグル",
      values: {
        gender: "androgynous", age: "twenties", body: "wiry", swimwear: "hooded-wetsuit", mainColor: "charcoal",
        subColor: "teal", eyewear: "goggles", pose: "standing", framing: "full", artStyle: "anime",
        background: "coast"
      }
    },
    {
      id: "paddleboard", section: "water", label: "パドルボードを楽しむ人", desc: "短いラッシュガードに深めのスイムショーツ",
      values: {
        gender: "female", age: "twenties", hairstyle: "braid", swimwear: "crop-rash", shoes: "barefoot",
        mainColor: "turquoise", subColor: "navy", eyewear: "visorglasses", pose: "standing", framing: "full",
        artStyle: "anime", background: "coast"
      }
    },
    {
      id: "tidal-pool", section: "water", label: "潮だまりの散策", desc: "水陸両用のショーツとサンダル",
      values: {
        gender: "male", age: "twenties", hairstyle: "short", swimwear: "hybrid-short", shoes: "sandals",
        mainColor: "camel", subColor: "ivory", headwear: "bucket", pose: "standing", framing: "knee",
        artStyle: "anime", background: "coast"
      }
    },
    {
      id: "pool-aquafit", section: "water", label: "アクアフィットネス", desc: "前ファスナーの半袖水着",
      values: {
        gender: "female", age: "middle", hairstyle: "lowbun", swimwear: "aquafit", shoes: "barefoot",
        mainColor: "purple", subColor: "white", pose: "standing", framing: "full", artStyle: "anime",
        background: "simple"
      }
    },
    {
      id: "covered-swim", section: "water", label: "フルカバーのビーチスタイル", desc: "フードと長袖チュニックの3点セット",
      values: {
        gender: "female", age: "twenties", swimwear: "fullcoverage", shoes: "sandals", mainColor: "teal",
        subColor: "navy", pose: "standing", framing: "full", artStyle: "anime", background: "coast"
      }
    },
    {
      id: "retro-resort", section: "water", label: "レトロなリゾート水着", desc: "配色の縁取りのワンピースに麦わら帽子",
      values: {
        gender: "female", age: "twenties", hairstyle: "lob", swimwear: "retro-onepiece", shoes: "sandals",
        mainColor: "coral", subColor: "ivory", headwear: "straw", eyewear: "cateye", pose: "standing",
        framing: "full", artStyle: "anime", background: "coast"
      }
    },
    {
      id: "lap-swim", section: "water", label: "プールの練習着", desc: "ダブルストラップと競泳ゴーグル",
      values: {
        gender: "female", age: "twenties", body: "wiry", hairstyle: "braid", swimwear: "double-strap",
        shoes: "barefoot", mainColor: "navy", eyewear: "goggles", pose: "standing", framing: "full",
        artStyle: "anime", background: "simple"
      }
    },
    {
      id: "boardshort-session", section: "water", label: "サーフィンのボードショーツ", desc: "カーブした裾にスポーツサンバイザー",
      values: {
        gender: "male", age: "twenties", hairstyle: "short", swimwear: "scallop-board", shoes: "barefoot",
        mainColor: "blue", subColor: "white", headwear: "visor", pose: "standing", framing: "full",
        artStyle: "anime", background: "coast"
      }
    },

    /* ───── ファンタジー ───── */
    {
      id: "witch", section: "fantasy", label: "見習い魔法使い", desc: "とんがり帽子とローブ、紫の髪",
      values: {
        gender: "female", age: "teen", height: "short", body: "petite", skin: "fair",
        faceShape: "round", eyeShape: "round", eyeColor: "purple", eyebrows: "natural", expression: "grin", faceMark: ["none"],
        hairstyle: "verylong", bangs: "side", hairTexture: "wavy", hairColor: "purple",
        tops: "robe", bottoms: "none", outer: "cape", shoes: "longboots", legwear: "none",
        mainColor: "purple", subColor: "yellow", pattern: "plain",
        headwear: "witch", eyewear: "none", accessory: ["necklace"],
        pose: "wave", framing: "full", artStyle: "anime", background: "fantasy"
      }
    },
    {
      id: "knight", section: "fantasy", label: "金髪の騎士", desc: "鎧とマントの正統派ヒーロー",
      values: {
        gender: "male", age: "twenties", height: "verytall", body: "athletic", skin: "light",
        faceShape: "square", eyeShape: "almond", eyeColor: "blue", eyebrows: "thick", expression: "cool", faceMark: ["none"],
        hairstyle: "short", bangs: "side", hairTexture: "straight", hairColor: "blonde",
        tops: "armor", bottoms: "slacks", outer: "cape", shoes: "longboots", legwear: "none",
        mainColor: "gray", subColor: "blue", pattern: "plain",
        headwear: "none", eyewear: "none", accessory: ["gloves"],
        pose: "contrapposto", framing: "full", artStyle: "semireal", background: "fantasy"
      }
    },
    {
      id: "beastgirl", section: "fantasy", label: "猫耳っ子", desc: "アホ毛と八重歯の元気なデフォルメキャラ",
      values: {
        gender: "female", age: "teen", height: "short", body: "petite", skin: "light",
        faceShape: "round", eyeShape: "upturned", eyeColor: "gold", eyebrows: "natural", expression: "grin", faceMark: ["fang", "blush"],
        hairstyle: "short", bangs: "blunt", hairTexture: "ahoge", hairColor: "white",
        tops: "hoodie", bottoms: "shorts", outer: "none", shoes: "sneakers", legwear: "thigh",
        mainColor: "pink", subColor: "white", pattern: "plain",
        headwear: "catears", eyewear: "none", accessory: ["choker"],
        pose: "jump", framing: "full", artStyle: "chibi", background: "simple"
      }
    },
    {
      id: "demon", section: "fantasy", label: "角のある魔族", desc: "銀髪・赤い目・眼帯のダークキャラ",
      values: {
        gender: "androgynous", age: "twenties", height: "tall", body: "slim", skin: "pale",
        faceShape: "heart", eyeShape: "upturned", eyeColor: "red", eyebrows: "arched", expression: "cool", faceMark: ["none"],
        hairstyle: "long", bangs: "covering", hairTexture: "straight", hairColor: "silver",
        tops: "longdress", bottoms: "none", outer: "cape", shoes: "longboots", legwear: "none",
        mainColor: "black", subColor: "purple", pattern: "plain",
        headwear: "horns", eyewear: "eyepatch", accessory: ["choker", "gloves"],
        pose: "armscrossed", framing: "full", artStyle: "anime", background: "fantasy"
      }
    },

    {
      id: "wood-elf", section: "fantasy", label: "森のエルフ", desc: "長い耳と緑の外套を持つ森の住人",
      values: {
        species: "elf", age: "twenties", pose: "standing", framing: "full", artStyle: "anime", background: "nature",
        gender: "female", hairstyle: "long", hairColor: "silver", eyeColor: "green", tops: "robe", outer: "cape",
        mainColor: "green"
      }
    },
    {
      id: "dwarf-artisan", section: "fantasy", label: "ドワーフの職人", desc: "たくましい体格と編んだひげの職人",
      values: {
        species: "dwarf", age: "thirties", pose: "standing", framing: "full", artStyle: "anime", background:
        "fantasy", gender: "male", height: "short", body: "sturdy", tops: "shirt", bottoms: "cargo", shoes: "boots",
        mainColor: "brown"
      }
    },
    {
      id: "garden-fairy", section: "fantasy", label: "花園の妖精", desc: "透ける羽と花柄のワンピース",
      values: {
        species: "fairy", age: "twenties", pose: "jump", framing: "full", artStyle: "anime", background: "nature",
        gender: "female", height: "short", tops: "onepiece", pattern: "floral", mainColor: "pink"
      }
    },
    {
      id: "orc-guard", section: "fantasy", label: "オークの門番", desc: "緑の肌と小さな牙、鎧姿の門番",
      values: {
        species: "orc", age: "twenties", pose: "standing", framing: "full", artStyle: "anime", background: "fantasy",
        gender: "androgynous", body: "sturdy", tops: "armor", bottoms: "cargo", shoes: "boots", expression: "cool"
      }
    },
    {
      id: "dragon-traveler", section: "fantasy", label: "旅する竜人", desc: "角と尾を持つ、マント姿の旅人",
      values: {
        species: "dragonkin", age: "twenties", pose: "standing", framing: "full", artStyle: "anime", background:
        "fantasy", gender: "androgynous", tops: "shirt", bottoms: "wide", outer: "cape", mainColor: "purple"
      }
    },
    {
      id: "snow-elf", section: "fantasy", label: "雪原のエルフ", desc: "銀髪に白いロングコートを重ねたエルフ",
      values: {
        gender: "androgynous", species: "elf", age: "twenties", skin: "pale", hairstyle: "verylong",
        hairColor: "silver", tops: "mockneck-knit", bottoms: "slacks", outer: "wrapcoat", shoes: "longboots",
        mainColor: "ivory", subColor: "lightblue", pose: "standing", framing: "full", artStyle: "anime",
        background: "snowfield"
      }
    },
    {
      id: "night-fairy", section: "fantasy", label: "夜の妖精", desc: "淡い紫の羽と濃紺のワンピース",
      values: {
        gender: "female", species: "fairy", age: "twenties", hairstyle: "halfup", hairColor: "lavender",
        tops: "tiered-dress", mainColor: "navy", subColor: "lilac", pattern: "stars", pose: "arms-open",
        framing: "full", artStyle: "anime", background: "night"
      }
    },
    {
      id: "vampire-aristocrat", section: "fantasy", label: "吸血鬼の貴族", desc: "暗いローブとマントに片眼鏡",
      values: {
        gender: "androgynous", species: "vampire", age: "twenties", skin: "pale", eyeColor: "crimson",
        hairstyle: "slicked", hairColor: "black", tops: "robe", outer: "cape", mainColor: "black",
        subColor: "burgundy", eyewear: "monocle", pose: "standing", framing: "full", artStyle: "anime",
        background: "ruins"
      }
    },
    {
      id: "wolf-traveler", section: "fantasy", label: "人狼の旅人", desc: "狼の顔とゆったりしたフィールドジャケット",
      values: {
        gender: "male", species: "werewolf", age: "twenties", hairstyle: "short", tops: "henley", bottoms: "cargo",
        outer: "field", shoes: "boots", mainColor: "olive", accessory: ["backpack"], pose: "standing",
        framing: "full", artStyle: "anime", background: "nature"
      }
    },
    {
      id: "reef-merfolk", section: "fantasy", label: "珊瑚礁の人魚", desc: "青緑の尾と淡い色のノースリーブ",
      values: {
        gender: "female", species: "merfolk", age: "twenties", eyeColor: "turquoise", hairstyle: "verylong",
        hairColor: "teal", tops: "tanktop", mainColor: "turquoise", subColor: "ivory", accessory: ["necklace"],
        pose: "standing", framing: "full", artStyle: "anime", background: "coast"
      }
    },
    {
      id: "centaur-scout", section: "fantasy", label: "ケンタウロスの見張り", desc: "肩からさげたショールと軽いベスト",
      values: {
        gender: "androgynous", species: "centaur", age: "twenties", hairstyle: "braid", tops: "waistcoat",
        outer: "knit-shawl", mainColor: "camel", subColor: "forest", accessory: ["brooch"], pose: "standing",
        framing: "full", artStyle: "anime", background: "nature"
      }
    },
    {
      id: "forest-satyr", section: "fantasy", label: "森のサテュロス", desc: "小さな角とフード付きポンチョ",
      values: {
        gender: "male", species: "satyr", age: "twenties", hairstyle: "shag", hairTexture: "curly", tops: "tunic",
        outer: "poncho", mainColor: "olive", subColor: "brown", accessory: ["necklace"], pose: "standing",
        framing: "full", artStyle: "anime", background: "nature"
      }
    },
    {
      id: "stone-guardian", section: "fantasy", label: "遺跡を守るゴーレム", desc: "石の体に素朴なチュニック",
      values: {
        gender: "androgynous", species: "golem", age: "twenties", body: "sturdy", tops: "tunic", outer: "cape",
        mainColor: "greige", subColor: "forest", pose: "standing", framing: "full", artStyle: "anime",
        background: "ruins"
      }
    },
    {
      id: "wind-harpy", section: "fantasy", label: "風のハーピー", desc: "翼腕が見えるシンプルなワンピース",
      values: {
        gender: "female", species: "harpy", age: "twenties", hairstyle: "braidcrown", tops: "shift-dress",
        mainColor: "ivory", subColor: "sage", pose: "arms-open", framing: "full", artStyle: "anime",
        background: "ruins"
      }
    },
    {
      id: "mountain-oni", section: "fantasy", label: "山の鬼", desc: "赤みのある肌と羽織、幅広い袴",
      values: {
        gender: "male", species: "oni", age: "twenties", body: "broad", hairstyle: "topknot", tops: "stand-shirt",
        bottoms: "hakama", outer: "haori", mainColor: "navy", subColor: "white", pose: "standing", framing: "full",
        artStyle: "anime", background: "nature"
      }
    },
    {
      id: "slime-alchemist", section: "fantasy", label: "スライムの錬金術師", desc: "半透明の体に白衣と丸眼鏡",
      values: {
        gender: "androgynous", species: "slime", age: "twenties", tops: "tunic", outer: "labcoat",
        mainColor: "white", subColor: "mint", eyewear: "round", pose: "standing", framing: "full", artStyle: "anime",
        background: "fantasy"
      }
    },
    {
      id: "dwarf-scholar", section: "fantasy", label: "ドワーフの学者", desc: "編んだひげにボウタイと小さな眼鏡",
      values: {
        gender: "male", species: "dwarf", age: "elder", hairstyle: "medium", hairColor: "gray", tops: "waistcoat",
        bottoms: "chinos", shoes: "boots", mainColor: "brown", subColor: "mustard", eyewear: "oval",
        accessory: ["bowtie"], pose: "standing", framing: "full", artStyle: "anime", background: "library"
      }
    },
    {
      id: "desert-dragon", section: "fantasy", label: "砂色の竜人", desc: "広い襟のコートと砂色の旅装",
      values: {
        gender: "female", species: "dragonkin", age: "twenties", hairstyle: "lowtail", tops: "tunic",
        bottoms: "wide", outer: "wrapcoat", shoes: "boots", mainColor: "camel", subColor: "terracotta",
        pose: "standing", framing: "full", artStyle: "anime", background: "ruins"
      }
    },
    {
      id: "orc-gardener", section: "fantasy", label: "庭仕事のオーク", desc: "緑の肌とショートオーバーオール",
      values: {
        gender: "androgynous", species: "orc", age: "twenties", hairstyle: "fade", tops: "short-overalls",
        shoes: "rainboots", mainColor: "indigo", subColor: "camel", headwear: "straw", accessory: ["gloves"],
        pose: "standing", framing: "full", artStyle: "anime", background: "nature"
      }
    },

    /* ───── 近未来・SF ───── */
    {
      id: "station-android", section: "scifi", label: "ステーションの整備アンドロイド", desc: "白いパネルの体に紺のジャンプスーツ",
      values: {
        gender: "androgynous", species: "android", age: "twenties", eyeColor: "icegray", tops: "jumpsuit",
        shoes: "combat", mainColor: "indigo", subColor: "white", eyewear: "goggles", pose: "standing",
        framing: "full", artStyle: "anime", background: "scifi"
      }
    },
    {
      id: "orbital-pilot", section: "scifi", label: "軌道船のパイロット", desc: "立ち襟にボンバージャケットの操縦士風",
      values: {
        gender: "female", age: "twenties", body: "athletic", hairstyle: "undercutbun", tops: "stand-shirt",
        bottoms: "cargo", outer: "bomber", shoes: "boots", mainColor: "charcoal", subColor: "orange",
        accessory: ["gloves"], pose: "standing", framing: "full", artStyle: "anime", background: "scifi"
      }
    },
    {
      id: "station-medic", section: "scifi", label: "宇宙ステーションの医療係", desc: "淡い青のスクラブとネックストラップ",
      values: {
        gender: "female", species: "human", age: "thirties", hairstyle: "lowbun", tops: "scrub-top",
        bottoms: "ankle-slacks", outer: "labcoat", shoes: "sneakers", mainColor: "lightblue", subColor: "white",
        accessory: ["lanyard"], pose: "standing", framing: "full", artStyle: "anime", background: "scifi"
      }
    },
    {
      id: "neon-courier", section: "scifi", label: "近未来の街の配達人", desc: "フードとシールド眼鏡に配色のライン",
      values: {
        gender: "androgynous", age: "twenties", hairstyle: "fade", hairColor: "teal", tops: "long-tee",
        bottoms: "stripe-track", outer: "anorak", shoes: "hightop", mainColor: "charcoal", subColor: "turquoise",
        eyewear: "visorglasses", accessory: ["backpack", "beltbag"], pose: "standing", framing: "full",
        artStyle: "anime", background: "night"
      }
    },
    {
      id: "lab-android", section: "scifi", label: "実験室の案内アンドロイド", desc: "白衣とメタルフレームの眼鏡",
      values: {
        gender: "androgynous", species: "android", age: "twenties", eyeColor: "turquoise", tops: "stand-shirt",
        bottoms: "slacks", outer: "labcoat", shoes: "loafers", mainColor: "white", subColor: "teal",
        eyewear: "rimless", pose: "standing", framing: "full", artStyle: "anime", background: "scifi"
      }
    },
    {
      id: "cargo-operator", section: "scifi", label: "補給区画の作業員", desc: "耐久性のある作業服と格納ポケット",
      values: {
        gender: "male", age: "thirties", body: "sturdy", tops: "work-shirt", bottoms: "carpenter",
        outer: "utilityvest", shoes: "combat", mainColor: "olive", subColor: "gray", accessory: ["fingerless"],
        pose: "standing", framing: "full", artStyle: "anime", background: "scifi"
      }
    },
    {
      id: "future-fashion", section: "scifi", label: "近未来の街角ファッション", desc: "片側の長い裾と大ぶりのシールド眼鏡",
      values: {
        gender: "androgynous", age: "twenties", hairstyle: "asymbob", hairColor: "silver", tops: "asym-top",
        bottoms: "barrel", shoes: "chelsea", mainColor: "ivory", subColor: "purple", eyewear: "visorglasses",
        pose: "standing", framing: "full", artStyle: "lowpoly", background: "scifi"
      }
    },
    {
      id: "research-explorer", section: "scifi", label: "遠隔観測の調査員", desc: "防寒ベストとゴーグルのレイヤー",
      values: {
        gender: "female", age: "twenties", body: "wiry", hairstyle: "cornrows", tops: "halfzip-knit",
        bottoms: "cargo", outer: "puffer-gilet", shoes: "combat", mainColor: "mustard", subColor: "charcoal",
        eyewear: "goggles", accessory: ["backpack"], pose: "point", framing: "full", artStyle: "anime",
        background: "scifi"
      }
    },

    /* ───── 子ども・シニア ───── */
    {
      id: "kid", section: "family", label: "わんぱくな小学生", desc: "キャップに半ズボンの夏休みスタイル",
      values: {
        gender: "male", age: "child", height: "short", body: "petite", skin: "tan",
        faceShape: "round", eyeShape: "round", eyeColor: "black", eyebrows: "thick", expression: "grin", faceMark: ["blush"],
        hairstyle: "short", bangs: "blunt", hairTexture: "messy", hairColor: "black",
        tops: "tshirt", bottoms: "shorts", outer: "none", shoes: "sneakers", legwear: "crew",
        mainColor: "yellow", subColor: "blue", pattern: "plain",
        headwear: "cap", eyewear: "none", accessory: ["none"],
        pose: "running", framing: "full", artStyle: "anime", background: "nature"
      }
    },
    {
      id: "grandma", section: "family", label: "やさしいおばあちゃん", desc: "白髪のお団子に丸メガネとカーディガン",
      values: {
        gender: "female", age: "elder", height: "short", body: "chubby", skin: "light",
        faceShape: "round", eyeShape: "narrow", eyeColor: "brown", eyebrows: "thin", expression: "smile", faceMark: ["none"],
        hairstyle: "bun", bangs: "none", hairTexture: "wavy", hairColor: "white",
        tops: "blouse", bottoms: "longskirt", outer: "cardigan", shoes: "loafers", legwear: "none",
        mainColor: "beige", subColor: "green", pattern: "floral",
        headwear: "none", eyewear: "round", accessory: ["none"],
        pose: "sitting", framing: "full", artStyle: "illust", background: "white"
      }
    },
    {
      id: "dad", section: "family", label: "休日のお父さん", desc: "ひげとシャツのラフな40代",
      values: {
        gender: "male", age: "thirties", height: "average", body: "sturdy", skin: "medium",
        faceShape: "square", eyeShape: "droopy", eyeColor: "darkbrown", eyebrows: "thick", expression: "smile", faceMark: ["beard"],
        hairstyle: "short", bangs: "side", hairTexture: "straight", hairColor: "gray",
        tops: "shirt", bottoms: "jeans", outer: "none", shoes: "sneakers", legwear: "none",
        mainColor: "khaki", subColor: "white", pattern: "check",
        headwear: "none", eyewear: "none", accessory: ["watch"],
        pose: "wave", framing: "full", artStyle: "illust", background: "nature"
      }
    },
    {
      id: "nursery-outing", section: "family", label: "園児のお出かけ", desc: "短いオーバーオールと柔らかい帽子",
      values: {
        age: "toddler", expression: "grin", hairstyle: "bowl", tops: "short-overalls", shoes: "sneakers",
        mainColor: "peach", subColor: "ivory", headwear: "bucket", pose: "standing", framing: "full",
        artStyle: "chibi", background: "nature"
      }
    },
    {
      id: "junior-winter", section: "family", label: "小学生の雪遊び", desc: "ダウンとイヤーマフで暖かく",
      values: {
        age: "earlyschool", expression: "grin", hairstyle: "twinbraids", tops: "sweater", bottoms: "wide",
        outer: "down", shoes: "rainboots", mainColor: "lightblue", subColor: "white", headwear: "earmuffs",
        pose: "standing", framing: "full", artStyle: "illust", background: "snowfield"
      }
    },
    {
      id: "siblings-weekend", section: "family", label: "高学年の休日", desc: "ラグランのトップスとデニムのショートパンツ",
      values: {
        age: "preteen", expression: "smile", hairstyle: "caesar", tops: "raglan-tee", bottoms: "cuffed-denim",
        shoes: "hightop", mainColor: "indigo", subColor: "white", headwear: "cap", pose: "standing", framing: "full",
        artStyle: "illust", background: "nature"
      }
    },
    {
      id: "parent-school-run", section: "family", label: "子どもを送る保護者", desc: "前開きパーカーとチノパンの普段着",
      values: {
        gender: "androgynous", age: "thirties", hairstyle: "short", tops: "zip-hoodie", bottoms: "chinos",
        shoes: "sneakers", mainColor: "greige", subColor: "navy", accessory: ["totebag"], pose: "standing",
        framing: "full", artStyle: "illust", background: "city"
      }
    },
    {
      id: "mother-holiday", section: "family", label: "休日のお母さん", desc: "シャツワンピースに薄手のショール",
      values: {
        gender: "female", age: "thirties", expression: "smile", hairstyle: "lowtail", tops: "shirtdress",
        outer: "knit-shawl", shoes: "ballet", mainColor: "teal", subColor: "ivory", accessory: ["watch"],
        pose: "standing", framing: "full", artStyle: "illust", background: "nature"
      }
    },
    {
      id: "grandpa-park", section: "family", label: "散歩するおじいさん", desc: "キャスケットとベスト、暖かいマフラー",
      values: {
        gender: "male", age: "elder", faceMark: ["mustache"], hairstyle: "short", hairColor: "gray",
        tops: "knitvest", bottoms: "slacks", outer: "cardigan", shoes: "loafers", mainColor: "camel",
        subColor: "forest", headwear: "newsboy", accessory: ["scarf"], pose: "walking", framing: "full",
        artStyle: "illust", background: "nature"
      }
    },
    {
      id: "silver-picnic", section: "family", label: "シニアのピクニック", desc: "白髪のボブと軽いマウンテンパーカー",
      values: {
        gender: "female", age: "elder", hairstyle: "bob", hairColor: "white", tops: "polo", bottoms: "chinos",
        outer: "parka", shoes: "sneakers", mainColor: "coral", subColor: "beige", headwear: "bucket",
        pose: "standing", framing: "full", artStyle: "illust", background: "nature"
      }
    },
    {
      id: "elder-portrait", section: "family", label: "80代の肖像", desc: "銀髪に柔らかなリブニットと丸眼鏡",
      values: {
        gender: "androgynous", age: "veryelder", expression: "smile", hairstyle: "medium", hairColor: "silver",
        tops: "mockneck-knit", outer: "cardigan", mainColor: "ivory", subColor: "plum", eyewear: "round",
        pose: "standing", framing: "bust", artStyle: "pastel", background: "studio"
      }
    }
  ]
};
