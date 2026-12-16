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
    { id: "japanese", label: "和風" },
    { id: "historical", label: "歴史・民族衣装" },
    { id: "water", label: "水辺・マリンスポーツ" },
    { id: "fantasy", label: "ファンタジー" },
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
    }
  ]
};
