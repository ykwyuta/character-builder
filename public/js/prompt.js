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
      pixel: "A pixel-art image",
      "ink": "A black-and-white ink drawing",
      "manga": "A monochrome manga illustration with screentone shading",
      "pastel": "A soft pastel illustration",
      "gouache": "A matte gouache painting",
      "cutpaper": "A layered paper-cut illustration",
      "lowpoly": "A low-poly 3D illustration"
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
      face: "shown in a close-up of the face",
      "profile": "shown in a close-up from the side",
      "threequarter": "shown in a three-quarter view from the waist up",
      "rear": "shown from behind in a full-body view",
      "lowangle": "shown in a full-body view from a low angle"
    },
    // 年齢 × 性別 → 名詞句
    age: {
      child: { female: "little girl around eight years old", male: "little boy around eight years old", neutral: "child around eight years old" },
      teen: { female: "teenage girl around sixteen", male: "teenage boy around sixteen", neutral: "teenager around sixteen" },
      twenties: { female: "young woman in her twenties", male: "young man in his twenties", neutral: "young adult in their twenties" },
      thirties: { female: "woman in her late thirties", male: "man in his late thirties", neutral: "adult in their late thirties" },
      middle: { female: "middle-aged woman in her mid-fifties", male: "middle-aged man in his mid-fifties", neutral: "middle-aged person in their mid-fifties" },
      elder: { female: "elderly woman in her seventies", male: "elderly man in his seventies", neutral: "elderly person in their seventies" },
      "toddler": {"female": "little girl around three", "male": "little boy around three", "neutral": "toddler around three"},
      "earlyschool": {"female": "young school-age girl around six", "male": "young school-age boy around six", "neutral": "young school-age child around six"},
      "preteen": {"female": "preteen girl around eleven", "male": "preteen boy around eleven", "neutral": "preteen around eleven"},
      "earlyteen": {"female": "girl in her early teens", "male": "boy in his early teens", "neutral": "person in their early teens"},
      "youngadult": {"female": "young woman around nineteen", "male": "young man around nineteen", "neutral": "young adult around nineteen"},
      "veryelder": {"female": "elderly woman in her mid-eighties", "male": "elderly man in his mid-eighties", "neutral": "elderly person in their mid-eighties"}
    },
    species: {
      human: "human",
      elf: "elf",
      dwarf: "dwarf",
      fairy: "fairy",
      orc: "orc",
      dragonkin: "dragonfolk character",
      "vampire": "vampire",
      "werewolf": "werewolf",
      "merfolk": "merfolk character",
      "centaur": "centaur",
      "satyr": "satyr",
      "golem": "golem",
      "android": "android",
      "harpy": "harpy",
      "oni": "oni",
      "slime": "humanoid slime"
    },
    speciesTraits: {
      elf: "long pointed ears",
      dwarf: "a compact build and a thick braided beard",
      fairy: "translucent veined wings",
      orc: "a broad jaw and a pair of small lower tusks",
      dragonkin: "subtle scales, swept-back horns and a reptilian tail",
      "vampire": "two small pointed vampire fangs and subtly pointed ears",
      "werewolf": "wolf ears, gray fur, a wolf muzzle and a bushy tail",
      "merfolk": "fin-shaped ears and a scaly fish tail in place of legs",
      "centaur": "a horse body with four legs below a human torso",
      "satyr": "small goat horns, furry goat legs and cloven hooves",
      "golem": "a body made of jointed stone blocks",
      "android": "ceramic surface panels with fine seams and subtly luminous eyes",
      "harpy": "feathered wing-arms and birdlike lower legs",
      "oni": "two short forehead horns and a strong build",
      "slime": "a translucent gel body with rounded features"
    },
    speciesSkin: { orc: "muted green skin", oni: "coral-red skin" },
    height: { short: "short", average: "of average height", tall: "tall", verytall: "very tall",
      "veryshort": "very short",
      "towering": "exceptionally tall"
    },
    body: {
      slim: "a slim, slender build", standard: "an average build", athletic: "an athletic, muscular build",
      sturdy: "a broad, sturdy build", chubby: "a soft, chubby build", petite: "a small, petite frame",
      "lanky": "a lanky build with very long limbs and narrow shoulders",
      "wiry": "a lean wiry build with visibly toned limbs",
      "broad": "a broad-shouldered build with a straight torso",
      "pear": "a build with hips visibly broader than the shoulders",
      "hourglass": "a balanced build with a visibly defined waist",
      "stocky": "a compact broad build with short sturdy limbs"
    },
    skin: {
      fair: "fair skin", light: "light skin", medium: "a medium skin tone", tan: "tanned skin",
      brown: "brown skin", dark: "dark skin", pale: "pale, almost bluish-white skin",
      "ivory": "light ivory skin",
      "rosy": "light skin with a rosy undertone",
      "golden": "light warm skin with a golden undertone",
      "olive": "medium skin with an olive undertone",
      "honey": "warm honey-toned skin",
      "copper": "copper-brown skin",
      "umber": "deep warm brown skin",
      "espresso": "very deep brown skin",
      "ash": "ash-gray skin",
      "moss": "muted moss-green skin",
      "lavender": "pale lavender skin",
      "teal": "muted teal skin"
    },
    faceShape: {
      round: "a round face with full cheeks", oval: "an oval face", long: "a long, narrow face",
      square: "a square face with a strong jawline", heart: "a heart-shaped face with a pointed chin",
      "diamond": "a diamond face shape with wide cheekbones and a narrow forehead and chin",
      "oblong": "a rectangular face shape with straight sides and an angular wide jaw",
      "triangle": "a triangular face shape with a narrow forehead and a broad jaw",
      "softsquare": "a soft square face shape with a wide rounded jaw",
      "shortoval": "a short oval face shape with a small rounded chin"
    },
    eyeShape: {
      round: "large round", upturned: "sharp upturned", droopy: "gently drooping", almond: "narrow almond-shaped",
      narrow: "thin, nearly closed", halfclosed: "half-lidded",
      "hooded": "hooded",
      "monolid": "monolid",
      "doublelid": "clearly defined double-lidded",
      "deepset": "deep-set",
      "wide": "elongated and wide-set",
      "sleepy": "relaxed, sleepy-looking"
    },
    eyeColor: {
      black: "black", darkbrown: "dark brown", brown: "brown", hazel: "hazel", amber: "amber", green: "green",
      blue: "blue", lightblue: "pale blue", gray: "gray", gold: "golden", red: "red", purple: "purple",
      pink: "pink", vividblue: "vivid bright-blue", vividgreen: "vivid emerald-green",
      "chestnut": "chestnut-brown",
      "honeybrown": "honey-brown",
      "olive": "olive green",
      "sage": "soft sage-green",
      "seagreen": "gray-green",
      "slateblue": "slate blue",
      "icegray": "icy gray",
      "silvergray": "silvery gray",
      "navy": "deep navy blue",
      "copper": "copper-colored",
      "crimson": "deep crimson",
      "coral": "coral-pink",
      "violet": "bright violet",
      "lavender": "pale lavender",
      "fuchsia": "fuchsia",
      "turquoise": "bright turquoise",
      "chartreuse": "chartreuse",
      "milky": "milky white"
    },
    eyebrows: {
      natural: "softly curved eyebrows", thick: "thick, bold eyebrows", thin: "thin eyebrows",
      straight: "straight eyebrows", arched: "high-arched eyebrows", worried: "eyebrows that slant into a worried look",
      "short": "short eyebrows ending above the outer edge of the iris",
      "long": "long, gently tapered eyebrows extending beyond the eyes",
      "angled": "sharply angled eyebrows with a crisp peak",
      "soft": "lightly shaded soft eyebrows with barely defined edges",
      "low": "low-set eyebrows sitting just above the eyelids",
      "sparse": "sparse eyebrows with visible little gaps between hairs"
    },
    expression: {
      neutral: "a calm, neutral expression", smile: "a gentle smile", grin: "a big, bright open-mouthed smile",
      cool: "a cool, confident look", angry: "an angry scowl with furrowed brows",
      shy: "a shy look, with blushing cheeks and an averted gaze", surprised: "a surprised look, with wide eyes and an open mouth",
      sad: "a sad look, with tears welling up in {poss} eyes",
      "laugh": "warm laughter with smiling closed eyes, lifted cheeks and an open smile",
      "smirk": "a restrained one-sided smirk with one mouth corner raised",
      "pout": "a playful pout with puffed cheeks and pursed closed lips",
      "thinking": "a pensive look with a lowered gaze and gently knitted brows",
      "disgust": "a look of distaste with a wrinkled nose and one corner of the upper lip raised",
      "sleepy": "a drowsy look with gently drooping eyelids and a small yawn",
      "determined": "a determined look with focused eyes, slightly lowered brows and a firm closed mouth",
      "relief": "a relieved expression with closed eyes, relaxed eyebrows and a small closed-mouth smile"
    },
    faceMark: {
      none: "", freckles: "light freckles across {poss} nose and cheeks", mole: "a small beauty mark under one eye",
      scar: "a thin scar across one cheek", fang: "a small fang that peeks out when {poss} mouth is open",
      blush: "naturally rosy cheeks", beard: "a short, neatly trimmed beard",
      "dimple": "a subtle cheek dimple visible with a small closed-mouth smile",
      "nosefreckles": "a small cluster of freckles only across the bridge of the nose",
      "lipmole": "a small dark beauty mark next to one corner of the mouth",
      "browscar": "a narrow healed scar cutting through one eyebrow",
      "cheekbirthmark": "a flat muted rose birthmark on one cheek",
      "facepaint": "two neat painted marks on each cheek in muted blue",
      "mustache": "a neat narrow mustache above the upper lip",
      "goatee": "a short pointed goatee just below the lips"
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
      halfup: "worn loose, with the upper half tied back", afro: "styled in a big, round afro", dreads: "worn in shoulder-length dreadlocks",
      "crew": "styled in a crew cut with a short textured top and tightly tapered sides",
      "caesar": "styled in a short Caesar haircut with a short horizontal fringe",
      "fade": "styled in a high fade blending into short straight hair on top",
      "quiff": "styled in a tall soft quiff swept upward and backward at the front",
      "pompadour": "styled in a rounded sculpted pompadour rising above shorter sides",
      "mullet": "styled in a mullet with short sides and visibly long hair at the back of the neck",
      "asymbob": "styled in an asymmetrical bob with one side noticeably longer",
      "lob": "styled in a blunt long bob just grazing the collarbones",
      "stackedbob": "styled in an angled bob with a short stacked back and longer front points",
      "shag": "styled in a shag haircut with soft feathered layers around the jaw and crown",
      "hime": "styled in a hime cut with straight long hair and blunt jaw-length sidelocks",
      "bowl": "styled in a short round bowl cut with a sharply defined straight lower edge",
      "undercutbun": "styled in a tight high bun and visibly shaved sides",
      "lowbun": "styled in a neat low chignon twisted together at the nape",
      "frenchtwist": "styled in a sleek vertical French twist pinned at the back",
      "braidcrown": "styled in a single thick braid wrapped around the crown of the head",
      "waterfall": "styled in a waterfall braid across one side with the rest of the hair hanging loose",
      "cornrows": "styled with close-to-scalp cornrow braids in clear neat rows",
      "boxbraids": "styled with shoulder-length box braids with visible squared scalp partings",
      "bubble": "styled in a ponytail divided into rounded bubble segments",
      "fishtail": "styled in a fishtail braid with an intricate compact herringbone weave",
      "topknot": "styled in a loose oversized topknot with a tall vertical silhouette and a few escaped wisps"
    },
    bangs: {
      blunt: "blunt bangs cut straight across just above {poss} eyebrows", side: "side-swept bangs",
      center: "bangs parted in the center to frame {poss} face", seethrough: "thin, see-through bangs",
      none: "no bangs, leaving {poss} forehead fully visible", covering: "long bangs that hang over one eye",
      "micro": "very short micro bangs high above the eyebrows",
      "curtain": "long curtain bangs dramatically sweeping away on both sides of the face",
      "rounded": "rounded bangs curving down toward both temples",
      "jagged": "uneven piecey bangs divided into clear pointed locks",
      "vshape": "a fringe cut into a centered V point",
      "asymmetric": "a blunt fringe cut on a visible diagonal from short to long"
    },
    hairTexture: { straight: "straight", wavy: "softly wavy", curly: "tightly curly", messy: "messy, unruly", ahoge: "straight",
      "silky": "silky straight",
      "loosecurl": "loosely curled",
      "coily": "tightly coiled",
      "crimp": "crimped",
      "feathered": "light and feathered",
      "wet": "glossy, wet-look"
    },
    hairTextureNote: { ahoge: "a single stray strand (an ahoge) sticking up from the top of {poss} head" },
    hairColor: {
      black: "black", darkbrown: "dark brown", brown: "brown", lightbrown: "light brown", auburn: "auburn",
      ginger: "natural ginger", blonde: "blonde", platinum: "platinum blonde", gray: "graying, salt-and-pepper",
      white: "white", silver: "silver", red: "bright red", orange: "orange", pink: "pink", purple: "purple",
      blue: "blue", lightblue: "light blue", green: "green",
      "softblack": "soft black",
      "espresso": "espresso brown",
      "ashbrown": "cool ash brown",
      "chestnut": "warm chestnut brown",
      "copper": "copper red",
      "strawberry": "strawberry blonde",
      "honey": "honey blonde",
      "sandy": "sandy blonde",
      "charcoal": "charcoal gray",
      "burgundy": "burgundy",
      "navy": "navy blue",
      "lavender": "lavender",
      "mint": "mint green",
      "teal": "deep teal",
      "peach": "pastel peach",
      "magenta": "magenta"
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
      wetsuit: "a full-length neoprene wetsuit with long sleeves, ankle-length legs, a zip front and reinforced knee panels",
      "halter": "a one-piece swimsuit with straps tied around the back of the neck",
      "oneshoulder": "an asymmetrical one-piece swimsuit with exactly one wide shoulder strap",
      "bandeaubikini": "a two-piece swim set with a strapless tube bandeau and regular brief bottoms",
      "surfsuit": "a long-sleeved one-piece surf swimsuit with a short front zipper and brief-cut legs",
      "rashshort": "a short-sleeved rash guard and separate straight-leg swim shorts",
      "waverash": "a hooded zip rash guard and separate knee-length boardshorts",
      "swimskirt": "a sleeveless swim top and separate flared swim skirt with shorts peeking underneath",
      "squareleg": "fitted square-cut swimming trunks with very short rectangular legs",
      "swimleggings": "a sleeveless swim top with separate slim ankle-length swim leggings",
      "zipracer": "a sleeveless high-neck competitive swimsuit with a visible long front zipper",
      "longjohn": "a sleeveless neoprene wetsuit with full-length legs and a chest zipper",
      "spring": "a long-sleeved neoprene wetsuit with short mid-thigh legs and a visible zipper",
      "tie-side": "a bikini with a camisole-style top and swim briefs tied with visible bows at both hips",
      "halter-bikini": "a halter bikini with broad fabric ties at the neck and plain mid-rise swim briefs",
      "wrap-bikini": "a bikini set with a cross-front wrap top and high-rise swim briefs",
      "sport-bikini": "a sporty bikini with a broad underband and fitted square-leg swim shorts",
      "ruffle-bikini": "an off-the-shoulder bikini with a broad ruffle across the top and separate swim briefs",
      "retro-onepiece": "a retro one-piece swimsuit with contrast piping, sweetheart neckline and boy-leg cut",
      "scoopback": "a one-piece swimsuit with a deep U-shaped scoop back",
      "keyhole": "a one-piece swimsuit with a high neck and a small teardrop-shaped keyhole below the collar",
      "thinstrap-racer": "a racing one-piece swimsuit with two narrow shoulder straps and a high-cut leg",
      "double-strap": "a competitive one-piece swimsuit with two parallel thin straps on each shoulder",
      "openback-racer": "a competition one-piece swimsuit with a large round back opening and a single horizontal joining strap above it",
      "waterpolo": "a high-collared water polo swimsuit with broad armholes and a prominent back zipper",
      "aquafit": "a short-sleeved one-piece aqua-fitness suit with short legs and a contrast front zipper",
      "midjammer": "a pair of fitted mid-thigh swim jammers with a wide elastic waist and a contrast side stripe",
      "dragshorts": "a pair of loose swim training drag shorts with a visibly coarse mesh outer shell over an opaque inner lining",
      "quickdry-short": "a pair of short quick-drying swim shorts with a gathered waist and short rounded legs",
      "hybrid-short": "a pair of straight hybrid swim shorts with chino-style pockets, belt loops and a flat waistband",
      "scallop-board": "a pair of boardshorts with an obvious side scallop hem, contrasting piping and a flat laced waist",
      "highrise-board": "a pair of high-waisted boardshorts with a broad shaped waist and mid-thigh legs",
      "crop-rash": "a cropped long-sleeve rash guard and separate high-rise swim shorts",
      "zip-swimshirt": "a short-sleeve swim shirt with a full-length separating front zipper and separate straight swim shorts",
      "sleeveless-surf": "a sleeveless surf one-piece in smooth swim fabric with a front half-zip and fitted mid-thigh legs",
      "capri-cover": "a long-sleeve swim tunic and separate calf-length capri swim leggings with a compact swim cap",
      "flared-cover": "a long-sleeved swim tunic with a visibly flared knee-length skirt and separate full-length swim leggings",
      "hooded-wetsuit": "a full-length neoprene wetsuit with a permanently attached hood, long sleeves and reinforced knees",
      "two-piece-wetsuit": "a two-piece neoprene diving suit with separate zip-front jacket and full-leg sleeveless long john",
      "backzip-wetsuit": "a full-leg long-sleeved neoprene wetsuit with a central back zipper and visibly long pull cord",
      "shortsleeve-full": "a short-sleeved neoprene wetsuit with ankle-length legs and contrasting knee patches"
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
      taovala: "a Tongan formal ensemble with a rectangular woven pandanus taʻovala waist mat tied with a cord over a long plain tupenu wrap and a collared shirt",
      "kariginu": "a Heian-period Japanese kariginu ensemble with a loose round-neck outer garment, open underarm seams, gathered sleeve cords and a tall eboshi cap",
      "noshi": "a Heian-period Japanese nōshi court ensemble with a pale round-neck robe, wide sleeves and loose hakama trousers",
      "suikan": "a Heian Japanese suikan outfit with a tied collar, broad sleeves and visible knotted decorations",
      "yuan": "a Yuan-dynasty Mongol robe with fitted sleeves and a distinctive broad tightly gathered waistband",
      "viking-dress": "a Viking Age Scandinavian wool strap dress over a linen underdress, fastened by two oval brooches",
      "viking-tunic": "a Viking Age Scandinavian belted wool tunic with long sleeves, straight trousers and plain leg wraps",
      "byzantine": "a Byzantine-inspired straight-cut long tunic with vertical woven bands and a draped cloak, based on late-antique eastern Mediterranean textiles",
      "tiraz": "an early Islamic textile-inspired long-sleeved tunic with two subtle woven upper-arm bands and a simple outer wrap",
      "haramaki": "a Japanese haramaki-style lacquered lamellar armor with a close wraparound torso and an opening up the back, plus a divided skirt",
      "korowai": "a Māori korowai-inspired rectangular woven flax cloak with conspicuous dark decorative tassels, displayed over a neutral plain outfit"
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
      bracami: "a hip-length camisole with narrow straps and a built-in shelf bra",
      "minimizer": "a minimizer bra with full-coverage low-profile cups, broad sides and wide straps",
      "tshirt": "a T-shirt bra with plain molded cups and smooth hidden seams",
      "bralette": "an unstructured triangle cotton bralette with thin straps and a narrow elastic band",
      "convertible": "a smooth molded bra with removable straps crossed visibly behind it",
      "racerback": "a molded cup bra with a clearly visible Y-shaped racerback behind the cups",
      "lounge": "a soft knit lounge bra with a wide elastic hem and scooped back",
      "zip": "a high-support sports bra with a prominent full-length front zipper",
      "builtintank": "a hip-length tank top with broad shoulder straps and a built-in shelf bra",
      "pushup": "a push-up bra with deep molded cups and visible padded lower edges",
      "halterneck": "a halter-neck bra with a single broad strap forming an uninterrupted loop above the cups",
      "onestrap": "an asymmetrical bra with exactly one broad diagonal shoulder strap",
      "square-neck": "a soft square-neck bra with straight broad straps and a square neckline",
      "side-hook": "a soft bra with the fastening shown clearly on one wide side panel",
      "cotton-rib": "a cotton bra with vertical ribbed knit, softly seamed cups and a narrow band",
      "nursing": "a plain nursing bra with two distinct release clips where the cups meet the shoulder straps",
      "pad-pocket": "a soft pull-on bra with removable pads",
      "cross-wrap": "a cross-front wrap bra with two smooth overlapping fabric panels",
      "mesh-back": "a sports bra with a distinct fine gray mesh ventilation panel across the upper back",
      "highneck-sport": "a high-neck sports bra with a broad bottom band and firm wide shoulder straps",
      "longline-zip-sport": "a longline sports bra with an extended ribbed bottom band and a full separating front zipper",
      "bra-tee": "a fitted short-sleeve undershirt with subtle built-in bra-cup seams and an opaque scoop neckline",
      "bra-slip": "an opaque knee-length slip with built-in cups, a straight hem and narrow straps"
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
      pettipants: "a pair of lightweight loose pettipants with softly flared legs and an elastic waistband",
      "hipster": "a pair of hip-hugger briefs with a horizontal low-rise waistband and broad sides",
      "fullback": "a pair of mid-rise full-back briefs",
      "highcut": "a pair of high-cut briefs with a tall waist and dramatically curved high leg openings",
      "cycle": "a pair of plain cycling-length base-layer shorts ending just above the knees",
      "meshbrief": "a pair of breathable athletic briefs with fine opaque mesh panels",
      "midboxer": "a pair of stretch boxer briefs with a medium-length inseam and a wide elastic waistband",
      "buttonboxer": "a pair of loose cotton boxer shorts with a visible overlapping button fly",
      "thermalshort": "a pair of high-waisted rib-knit thermal undershorts with soft knitted cuffs",
      "tanga": "a tanga with narrow sides and a tapered V-shaped rear panel",
      "high-thong": "a high-rise thong with a visibly deep waistband and a narrow T-shaped rear panel",
      "string-bikini": "a pair of low-rise briefs with two thin elastic side straps and a plain opaque front panel",
      "high-boyshorts": "a pair of high-waisted boyshorts with a deep waistband and short square leg hems",
      "absorbent": "a pair of absorbent full-coverage briefs with a visibly longer inner gusset panel",
      "high-support": "a pair of support briefs with a wide elastic waistband and shaped double-layer support panels",
      "athletic-supporter": "an athletic supporter with a wide elastic waistband, opaque support pouch and two flat rear support straps",
      "knit-boxer": "a pair of loose knitted boxer shorts with a soft drape and a simple elastic waist",
      "pouch-boxer": "a pair of close-fit boxer briefs with distinct contoured front seams and short straight legs",
      "smoothing-short": "a pair of smooth mid-thigh base-layer shorts with bonded leg edges and no prominent seams",
      "thermal-capri": "a pair of thermal base-layer bottoms in rib knit with cuffs ending at mid-calf",
      "bloomers": "a pair of lightweight bloomer-style undershorts with full gathered legs and elasticized hems",
      "divided-slip": "a pair of knee-length divided-slip pettipants with softly flared legs and a thin smooth waistband"
    },
    tops: {
      tshirt: "a plain crew-neck T-shirt", shirt: "a collared button-up shirt", blouse: "a soft blouse with a small frilled collar",
      hoodie: "a pullover hoodie", sweater: "a cable-knit sweater", turtleneck: "a fitted turtleneck", tanktop: "a sleeveless tank top",
      sailor: "a Japanese sailor-style school uniform top with a large sailor collar and a neckerchief",
      gakuran: "a gakuran, a Japanese school uniform jacket with a stand-up collar", jersey: "a zip-up track jacket",
      onepiece: "a knee-length one-piece dress", longdress: "an elegant floor-length gown",
      kimono: "a traditional Japanese kimono tied with an obi sash", china: "a cheongsam with a mandarin collar and a side slit",
      robe: "a long, loose wizard's robe with wide sleeves", armor: "knight's plate armor",
      maid: "a classic maid outfit with a white apron and collar",
      "polo": "a short-sleeved polo shirt with a soft collar and two-button placket",
      "henley": "a long-sleeved henley with a round collarless neckline and three buttons",
      "vneck": "a plain V-neck sweater with ribbed cuffs",
      "sweatshirt": "a plain crew-neck sweatshirt with ribbed hem",
      "waistcoat": "a fitted button-front waistcoat over a plain white shirt",
      "knitvest": "a sleeveless V-neck sweater vest over a plain white shirt",
      "tunic": "a loose longline tunic with simple three-quarter sleeves",
      "peplum": "a fitted top with a short flared peplum",
      "camisole": "an opaque camisole with narrow shoulder straps",
      "boatneck": "a long-sleeved top with a broad shallow boat neckline",
      "overalls": "a full-length pair of bib overalls with fastened shoulder straps over a plain white T-shirt",
      "jumpsuit": "a utility jumpsuit with short sleeves and straight full-length legs",
      "shirtdress": "a knee-length shirt dress with collar, full button placket and tie waist",
      "pinafore": "a knee-length pinafore worn over a plain fitted white blouse",
      "wrapdress": "a knee-length wrap dress with V neckline and a side tie",
      "smock": "a loose work smock with gathered cuffs and front pockets",
      "raglan-tee": "a three-quarter sleeve raglan T-shirt with contrast sleeves and clearly diagonal shoulder seams",
      "pocket-tee": "a short-sleeved crew-neck T-shirt with a prominent single chest patch pocket",
      "long-tee": "a lightweight long-sleeved cotton T-shirt with a round collar and straight, plain hem",
      "off-shoulder": "an opaque off-the-shoulder top with a straight gathered neckline and short puff sleeves",
      "asym-top": "an asymmetrical long-sleeved top with a slanted hem falling low on one side",
      "dolman": "a dolman-sleeve top with wide low armholes and narrow ribbed wrist cuffs",
      "rugby": "a long-sleeved rugby shirt with a white collar and two broad contrast bands",
      "zip-hoodie": "a zip-front hoodie with a visible full-length zipper, hood down and two separate pouch pockets",
      "halfzip-knit": "a half-zip knitted pullover with a tall ribbed collar and a zipper down to the chest",
      "mockneck-knit": "a slim lightweight mock-neck knit with a short standing collar and fitted sleeves",
      "crochet-top": "an opaque-lined openwork crochet top with visible looping stitches and scalloped trim",
      "wrap-knit": "a fitted wrap cardigan top with two crossing front panels and a narrow tie at the waist",
      "stand-shirt": "a stand-collar button-front shirt with long sleeves and a narrow upright collar band",
      "camp-shirt": "a short-sleeved camp-collar shirt with an open flat collar and a loose straight hem",
      "western-shirt": "a western shirt with pointed shoulder yokes, pearl-style snap buttons and two flap chest pockets",
      "bow-blouse": "a soft blouse with a prominent tied fabric bow at the neck",
      "pintuck-blouse": "a high-neck blouse with neat vertical pintucks across the chest and a plain buttoned front",
      "bishop-blouse": "a blouse with full bishop sleeves gathered into long narrow cuffs",
      "puff-blouse": "a blouse with a square neckline and dramatically rounded short puff sleeves",
      "wrap-blouse": "a woven wrap blouse with a diagonal overlap and a wide waist tie",
      "scrub-top": "a plain short-sleeved V-neck medical scrub top with two large waist patch pockets",
      "chef-top": "a white double-breasted chef jacket with two distinct rows of buttons and a short standing collar",
      "work-shirt": "a boxy short-sleeved work shirt with two large flap chest pockets and a button placket",
      "slip-dress": "an opaque satin midi slip dress with fine shoulder straps and softly draped fabric",
      "empire-dress": "a floor-length empire-waist dress with a seam directly under the bust and a long soft skirt",
      "shift-dress": "a sleeveless knee-length shift dress with a straight unbelted silhouette and a high round neckline",
      "dropped-waist": "a dropped-waist knee-length dress with a low hip seam and a flared skirt",
      "knit-dress": "a calf-length rib-knit dress with a folded turtleneck and fitted long sleeves",
      "sweat-dress": "an oversized crew-neck sweatshirt dress with dropped shoulders, ribbed cuffs and an above-knee hem",
      "tiered-dress": "a sleeveless mid-calf dress with a fitted bodice and a three-tier gathered skirt",
      "short-overalls": "a pair of short bib overalls with fastening straps and mid-thigh legs over a plain white T-shirt",
      "romper": "a short-sleeved romper with an elastic waist and straight above-knee shorts",
      "halter-gown": "a full-length halter-neck evening gown with a fitted bodice and a lightly flared floor-length skirt"
    },
    bottoms: {
      none: "", jeans: "straight-leg jeans", slacks: "tailored slacks", wide: "wide-leg trousers", cargo: "cargo pants",
      sweatpants: "jogger sweatpants", shorts: "shorts", pleated: "a pleated miniskirt", flare: "a knee-length flared skirt",
      longskirt: "an ankle-length skirt", tight: "a knee-length pencil skirt", hakama: "pleated hakama trousers",
      "skinny": "a pair of tightly fitted indigo jeans with tapered ankles",
      "flaredjeans": "a pair of indigo jeans that flare widely below the knee",
      "chinos": "a pair of straight sand-colored cotton chinos with slanted hip pockets",
      "culottes": "a pair of knee-length culottes with wide divided legs",
      "bermuda": "a pair of tailored knee-length Bermuda shorts",
      "leggings": "a pair of opaque close-fitting black full-length leggings",
      "stirrup": "a pair of fitted charcoal leggings with visible straps under the arches",
      "skort": "an athletic skort with a short wrap panel and built-in shorts visible at the side",
      "denimskirt": "an indigo A-line denim skirt with a front button placket",
      "tiered": "an ankle-length skirt of three gathered tiers",
      "wrapskirt": "a calf-length wrap skirt with an asymmetrical overlap and side fastening",
      "balloonskirt": "a knee-length balloon skirt with a rounded tucked-under hem",
      "tapered": "a pair of pleated tapered trousers with a relaxed hip and distinctly narrow cuffs",
      "bootcut": "a pair of smooth bootcut slacks with a slight flare below the knee and a pressed crease",
      "ankle-slacks": "a pair of tidy straight ankle-length slacks ending above both ankle bones",
      "capri": "a pair of close-cut calf-length capri pants with a short slit at each hem",
      "palazzo": "a pair of flowing palazzo trousers with extremely wide full-length legs",
      "paperbag": "a pair of paperbag-waist trousers with a gathered ruffle above a tied fabric belt",
      "harem": "a pair of harem trousers with a visibly dropped crotch, full draped legs and narrow ankle cuffs",
      "barrel": "a pair of barrel-leg trousers with curved outer seams, wider knees and tapered ankles",
      "carpenter": "a pair of straight indigo carpenter jeans with a hammer loop and a long side utility pocket",
      "rip-jeans": "a pair of relaxed washed indigo jeans with two clearly visible distressed knee openings",
      "stripe-track": "a pair of straight track pants with a single broad contrasting stripe down each outer leg",
      "corduroy": "a pair of straight corduroy trousers with clearly visible wide vertical wales",
      "linen-drawstring": "a pair of loose lightweight linen trousers with a gathered drawstring waist and relaxed hems",
      "dolphin": "a pair of short dolphin shorts with rounded side hems and contrasting edge piping",
      "split-running": "a pair of lightweight running shorts with deep split outer hems and colored panel accents",
      "cuffed-denim": "a pair of mid-thigh indigo denim shorts with clearly turned-up cuffs",
      "cargo-shorts": "a pair of above-knee cargo shorts with two visible pleated flap pockets",
      "mermaid": "a fitted ankle-length mermaid skirt that flares broadly below the knees",
      "boxpleat-midi": "a calf-length skirt with large structured box pleats",
      "bias-slip": "a softly draped bias-cut satin midi skirt with a smooth waist and gentle folds",
      "circle-mini": "a short circular skirt with fullness all the way around and a smooth waistband",
      "frontslit": "a straight midi skirt with a prominent center-front slit rising from the hem",
      "handkerchief": "an asymmetric midi skirt with several pointed handkerchief hems of different lengths"
    },
    outer: {
      none: "", blazer: "a blazer", suit: "a tailored suit jacket", cardigan: "an open cardigan", denim: "a denim jacket",
      leather: "a leather biker jacket", trench: "a belted trench coat", down: "a puffy down jacket", labcoat: "a white lab coat",
      haori: "a haori jacket", cape: "a long cape fastened at the neck",
      "bomber": "a cropped bomber jacket with a ribbed collar, ribbed hem and front zipper",
      "parka": "a hip-length hooded mountain parka with large flap pockets",
      "windbreaker": "a lightweight zip windbreaker with a high collar and elastic cuffs",
      "raincoat": "a knee-length hooded raincoat with a single line of snap fasteners",
      "duffle": "a hooded duffle coat with prominent toggle fasteners",
      "peacoat": "a short double-breasted peacoat with broad notched lapels",
      "overcoat": "a long straight single-breasted Chesterfield coat",
      "poncho": "a draped poncho with a pointed hem and open arm sides",
      "bolero": "a short open bolero jacket ending high above the waist",
      "fleece": "a fleece zip jacket with a stand collar and visible soft pile",
      "utilityvest": "a sleeveless utility vest with multiple front flap pockets",
      "quilted": "a collarless lightweight jacket with large diamond quilting",
      "field": "a hip-length field jacket with a tall stand collar and four broad flap pockets",
      "safari": "a belted safari jacket with a notched collar, shoulder tabs and patch pockets",
      "coach": "a nylon coach jacket with a pointed collar, snap front and drawcord hem",
      "cafe-racer": "a straight-zip black café-racer leather jacket with a short band collar and two horizontal chest zippers",
      "varsity": "a varsity jacket with contrast sleeves, a snap front and striped ribbed cuffs, without any logos",
      "sherpa-denim": "an indigo denim jacket with a thick cream sherpa collar and matching cuff lining",
      "tweed-crop": "a collarless cropped tweed jacket with textured woven cloth and small front buttons",
      "anorak": "a pullover hooded anorak with a short zipper and a prominent front kangaroo pocket",
      "fleece-vest": "a sleeveless zip fleece vest with a stand collar and visible soft pile",
      "wrapcoat": "a long wool wrap coat with a wide shawl collar and a soft belt tied around the waist",
      "hood-wrap": "an ankle-length hooded robe coat with a broad hood, raglan sleeves and a matching fabric tie",
      "cocoon": "a knee-length cocoon coat with rounded shoulders, curved side seams and a tapered hem",
      "officer": "a formal long officer-style coat with a tall stand collar, shoulder tabs and two straight rows of buttons",
      "maxipuffer": "a long quilted puffer coat extending almost to the ankles with broad horizontal quilted channels",
      "teddy": "an oversized knee-length teddy coat in thick curly pile, with large lapels and side pockets",
      "rain-poncho": "a waterproof rain poncho with a hood, side snaps and a broad straight draped hem",
      "standcoat": "a knee-length stand-collar coat with a high closed neck and a concealed button placket",
      "knit-shawl": "a triangular knitted shawl draped around the shoulders with a softly fringed edge",
      "shrug": "a very short knitted shrug covering the shoulders and arms and leaving the front of the torso open",
      "knit-duster": "an open-front ankle-length knitted duster with a straight hem and unfastened front panels",
      "puffer-gilet": "a sleeveless quilted puffer gilet with a tall collar and broad padded horizontal channels",
      "sheer-layer": "a knee-length openwork knit layer with wide sleeves and a clearly visible opaque plain outfit underneath"
    },
    corset: {
      none: "",
      "underbust": "an underbust corset with a curved upper edge, fitted waist, vertical boning channels and front metal busk",
      "overbust": "an overbust corset with a structured sweetheart neckline, opaque panels and visible boning seams",
      "longline": "a longline boned corset with a low curved hem extending over the upper hips",
      "waspie": "a short waspie waist corset with an hourglass outline, short vertical boning and a compact center clasp",
      "lace-back": "a short underbust corset with clear crossed rear lacing through metal eyelets",
      "zip": "a smooth underbust corset with a prominent full-length separating front zipper and plain opaque side panels",
      "elastic": "a flexible elastic waist cincher with broad stretch panels, short flexible stays and rows of front hooks",
      "shoulder": "a corset vest with two adjustable shoulder straps, opaque structured panels and a straight front closure"
    },
    garter: {
      none: "",
      "classic-four": "a classic waist-worn garter belt with exactly four adjustable stocking straps and visible metal clips",
      "wide-six": "a broad-panel garter belt with six short adjustable straps and simple stocking clips",
      "high-eight": "a high-waisted garter belt with a deep opaque waist panel and eight short clip straps",
      "minimal": "a minimalist thin elastic garter belt with a narrow waist band and four slim adjustable straps",
      "detachable": "a garter belt with detachable stocking straps",
      "leg-bands": "a pair of elastic leg garters with simple fabric bands, each secured by a small buckle"
    },
    legwear: {
      none: "", ankle: "ankle socks", crew: "crew socks", knee: "knee-high socks", thigh: "thigh-high socks",
      tights: "opaque tights", stockings: "sheer stockings",
      "footies": "low-cut liner socks visible with simple ballet flats",
      "ribbed": "ribbed mid-calf socks with strong vertical ribs",
      "slouch": "loose knee-length socks gathered around the ankles",
      "stripedsocks": "white crew socks with two bold charcoal stripes at the cuff",
      "tabi": "white split-toe Japanese tabi socks",
      "legwarmers": "knitted leg warmers covering only the calves, with exposed pale ankles",
      "fishnet": "large-scale open diamond fishnet tights over visible pale mannequin legs",
      "footless": "opaque footless ankle-length leggings stopping clearly above bare ankles"
    },
    shoes: {
      sneakers: "canvas sneakers", loafers: "loafers", boots: "lace-up ankle boots", longboots: "knee-high boots",
      heels: "high-heeled pumps", sandals: "strappy sandals", geta: "wooden geta sandals with white tabi socks", barefoot: "",
      "hightop": "high-top lace-up canvas sneakers reaching above the ankle",
      "oxford": "Oxford shoes with closed lacing and a simple cap toe",
      "chelsea": "ankle boots with large elastic side panels",
      "combat": "mid-calf lace-up military-style boots with a thick lug sole",
      "maryjane": "low mary jane shoes with a single buckle strap across the instep",
      "ballet": "flat rounded ballet pumps with a small bow",
      "mule": "backless closed-toe heeled mules with open heels clearly visible",
      "rainboots": "mid-calf plain rubber Wellington boots with no laces"
    },
    mainColor: {
      white: "white", black: "black", gray: "gray", navy: "navy blue", beige: "beige", brown: "brown", red: "red",
      pink: "pink", orange: "orange", yellow: "yellow", green: "green", khaki: "khaki", blue: "blue",
      lightblue: "light blue", purple: "purple",
      "ivory": "ivory",
      "charcoal": "charcoal gray",
      "greige": "greige",
      "camel": "camel tan",
      "chocolate": "chocolate brown",
      "terracotta": "terracotta",
      "burgundy": "burgundy",
      "coral": "coral",
      "peach": "peach",
      "mustard": "mustard yellow",
      "lemon": "lemon yellow",
      "olive": "olive green",
      "forest": "forest green",
      "sage": "sage green",
      "mint": "mint green",
      "teal": "teal",
      "turquoise": "turquoise",
      "indigo": "indigo",
      "lilac": "lilac",
      "plum": "plum purple"
    },
    pattern: {
      plain: "", stripe: "a vertical stripe pattern", border: "a horizontal stripe pattern", check: "a plaid pattern",
      dot: "a polka-dot pattern", floral: "a small floral print", camo: "a camouflage pattern",
      japanese: "a traditional Japanese seigaiha wave pattern",
      "herringbone": "a small angular herringbone repeat",
      "houndstooth": "a bold classic houndstooth check repeat",
      "gingham": "an even two-tone gingham check with small squares",
      "argyle": "a repeating argyle diamond motif crossed by thin lines",
      "paisley": "a small ornamental paisley teardrop repeat",
      "chevron": "a bold repeating chevron zigzag with broad bands",
      "stars": "evenly spaced small five-pointed stars",
      "asanoha": "a traditional Japanese asanoha hemp-leaf geometric pattern"
    },
    headwear: {
      none: "", cap: "a baseball cap", beanie: "a knit beanie", beret: "a beret tilted to one side",
      straw: "a wide-brimmed straw hat", witch: "a tall, pointed witch hat", headband: "a headband",
      ribbon: "a large ribbon bow in {poss} hair", hairpin: "a couple of hair clips in {poss} bangs", tiara: "a delicate tiara",
      catears: "", horns: "",
      "fedora": "a felt fedora with a creased crown, dented front and narrow brim",
      "bucket": "a soft bucket hat with a short downward sloping brim",
      "cowboy": "a western hat with a tall pinched crown and sides rolled up",
      "bowler": "a stiff bowler hat with a rounded dome and curled brim",
      "newsboy": "a panelled newsboy cap with a round full crown and small bill",
      "visor": "a sports sun visor with a broad bill and an open top",
      "bandana": "a folded bandana tied around the forehead",
      "veil": "a sheer short veil attached at the crown and draping behind the shoulders",
      "flowercrown": "a crown of small fresh flowers placed around the top of the head",
      "headscarf": "an opaque headscarf tucked around the hair and knotted below the chin",
      "earmuffs": "a pair of fluffy earmuffs connected by a narrow band across the head",
      "bunnyband": "a headband with two tall upright rabbit-ear decorations"
    },
    // 身につける物ではなく体の一部として描写するもの
    headFeature: { catears: "cat ears on top of {poss} head", horns: "a pair of small curved horns on {poss} head" },
    eyewear: {
      none: "", round: "round glasses", square: "rectangular glasses", halfrim: "half-rim glasses",
      sunglasses: "dark sunglasses", monocle: "a monocle", eyepatch: "an eyepatch over one eye",
      "aviator": "aviator sunglasses with distinct teardrop lenses and a double bridge",
      "cateye": "cat-eye glasses with sharply upswept outer corners",
      "oval": "eyeglasses with slim horizontal oval lenses",
      "rimless": "rimless glasses with tiny fastenings and no frame around the lenses",
      "browline": "browline glasses with a thick dark upper frame and light lower rims",
      "oversized": "oversized round glasses with thick clear frames",
      "goggles": "protective goggles with two padded eyecups and a thick adjustable strap",
      "visorglasses": "wraparound shield sunglasses with one continuous dark lens"
    },
    accessory: {
      none: "", necklace: "a thin pendant necklace", choker: "a choker", earrings: "small hoop earrings",
      necktie: "a necktie", bowtie: "a ribbon bow tie", scarf: "a knitted scarf", headphones: "headphones around {poss} neck",
      gloves: "gloves", watch: "a wristwatch", bag: "a small shoulder bag slung across {poss} body",
      "bracelet": "a simple metal bracelet",
      "cuff": "a polished ear cuff wrapped around the upper ear",
      "brooch": "a small ornamental brooch pinned to the upper chest",
      "badge": "two small geometric pin badges on the chest with no writing",
      "backpack": "a backpack on both shoulders with its straps and side profile visible",
      "totebag": "a plain canvas tote bag with two handles held at the side of the torso",
      "beltbag": "a small zip belt bag worn around the front of the waist",
      "suspenders": "a pair of suspenders over the shirt, with both shoulder straps clearly visible",
      "fingerless": "a pair of fingerless gloves on hands held near the chest",
      "pocketwatch": "a closed pocket watch on a chain held up gently by one hand",
      "armband": "a simple solid color fabric armband around the upper arm without writing",
      "lanyard": "a simple neck lanyard with a plain card holder and no writing"
    },
    pose: {
      standing: "standing straight with {poss} arms relaxed at {poss} sides",
      contrapposto: "standing in a relaxed pose, weight on one leg and a hand on {poss} hip",
      armscrossed: "standing with {poss} arms crossed", peace: "flashing a peace sign near {poss} face",
      wave: "waving with one hand raised", walking: "walking forward mid-stride", running: "running, caught mid-stride",
      sitting: "sitting upright on a chair", lookback: "looking back over {poss} shoulder",
      jump: "jumping in the air with both arms raised",
      "hands-on-hips": "standing with both hands on the hips and elbows angled out",
      "hands-behind": "standing upright with both hands clasped behind the back",
      "bow": "bowing forward from the waist, with both arms hanging down",
      "kneel": "kneeling on one knee with the other foot planted on the floor",
      "crosslegged": "sitting cross-legged on the floor with relaxed hands at the knees",
      "squat": "squatting low with both feet flat and forearms resting loosely on the knees",
      "stretch": "stretching both arms straight overhead with the hands clasped",
      "point": "standing with one arm stretched straight out to the side and the index finger pointing",
      "hand-chin": "standing with one hand gently touching the underside of the chin in thought",
      "arms-open": "standing with both arms open widely to either side and palms up",
      "dance": "dancing with one arm lifted, the opposite arm extended and one bent knee",
      "tiptoe": "standing balanced on both toes with arms held slightly apart"
    },
    background: {
      white: "The background is plain white.", simple: "The background is a simple, solid pastel color.",
      school: "The scene is set in a school classroom.", city: "The scene is set on a city street.",
      nature: "The scene is set in a lush green forest.", fantasy: "The scene is set in a sweeping fantasy landscape.",
      night: "The scene is set against a city skyline at night.",
      "studio": "The scene is set in a photography studio with a seamless backdrop and soft light.",
      "coast": "The scene is set on a beach beside a calm sea.",
      "snowfield": "The scene is set in an open snow-covered landscape.",
      "library": "The scene is set inside a library lined with bookshelves.",
      "ruins": "The scene is set among stone ruins with weathered arches.",
      "scifi": "The scene is set in a space station corridor with stars visible through its windows."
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
    var skin = ph("skin", one("skin")) || ph("speciesSkin", one("species"));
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
    var undergarments = list([
      ph("bra", one("bra")), ph("underwear", one("underwear")),
      ph("corset", one("corset")), ph("garter", one("garter"))
    ]);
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
