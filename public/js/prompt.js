/*
 * 選択内容から「普通の英文」で書かれた画像生成プロンプトを組み立てる。
 *
 * キーワードの羅列ではなく、主語・動詞のある文章で人物を描写する（最近の画像生成AI向け）。
 * 各選択肢の英語表現は PHRASES にまとめている。{poss} は代名詞の所有格（her / his / their）に置き換わる。
 * data.js に選択肢を追加したら、ここにも表現を追加すること
 * （node scripts/generate-image-guide.js --check で漏れを検出できる）。
 */
(function (root) {
  "use strict";

  var PHRASES = {
    artStyle: {
      anime: "An anime-style illustration",
      illust: "A soft digital illustration",
      semireal: "A semi-realistic digital painting",
      real: "A photorealistic image",
      chibi: "A chibi-style illustration",
      watercolor: "A watercolor painting",
      pixel: "A pixel-art image"
    },
    artStyleNote: {
      chibi: "The character is drawn super-deformed, only about two to three heads tall, with a big head and a tiny body.",
      watercolor: "Colors are soft and slightly blurred at the edges, like real watercolor on paper.",
      pixel: "It is drawn in a crisp, retro video game pixel style with a limited color palette."
    },
    framing: {
      full: "shown in a full-body view from head to toe",
      knee: "framed from the knees up",
      upper: "framed from the waist up",
      bust: "framed from the chest up",
      face: "shown in a close-up of the face"
    },
    // 年齢 × 性別 → 名詞句
    age: {
      child: { female: "little girl around eight years old", male: "little boy around eight years old", neutral: "child around eight years old" },
      teen: { female: "teenage girl around sixteen", male: "teenage boy around sixteen", neutral: "teenager around sixteen" },
      twenties: { female: "young woman in her twenties", male: "young man in his twenties", neutral: "young adult in their twenties" },
      thirties: { female: "woman in her late thirties", male: "man in his late thirties", neutral: "adult in their late thirties" },
      middle: { female: "middle-aged woman in her mid-fifties", male: "middle-aged man in his mid-fifties", neutral: "middle-aged person in their mid-fifties" },
      elder: { female: "elderly woman in her seventies", male: "elderly man in his seventies", neutral: "elderly person in their seventies" }
    },
    species: {
      human: "human",
      elf: "elf",
      dwarf: "dwarf",
      fairy: "fairy",
      orc: "orc",
      dragonkin: "dragonfolk character"
    },
    speciesTraits: {
      elf: "long pointed ears",
      dwarf: "a compact build and a thick braided beard",
      fairy: "translucent veined wings",
      orc: "a broad jaw and a pair of small lower tusks",
      dragonkin: "subtle scales, swept-back horns and a reptilian tail"
    },
    height: { short: "short", average: "of average height", tall: "tall", verytall: "very tall" },
    body: {
      slim: "a slim, slender build", standard: "an average build", athletic: "an athletic, muscular build",
      sturdy: "a broad, sturdy build", chubby: "a soft, chubby build", petite: "a small, petite frame"
    },
    skin: {
      fair: "fair skin", light: "light skin", medium: "a medium skin tone", tan: "tanned skin",
      brown: "brown skin", dark: "dark skin", pale: "pale, almost bluish-white skin"
    },
    faceShape: {
      round: "a round face with full cheeks", oval: "an oval face", long: "a long, narrow face",
      square: "a square face with a strong jawline", heart: "a heart-shaped face with a pointed chin"
    },
    eyeShape: {
      round: "large round", upturned: "sharp upturned", droopy: "gently drooping", almond: "narrow almond-shaped",
      narrow: "thin, nearly closed", halfclosed: "half-lidded"
    },
    eyeColor: {
      black: "black", darkbrown: "dark brown", brown: "brown", hazel: "hazel", amber: "amber", green: "green",
      blue: "blue", lightblue: "pale blue", gray: "gray", gold: "golden", red: "red", purple: "purple",
      pink: "pink", vividblue: "vivid bright-blue", vividgreen: "vivid emerald-green"
    },
    eyebrows: {
      natural: "softly curved eyebrows", thick: "thick, bold eyebrows", thin: "thin eyebrows",
      straight: "straight eyebrows", arched: "high-arched eyebrows", worried: "eyebrows that slant into a worried look"
    },
    expression: {
      neutral: "a calm, neutral expression", smile: "a gentle smile", grin: "a big, bright open-mouthed smile",
      cool: "a cool, confident look", angry: "an angry scowl with furrowed brows",
      shy: "a shy look, with blushing cheeks and an averted gaze", surprised: "a surprised look, with wide eyes and an open mouth",
      sad: "a sad look, with tears welling up in {poss} eyes"
    },
    faceMark: {
      none: "", freckles: "light freckles across {poss} nose and cheeks", mole: "a small beauty mark under one eye",
      scar: "a thin scar across one cheek", fang: "a small fang that peeks out when {poss} mouth is open",
      blush: "naturally rosy cheeks", beard: "a short, neatly trimmed beard"
    },
    hairstyle: {
      buzz: "cut in a very short buzz cut", veryshort: "cut in a very short pixie cut", short: "cut short above the ears",
      twoblock: "in a two-block undercut, shaved short on the sides and longer on top", mash: "in a rounded mushroom cut",
      slicked: "slicked straight back", wolf: "in a shaggy, layered wolf cut", bob: "in a chin-length bob",
      medium: "that falls loosely to {poss} shoulders", semilong: "that falls just past {poss} shoulder blades",
      long: "that falls to the middle of {poss} back", verylong: "that reaches all the way down to {poss} hips",
      ponytail: "tied up in a high ponytail", lowtail: "tied in a low ponytail at the nape of {poss} neck",
      sidetail: "gathered into a ponytail on one side of {poss} head", twintails: "tied into twin tails on both sides of {poss} head",
      bun: "gathered into a round bun on top of {poss} head", doublebun: "gathered into two round buns on top of {poss} head",
      braid: "worn in a single long braid down {poss} back", twinbraids: "worn in two braids that hang over {poss} shoulders",
      halfup: "worn loose, with the upper half tied back", afro: "styled in a big, round afro", dreads: "worn in shoulder-length dreadlocks"
    },
    bangs: {
      blunt: "blunt bangs cut straight across just above {poss} eyebrows", side: "side-swept bangs",
      center: "bangs parted in the center to frame {poss} face", seethrough: "thin, see-through bangs",
      none: "no bangs, leaving {poss} forehead fully visible", covering: "long bangs that hang over one eye"
    },
    hairTexture: { straight: "straight", wavy: "softly wavy", curly: "tightly curly", messy: "messy, unruly", ahoge: "straight" },
    hairTextureNote: { ahoge: "a single stray strand (an ahoge) sticking up from the top of {poss} head" },
    hairColor: {
      black: "black", darkbrown: "dark brown", brown: "brown", lightbrown: "light brown", auburn: "auburn",
      ginger: "natural ginger", blonde: "blonde", platinum: "platinum blonde", gray: "graying, salt-and-pepper",
      white: "white", silver: "silver", red: "bright red", orange: "orange", pink: "pink", purple: "purple",
      blue: "blue", lightblue: "light blue", green: "green"
    },
    swimwear: {
      onepiece: "a classic one-piece swimsuit with a scoop neckline and broad shoulder straps",
      highneck: "a sleeveless high-neck one-piece swimsuit with a high rounded neckline and regular leg openings",
      bikini: "a two-piece bikini with a structured triangle top and regular-rise bottoms",
      highwaist: "a two-piece bikini with a supportive straight-edged top and conspicuously high-waisted bottoms",
      tankini: "a tankini set with a hip-length sleeveless swim tank and separate swim bottoms",
      swimdress: "a one-piece swim dress with a short flared skirt over built-in swim briefs",
      racerback: "a streamlined racing one-piece swimsuit with wide straps and a visible racerback cut",
      kneeskin: "a sleeveless competitive kneeskin swimsuit extending to just above the knees with fitted legs",
      swimbriefs: "a pair of low-drag competition swim briefs with high-cut sides and a drawstring waist",
      jammer: "a pair of fitted racing swim jammers from the waist to just above the knee",
      trunks: "a pair of loose mid-thigh swim trunks with a gathered elastic waistband and an exterior drawstring",
      boardshorts: "a pair of knee-length boardshorts with a flat lace-up waistband and a small flap cargo pocket",
      rashguard: "a long-sleeved rash guard with separate mid-thigh swim shorts",
      fullcoverage: "a full-coverage swim set with a separate fitted swim hood, a long-sleeved tunic and ankle-length swim leggings",
      shorty: "a shorty neoprene wetsuit with short sleeves, mid-thigh legs and a front zipper",
      wetsuit: "a full-length neoprene wetsuit with long sleeves, ankle-length legs, a zip front and reinforced knee panels"
    },
    costume: {
      junihitoe: "a late-Heian Japanese jūnihitoe court ensemble with many softly colored layered collars, long sleeves and a trailing white mo skirt",
      sokutai: "a late-Heian Japanese civil court sokutai with a dark round-neck outer robe, white wide trousers, black court cap and long trailing under-robe",
      tang: "a Tang-dynasty Chinese court ensemble with a short jacket, a high-waisted long skirt and a silk stole draped over both arms",
      song: "a Southern Song Chinese ensemble with a long straight open-front beizi jacket, narrow sleeves and a wrapped skirt",
      cotehardie: "a late-medieval western European côte-hardie, a fitted full-length gown with close sleeves and a row of small front buttons",
      houppelande: "an early-15th-century Burgundian houppelande with a high collar, a belted full skirt and long, wide hanging sleeves",
      seljuk: "a medieval Iranian court ensemble inspired by Seljuq art, with a crossed-front patterned silk caftan belted at the waist, fitted trousers and soft boots",
      mamluk: "a Mamluk-inspired ceremonial robe with a floor-length open silk layer, repeated ogival floral medallions and a plain ankle-length under-robe",
      oyoroi: "a Japanese samurai ō-yoroi with a box-shaped lacquered lamellar cuirass, broad rectangular shoulder guards, a four-sided divided skirt and a kabuto helmet",
      domaru: "a Japanese samurai dō-maru with a close-fitting wraparound lamellar cuirass fastened at the right side, a many-panel skirt and a simple kabuto helmet",
      ahuula: "a Native Hawaiian aliʻi ceremonial ensemble with a curved ʻahu ʻula feather cloak, natural red and yellow geometric featherwork and a plain barkcloth wrap",
      pau: "a Native Hawaiian pāʻū wrapped skirt in ochre kapa barkcloth, with hand-stamped geometric bands and a simple opaque neutral display top",
      taovala: "a Tongan formal ensemble with a rectangular woven pandanus taʻovala waist mat tied with a cord over a long plain tupenu wrap and a collared shirt"
    },
    bra: {
      none: "",
      standard: "a standard bra with two molded cups and adjustable straps",
      wireless: "a soft wireless bra",
      sports: "a racerback sports bra",
      strapless: "a strapless bra",
      demi: "a demi-cup bra with shallow rounded cups and close-set adjustable straps",
      balconette: "a balconette bra with a nearly straight neckline, lift seams and widely spaced straps",
      plunge: "a plunge bra with a deeply dipping V neckline and a very low center bridge",
      frontclose: "a bra with a clearly visible clasp at the center front",
      seamless: "a smooth seamless bra with bonded edges and broad integrated straps",
      longline: "a longline bra with molded cups and a broad structured band extending well below the bust",
      bandeau: "a strap-free bandeau bra with a straight tube-shaped fabric panel and no separate cups",
      bracami: "a hip-length camisole with narrow straps and a built-in shelf bra"
    },
    underwear: {
      none: "",
      shorts: "regular-rise shorts-style panties",
      highrise: "high-waisted briefs",
      briefs: "a pair of classic briefs",
      boxerbriefs: "a pair of fitted boxer briefs",
      trunks: "a pair of loose boxer shorts",
      bikini: "a pair of low-rise bikini briefs with narrow side panels and a high-cut leg",
      boyshorts: "a pair of fitted boyshorts with short nearly horizontal leg openings and a smooth front",
      seamless: "a pair of seamless mid-rise briefs with bonded, laser-cut edges and no raised waistband",
      thong: "a thong with a narrow rear panel",
      longboxer: "a pair of close-fitting long-leg boxer briefs reaching mid-thigh",
      lowbriefs: "a pair of low-rise flyless briefs with a low waistband and high sides",
      longjohns: "a pair of ribbed thermal long johns reaching the ankles with knitted ankle cuffs",
      pettipants: "a pair of lightweight loose pettipants with softly flared legs and an elastic waistband"
    },
    tops: {
      tshirt: "a plain crew-neck T-shirt", shirt: "a collared button-up shirt", blouse: "a soft blouse with a small frilled collar",
      hoodie: "a pullover hoodie", sweater: "a cable-knit sweater", turtleneck: "a fitted turtleneck", tanktop: "a sleeveless tank top",
      sailor: "a Japanese sailor-style school uniform top with a large sailor collar and a neckerchief",
      gakuran: "a gakuran, a Japanese school uniform jacket with a stand-up collar", jersey: "a zip-up track jacket",
      onepiece: "a knee-length one-piece dress", longdress: "an elegant floor-length gown",
      kimono: "a traditional Japanese kimono tied with an obi sash", china: "a cheongsam with a mandarin collar and a side slit",
      robe: "a long, loose wizard's robe with wide sleeves", armor: "knight's plate armor",
      maid: "a classic maid outfit with a white apron and collar"
    },
    bottoms: {
      none: "", jeans: "straight-leg jeans", slacks: "tailored slacks", wide: "wide-leg trousers", cargo: "cargo pants",
      sweatpants: "jogger sweatpants", shorts: "shorts", pleated: "a pleated miniskirt", flare: "a knee-length flared skirt",
      longskirt: "an ankle-length skirt", tight: "a knee-length pencil skirt", hakama: "pleated hakama trousers"
    },
    outer: {
      none: "", blazer: "a blazer", suit: "a tailored suit jacket", cardigan: "an open cardigan", denim: "a denim jacket",
      leather: "a leather biker jacket", trench: "a belted trench coat", down: "a puffy down jacket", labcoat: "a white lab coat",
      haori: "a haori jacket", cape: "a long cape fastened at the neck"
    },
    legwear: {
      none: "", ankle: "ankle socks", crew: "crew socks", knee: "knee-high socks", thigh: "thigh-high socks",
      tights: "opaque tights", stockings: "sheer stockings"
    },
    shoes: {
      sneakers: "canvas sneakers", loafers: "loafers", boots: "lace-up ankle boots", longboots: "knee-high boots",
      heels: "high-heeled pumps", sandals: "strappy sandals", geta: "wooden geta sandals with white tabi socks", barefoot: ""
    },
    mainColor: {
      white: "white", black: "black", gray: "gray", navy: "navy blue", beige: "beige", brown: "brown", red: "red",
      pink: "pink", orange: "orange", yellow: "yellow", green: "green", khaki: "khaki", blue: "blue",
      lightblue: "light blue", purple: "purple"
    },
    pattern: {
      plain: "", stripe: "a vertical stripe pattern", border: "a horizontal stripe pattern", check: "a plaid pattern",
      dot: "a polka-dot pattern", floral: "a small floral print", camo: "a camouflage pattern",
      japanese: "a traditional Japanese seigaiha wave pattern"
    },
    headwear: {
      none: "", cap: "a baseball cap", beanie: "a knit beanie", beret: "a beret tilted to one side",
      straw: "a wide-brimmed straw hat", witch: "a tall, pointed witch hat", headband: "a headband",
      ribbon: "a large ribbon bow in {poss} hair", hairpin: "a couple of hair clips in {poss} bangs", tiara: "a delicate tiara",
      catears: "", horns: ""
    },
    // 身につける物ではなく体の一部として描写するもの
    headFeature: { catears: "cat ears on top of {poss} head", horns: "a pair of small curved horns on {poss} head" },
    eyewear: {
      none: "", round: "round glasses", square: "rectangular glasses", halfrim: "half-rim glasses",
      sunglasses: "dark sunglasses", monocle: "a monocle", eyepatch: "an eyepatch over one eye"
    },
    accessory: {
      none: "", necklace: "a thin pendant necklace", choker: "a choker", earrings: "small hoop earrings",
      necktie: "a necktie", bowtie: "a ribbon bow tie", scarf: "a knitted scarf", headphones: "headphones around {poss} neck",
      gloves: "gloves", watch: "a wristwatch", bag: "a small shoulder bag slung across {poss} body"
    },
    pose: {
      standing: "standing straight with {poss} arms relaxed at {poss} sides",
      contrapposto: "standing in a relaxed pose, weight on one leg and a hand on {poss} hip",
      armscrossed: "standing with {poss} arms crossed", peace: "flashing a peace sign near {poss} face",
      wave: "waving with one hand raised", walking: "walking forward mid-stride", running: "running, caught mid-stride",
      sitting: "sitting upright on a chair", lookback: "looking back over {poss} shoulder",
      jump: "jumping in the air with both arms raised"
    },
    background: {
      white: "The background is plain white.", simple: "The background is a simple, solid pastel color.",
      school: "The scene is set in a school classroom.", city: "The scene is set on a city street.",
      nature: "The scene is set in a lush green forest.", fantasy: "The scene is set in a sweeping fantasy landscape.",
      night: "The scene is set against a city skyline at night."
    }
  };
  PHRASES.subColor = PHRASES.mainColor;

  /* ---------- 文章組み立ての小道具 ---------- */
  function article(word) { return /^[aeiou]/i.test(word) ? "an " + word : "a " + word; }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  // 3つ以上を並べるとき、項目の中にカンマがあれば区切りをセミコロンにして読み違いを防ぐ
  function list(items) {
    items = items.filter(Boolean);
    if (items.length <= 1) return items[0] || "";
    if (items.length === 2) return items[0] + " and " + items[1];
    var sep = items.some(function (x) { return x.indexOf(",") !== -1; }) ? "; " : ", ";
    return items.slice(0, -1).join(sep) + sep + "and " + items[items.length - 1];
  }

  /**
   * @param {Object} sel  カテゴリID → 選択肢ID（複数選択は配列）。未選択の項目は含めない
   * @returns {string}   英文プロンプト（何も選ばれていなければ空文字）
   */
  function buildCharacterPrompt(sel) {
    var one = function (cid) { var v = sel[cid]; return Array.isArray(v) ? v[0] : v; };
    var many = function (cid) { var v = sel[cid]; return v == null ? [] : (Array.isArray(v) ? v : [v]); };
    var g = one("gender");
    var P = g === "female" ? { s: "she", poss: "her", be: "is", have: "has", wear: "wears" }
      : g === "male" ? { s: "he", poss: "his", be: "is", have: "has", wear: "wears" }
      : { s: "they", poss: "their", be: "are", have: "have", wear: "wear" };
    var fill = function (s) { return (s || "").replace(/\{poss\}/g, P.poss); };
    var ph = function (cid, id) { return id == null ? "" : fill((PHRASES[cid] || {})[id]); };
    var S = cap(P.s);
    var out = [];

    if (!Object.keys(sel).length) return "";

    // 1. 画風・人物・構図
    var noun;
    var ageKey = one("age");
    var sexKey = g === "female" || g === "male" ? g : "neutral";
    if (ageKey) {
      noun = PHRASES.age[ageKey][sexKey];
      if (g === "androgynous") noun = "androgynous-looking " + noun;
    } else {
      noun = g === "female" ? "woman" : g === "male" ? "man" : g === "androgynous" ? "androgynous-looking person" : "character";
    }
    var species = ph("species", one("species"));
    var subject = species ? article(species) + (ageKey || g ? " depicted as " + article(noun) : "") : article(noun);
    var opening = (ph("artStyle", one("artStyle")) || "An illustration") + " of " + subject;
    var framing = ph("framing", one("framing"));
    out.push(opening + (framing ? ", " + framing : "") + ".");
    if (one("artStyle")) out.push(ph("artStyleNote", one("artStyle")));

    // 2. 体格・肌
    var skin = ph("skin", one("skin")) || (one("species") === "orc" ? "muted green skin" : "");
    var bodyBits = [ph("body", one("body")), skin];
    var height = ph("height", one("height"));
    if (height) {
      out.push(S + " " + P.be + " " + height + (list(bodyBits) ? ", with " + list(bodyBits) : "") + ".");
    } else if (list(bodyBits)) {
      out.push(S + " " + P.have + " " + list(bodyBits) + ".");
    }

    var traits = ph("speciesTraits", one("species"));
    if (traits) out.push(S + " " + P.have + " " + traits + ".");

    // 3. 顔
    var eyes = "";
    if (one("eyeShape") || one("eyeColor")) {
      eyes = [ph("eyeShape", one("eyeShape")), ph("eyeColor", one("eyeColor"))].filter(Boolean).join(" ") + " eyes";
    }
    var faceBits = [ph("faceShape", one("faceShape")), eyes, ph("eyebrows", one("eyebrows"))];
    if (list(faceBits)) out.push(S + " " + P.have + " " + list(faceBits) + ".");
    var marks = many("faceMark").map(function (id) { return ph("faceMark", id); });
    if (list(marks)) out.push(S + " also " + P.have + " " + list(marks) + ".");
    if (one("expression")) out.push(cap(P.poss) + " face shows " + ph("expression", one("expression")) + ".");

    // 4. 髪
    var hairAdj = [ph("hairTexture", one("hairTexture")), ph("hairColor", one("hairColor"))].filter(Boolean).join(" ");
    var style = ph("hairstyle", one("hairstyle"));
    var bangs = ph("bangs", one("bangs"));
    var hairNote = ph("hairTextureNote", one("hairTexture"));
    if (hairAdj || style) {
      var hair = S + " " + P.have + " " + (hairAdj ? hairAdj + " " : "") + "hair" + (style ? " " + style : "");
      var extras = [bangs, hairNote].filter(Boolean);
      if (extras.length) hair += ", with " + list(extras);
      out.push(hair + ".");
    } else if (bangs || hairNote) {
      out.push(S + " " + P.have + " " + list([bangs, hairNote]) + ".");
    }
    var headFeature = ph("headFeature", one("headwear"));
    if (headFeature) out.push(S + " " + P.have + " " + headFeature + ".");

    // 5. 服装
    var tops = ph("tops", one("tops"));
    var outer = ph("outer", one("outer"));
    var upper = outer && tops ? outer + " over " + tops : outer || tops;
    var bottoms = ph("bottoms", one("bottoms"));
    var outfit = ph("swimwear", one("swimwear")) || ph("costume", one("costume"));
    if (outfit) out.push(S + " " + P.be + " wearing " + outfit + ".");
    else if (upper) out.push(S + " " + P.be + " wearing " + upper + (bottoms ? ", paired with " + bottoms : "") + ".");
    else if (bottoms) out.push(S + " " + P.be + " wearing " + bottoms + ".");
    var undergarments = list([ph("bra", one("bra")), ph("underwear", one("underwear"))]);
    if (undergarments) out.push(cap(P.poss) + " undergarments include " + undergarments + ".");
    // 足元は別の文にして、服の説明と混ざらないようにする
    var feet = [ph("legwear", one("legwear")), ph("shoes", one("shoes"))];
    if (one("shoes") === "barefoot") out.push(feet[0] ? S + " " + P.wear + " " + feet[0] + " but no shoes." : S + " " + P.be + " barefoot.");
    else if (list(feet)) out.push("On " + P.poss + " feet, " + P.s + " " + P.wear + " " + list(feet) + ".");

    var main = ph("mainColor", one("mainColor"));
    var sub = ph("subColor", one("subColor"));
    var pattern = ph("pattern", one("pattern"));
    if (main || sub || pattern) {
      var colors;
      if (main) {
        colors = "The outfit is mainly " + main + (sub && sub !== main ? ", with " + sub + " accents" : "");
        if (pattern) colors += ", and the fabric has " + pattern;
      } else if (sub) {
        colors = "The outfit has " + sub + " accents" + (pattern ? " and " + pattern : "");
      } else {
        colors = "The outfit has " + pattern;
      }
      out.push(colors + ".");
    }

    // 6. 小物
    var items = [ph("headwear", one("headwear")), ph("eyewear", one("eyewear"))]
      .concat(many("accessory").map(function (id) { return ph("accessory", id); }));
    if (list(items)) out.push(S + " also " + P.wear + " " + list(items) + ".");

    // 7. ポーズ・背景
    if (one("pose")) out.push(S + " " + P.be + " " + ph("pose", one("pose")) + ".");
    if (one("background")) out.push(PHRASES.background[one("background")]);

    return out.filter(Boolean).join(" ");
  }

  root.CHARACTER_PROMPT = { build: buildCharacterPrompt, PHRASES: PHRASES };
})(typeof window !== "undefined" ? window : globalThis);
