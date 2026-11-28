// Banco de Dados: Verbos Irregulares (204 verbos)
const VERBOS_IRREGULARES = [
  {
    "present": "abide",
    "past": "abode",
    "participle": "abode",
    "translation": "suportar"
  },
  {
    "present": "arise",
    "past": "arose",
    "participle": "arisen",
    "translation": "surgir"
  },
  {
    "present": "awake",
    "past": "awoke",
    "participle": "awoken",
    "translation": "despertar"
  },
  {
    "present": "be",
    "past": "was/were",
    "participle": "been",
    "translation": "ser/estar"
  },
  {
    "present": "bear",
    "past": "bore",
    "participle": "borne",
    "translation": "suportar"
  },
  {
    "present": "beat",
    "past": "beat",
    "participle": "beaten",
    "translation": "bater"
  },
  {
    "present": "become",
    "past": "became",
    "participle": "become",
    "translation": "tornar-se"
  },
  {
    "present": "befall",
    "past": "befell",
    "participle": "befallen",
    "translation": "acontecer"
  },
  {
    "present": "beget",
    "past": "begot",
    "participle": "begotten",
    "translation": "gerar"
  },
  {
    "present": "begin",
    "past": "began",
    "participle": "begun",
    "translation": "começar"
  },
  {
    "present": "behold",
    "past": "beheld",
    "participle": "beheld",
    "translation": "contemplar"
  },
  {
    "present": "bend",
    "past": "bent",
    "participle": "bent",
    "translation": "curvar"
  },
  {
    "present": "bereave",
    "past": "bereft",
    "participle": "bereft",
    "translation": "privar"
  },
  {
    "present": "beseech",
    "past": "besought",
    "participle": "besought",
    "translation": "implorar"
  },
  {
    "present": "beset",
    "past": "beset",
    "participle": "beset",
    "translation": "assolar"
  },
  {
    "present": "bespeak",
    "past": "bespoke",
    "participle": "bespoken",
    "translation": "encomendar"
  },
  {
    "present": "bestride",
    "past": "bestrode",
    "participle": "bestridden",
    "translation": "montar"
  },
  {
    "present": "bet",
    "past": "bet",
    "participle": "bet",
    "translation": "apostar"
  },
  {
    "present": "bid",
    "past": "bade",
    "participle": "bidden",
    "translation": "oferecer"
  },
  {
    "present": "bind",
    "past": "bound",
    "participle": "bound",
    "translation": "amarrar"
  },
  {
    "present": "bite",
    "past": "bit",
    "participle": "bitten",
    "translation": "morder"
  },
  {
    "present": "bleed",
    "past": "bled",
    "participle": "bled",
    "translation": "sangrar"
  },
  {
    "present": "blow",
    "past": "blew",
    "participle": "blown",
    "translation": "soprar"
  },
  {
    "present": "break",
    "past": "broke",
    "participle": "broken",
    "translation": "quebrar"
  },
  {
    "present": "breed",
    "past": "bred",
    "participle": "bred",
    "translation": "criar"
  },
  {
    "present": "bring",
    "past": "brought",
    "participle": "brought",
    "translation": "trazer"
  },
  {
    "present": "broadcast",
    "past": "broadcast",
    "participle": "broadcast",
    "translation": "transmitir"
  },
  {
    "present": "build",
    "past": "built",
    "participle": "built",
    "translation": "construir"
  },
  {
    "present": "burn",
    "past": "burnt",
    "participle": "burnt",
    "translation": "queimar"
  },
  {
    "present": "burst",
    "past": "burst",
    "participle": "burst",
    "translation": "estourar"
  },
  {
    "present": "buy",
    "past": "bought",
    "participle": "bought",
    "translation": "comprar"
  },
  {
    "present": "cast",
    "past": "cast",
    "participle": "cast",
    "translation": "lançar"
  },
  {
    "present": "catch",
    "past": "caught",
    "participle": "caught",
    "translation": "pegar"
  },
  {
    "present": "chide",
    "past": "chid",
    "participle": "chidden",
    "translation": "repreender"
  },
  {
    "present": "choose",
    "past": "chose",
    "participle": "chosen",
    "translation": "escolher"
  },
  {
    "present": "cleave",
    "past": "clove",
    "participle": "cloven",
    "translation": "rachar"
  },
  {
    "present": "cling",
    "past": "clung",
    "participle": "clung",
    "translation": "agarrar"
  },
  {
    "present": "clothe",
    "past": "clad",
    "participle": "clad",
    "translation": "vestir"
  },
  {
    "present": "come",
    "past": "came",
    "participle": "come",
    "translation": "vir"
  },
  {
    "present": "cost",
    "past": "cost",
    "participle": "cost",
    "translation": "custar"
  },
  {
    "present": "creep",
    "past": "crept",
    "participle": "crept",
    "translation": "rastejar"
  },
  {
    "present": "cut",
    "past": "cut",
    "participle": "cut",
    "translation": "cortar"
  },
  {
    "present": "deal",
    "past": "dealt",
    "participle": "dealt",
    "translation": "negociar"
  },
  {
    "present": "dig",
    "past": "dug",
    "participle": "dug",
    "translation": "cavar"
  },
  {
    "present": "dive",
    "past": "dove",
    "participle": "dived",
    "translation": "mergulhar"
  },
  {
    "present": "do",
    "past": "did",
    "participle": "done",
    "translation": "fazer"
  },
  {
    "present": "draw",
    "past": "drew",
    "participle": "drawn",
    "translation": "desenhar"
  },
  {
    "present": "dream",
    "past": "dreamt",
    "participle": "dreamt",
    "translation": "sonhar"
  },
  {
    "present": "drink",
    "past": "drank",
    "participle": "drunk",
    "translation": "beber"
  },
  {
    "present": "drive",
    "past": "drove",
    "participle": "driven",
    "translation": "dirigir"
  },
  {
    "present": "dwell",
    "past": "dwelt",
    "participle": "dwelt",
    "translation": "habitar"
  },
  {
    "present": "eat",
    "past": "ate",
    "participle": "eaten",
    "translation": "comer"
  },
  {
    "present": "fall",
    "past": "fell",
    "participle": "fallen",
    "translation": "cair"
  },
  {
    "present": "feed",
    "past": "fed",
    "participle": "fed",
    "translation": "alimentar"
  },
  {
    "present": "feel",
    "past": "felt",
    "participle": "felt",
    "translation": "sentir"
  },
  {
    "present": "fight",
    "past": "fought",
    "participle": "fought",
    "translation": "lutar"
  },
  {
    "present": "find",
    "past": "found",
    "participle": "found",
    "translation": "encontrar"
  },
  {
    "present": "flee",
    "past": "fled",
    "participle": "fled",
    "translation": "fugir"
  },
  {
    "present": "fling",
    "past": "flung",
    "participle": "flung",
    "translation": "arremessar"
  },
  {
    "present": "fly",
    "past": "flew",
    "participle": "flown",
    "translation": "voar"
  },
  {
    "present": "forbid",
    "past": "forbade",
    "participle": "forbidden",
    "translation": "proibir"
  },
  {
    "present": "forecast",
    "past": "forecast",
    "participle": "forecast",
    "translation": "prever"
  },
  {
    "present": "foresee",
    "past": "foresaw",
    "participle": "foreseen",
    "translation": "prever"
  },
  {
    "present": "foretell",
    "past": "foretold",
    "participle": "foretold",
    "translation": "predizer"
  },
  {
    "present": "forget",
    "past": "forgot",
    "participle": "forgotten",
    "translation": "esquecer"
  },
  {
    "present": "forgive",
    "past": "forgave",
    "participle": "forgiven",
    "translation": "perdoar"
  },
  {
    "present": "forsake",
    "past": "forsook",
    "participle": "forsaken",
    "translation": "abandonar"
  },
  {
    "present": "freeze",
    "past": "froze",
    "participle": "frozen",
    "translation": "congelar"
  },
  {
    "present": "get",
    "past": "got",
    "participle": "gotten",
    "translation": "obter"
  },
  {
    "present": "give",
    "past": "gave",
    "participle": "given",
    "translation": "dar"
  },
  {
    "present": "go",
    "past": "went",
    "participle": "gone",
    "translation": "ir"
  },
  {
    "present": "grind",
    "past": "ground",
    "participle": "ground",
    "translation": "moer"
  },
  {
    "present": "grow",
    "past": "grew",
    "participle": "grown",
    "translation": "crescer"
  },
  {
    "present": "hang",
    "past": "hung",
    "participle": "hung",
    "translation": "pendurar"
  },
  {
    "present": "have",
    "past": "had",
    "participle": "had",
    "translation": "ter"
  },
  {
    "present": "hear",
    "past": "heard",
    "participle": "heard",
    "translation": "ouvir"
  },
  {
    "present": "hide",
    "past": "hid",
    "participle": "hidden",
    "translation": "esconder"
  },
  {
    "present": "hit",
    "past": "hit",
    "participle": "hit",
    "translation": "bater"
  },
  {
    "present": "hold",
    "past": "held",
    "participle": "held",
    "translation": "segurar"
  },
  {
    "present": "hurt",
    "past": "hurt",
    "participle": "hurt",
    "translation": "machucar"
  },
  {
    "present": "interweave",
    "past": "interwove",
    "participle": "interwoven",
    "translation": "entrelaçar"
  },
  {
    "present": "keep",
    "past": "kept",
    "participle": "kept",
    "translation": "manter"
  },
  {
    "present": "kneel",
    "past": "knelt",
    "participle": "knelt",
    "translation": "ajoelhar"
  },
  {
    "present": "knit",
    "past": "knit",
    "participle": "knit",
    "translation": "tricotar"
  },
  {
    "present": "know",
    "past": "knew",
    "participle": "known",
    "translation": "saber"
  },
  {
    "present": "lay",
    "past": "laid",
    "participle": "laid",
    "translation": "colocar"
  },
  {
    "present": "lead",
    "past": "led",
    "participle": "led",
    "translation": "liderar"
  },
  {
    "present": "lean",
    "past": "leant",
    "participle": "leant",
    "translation": "inclinar"
  },
  {
    "present": "leap",
    "past": "leapt",
    "participle": "leapt",
    "translation": "saltar"
  },
  {
    "present": "learn",
    "past": "learnt",
    "participle": "learnt",
    "translation": "aprender"
  },
  {
    "present": "leave",
    "past": "left",
    "participle": "left",
    "translation": "deixar"
  },
  {
    "present": "lend",
    "past": "lent",
    "participle": "lent",
    "translation": "emprestar"
  },
  {
    "present": "let",
    "past": "let",
    "participle": "let",
    "translation": "permitir"
  },
  {
    "present": "lie",
    "past": "lay",
    "participle": "lain",
    "translation": "deitar"
  },
  {
    "present": "light",
    "past": "lit",
    "participle": "lit",
    "translation": "acender"
  },
  {
    "present": "lose",
    "past": "lost",
    "participle": "lost",
    "translation": "perder"
  },
  {
    "present": "make",
    "past": "made",
    "participle": "made",
    "translation": "fazer"
  },
  {
    "present": "mean",
    "past": "meant",
    "participle": "meant",
    "translation": "significar"
  },
  {
    "present": "meet",
    "past": "met",
    "participle": "met",
    "translation": "encontrar"
  },
  {
    "present": "mislead",
    "past": "misled",
    "participle": "misled",
    "translation": "enganar"
  },
  {
    "present": "mistake",
    "past": "mistook",
    "participle": "mistaken",
    "translation": "equivocar-se"
  },
  {
    "present": "mow",
    "past": "mowed",
    "participle": "mown",
    "translation": "cortar grama"
  },
  {
    "present": "offset",
    "past": "offset",
    "participle": "offset",
    "translation": "compensar"
  },
  {
    "present": "overcome",
    "past": "overcame",
    "participle": "overcome",
    "translation": "superar"
  },
  {
    "present": "overdo",
    "past": "overdid",
    "participle": "overdone",
    "translation": "exagerar"
  },
  {
    "present": "overhear",
    "past": "overheard",
    "participle": "overheard",
    "translation": "ouvir por acaso"
  },
  {
    "present": "oversleep",
    "past": "overslept",
    "participle": "overslept",
    "translation": "dormir demais"
  },
  {
    "present": "overtake",
    "past": "overtook",
    "participle": "overtaken",
    "translation": "ultrapassar"
  },
  {
    "present": "partake",
    "past": "partook",
    "participle": "partaken",
    "translation": "participar"
  },
  {
    "present": "pay",
    "past": "paid",
    "participle": "paid",
    "translation": "pagar"
  },
  {
    "present": "plead",
    "past": "pled",
    "participle": "pled",
    "translation": "suplicar"
  },
  {
    "present": "preset",
    "past": "preset",
    "participle": "preset",
    "translation": "predefinir"
  },
  {
    "present": "prove",
    "past": "proved",
    "participle": "proven",
    "translation": "provar"
  },
  {
    "present": "put",
    "past": "put",
    "participle": "put",
    "translation": "colocar"
  },
  {
    "present": "quit",
    "past": "quit",
    "participle": "quit",
    "translation": "desistir"
  },
  {
    "present": "read",
    "past": "read",
    "participle": "read",
    "translation": "ler"
  },
  {
    "present": "relay",
    "past": "relaid",
    "participle": "relaid",
    "translation": "retransmitir"
  },
  {
    "present": "rend",
    "past": "rent",
    "participle": "rent",
    "translation": "rasgar"
  },
  {
    "present": "rid",
    "past": "rid",
    "participle": "rid",
    "translation": "livrar"
  },
  {
    "present": "ride",
    "past": "rode",
    "participle": "ridden",
    "translation": "andar (a cavalo)"
  },
  {
    "present": "ring",
    "past": "rang",
    "participle": "rung",
    "translation": "tocar (campainha)"
  },
  {
    "present": "rise",
    "past": "rose",
    "participle": "risen",
    "translation": "erguer-se"
  },
  {
    "present": "run",
    "past": "ran",
    "participle": "run",
    "translation": "correr"
  },
  {
    "present": "saw",
    "past": "sawed",
    "participle": "sawn",
    "translation": "serrar"
  },
  {
    "present": "say",
    "past": "said",
    "participle": "said",
    "translation": "dizer"
  },
  {
    "present": "see",
    "past": "saw",
    "participle": "seen",
    "translation": "ver"
  },
  {
    "present": "seek",
    "past": "sought",
    "participle": "sought",
    "translation": "buscar"
  },
  {
    "present": "sell",
    "past": "sold",
    "participle": "sold",
    "translation": "vender"
  },
  {
    "present": "send",
    "past": "sent",
    "participle": "sent",
    "translation": "enviar"
  },
  {
    "present": "set",
    "past": "set",
    "participle": "set",
    "translation": "definir"
  },
  {
    "present": "sew",
    "past": "sewed",
    "participle": "sewn",
    "translation": "costurar"
  },
  {
    "present": "shake",
    "past": "shook",
    "participle": "shaken",
    "translation": "sacudir"
  },
  {
    "present": "shear",
    "past": "sheared",
    "participle": "shorn",
    "translation": "tosquiar"
  },
  {
    "present": "shed",
    "past": "shed",
    "participle": "shed",
    "translation": "derramar"
  },
  {
    "present": "shine",
    "past": "shone",
    "participle": "shone",
    "translation": "brilhar"
  },
  {
    "present": "shoe",
    "past": "shod",
    "participle": "shod",
    "translation": "calçar"
  },
  {
    "present": "shoot",
    "past": "shot",
    "participle": "shot",
    "translation": "atirar"
  },
  {
    "present": "show",
    "past": "showed",
    "participle": "shown",
    "translation": "mostrar"
  },
  {
    "present": "shrink",
    "past": "shrank",
    "participle": "shrunk",
    "translation": "encolher"
  },
  {
    "present": "shut",
    "past": "shut",
    "participle": "shut",
    "translation": "fechar"
  },
  {
    "present": "sing",
    "past": "sang",
    "participle": "sung",
    "translation": "cantar"
  },
  {
    "present": "sink",
    "past": "sank",
    "participle": "sunk",
    "translation": "afundar"
  },
  {
    "present": "sit",
    "past": "sat",
    "participle": "sat",
    "translation": "sentar"
  },
  {
    "present": "slay",
    "past": "slew",
    "participle": "slain",
    "translation": "matar"
  },
  {
    "present": "sleep",
    "past": "slept",
    "participle": "slept",
    "translation": "dormir"
  },
  {
    "present": "slide",
    "past": "slid",
    "participle": "slid",
    "translation": "deslizar"
  },
  {
    "present": "sling",
    "past": "slung",
    "participle": "slung",
    "translation": "lançar"
  },
  {
    "present": "slink",
    "past": "slunk",
    "participle": "slunk",
    "translation": "esgueirar"
  },
  {
    "present": "slit",
    "past": "slit",
    "participle": "slit",
    "translation": "fender"
  },
  {
    "present": "smell",
    "past": "smelt",
    "participle": "smelt",
    "translation": "cheirar"
  },
  {
    "present": "sow",
    "past": "sowed",
    "participle": "sown",
    "translation": "semear"
  },
  {
    "present": "speak",
    "past": "spoke",
    "participle": "spoken",
    "translation": "falar"
  },
  {
    "present": "speed",
    "past": "sped",
    "participle": "sped",
    "translation": "acelerar"
  },
  {
    "present": "spell",
    "past": "spelt",
    "participle": "spelt",
    "translation": "soletrar"
  },
  {
    "present": "spend",
    "past": "spent",
    "participle": "spent",
    "translation": "gastar"
  },
  {
    "present": "spill",
    "past": "spilt",
    "participle": "spilt",
    "translation": "derramar"
  },
  {
    "present": "spin",
    "past": "spun",
    "participle": "spun",
    "translation": "girar"
  },
  {
    "present": "spit",
    "past": "spat",
    "participle": "spat",
    "translation": "cuspir"
  },
  {
    "present": "split",
    "past": "split",
    "participle": "split",
    "translation": "dividir"
  },
  {
    "present": "spoil",
    "past": "spoilt",
    "participle": "spoilt",
    "translation": "estragar"
  },
  {
    "present": "spread",
    "past": "spread",
    "participle": "spread",
    "translation": "espalhar"
  },
  {
    "present": "spring",
    "past": "sprang",
    "participle": "sprung",
    "translation": "saltar"
  },
  {
    "present": "stand",
    "past": "stood",
    "participle": "stood",
    "translation": "ficar de pé"
  },
  {
    "present": "steal",
    "past": "stole",
    "participle": "stolen",
    "translation": "roubar"
  },
  {
    "present": "stick",
    "past": "stuck",
    "participle": "stuck",
    "translation": "grudar"
  },
  {
    "present": "sting",
    "past": "stung",
    "participle": "stung",
    "translation": "picar"
  },
  {
    "present": "stink",
    "past": "stank",
    "participle": "stunk",
    "translation": "feder"
  },
  {
    "present": "stride",
    "past": "strode",
    "participle": "stridden",
    "translation": "andar a passos largos"
  },
  {
    "present": "strike",
    "past": "struck",
    "participle": "struck",
    "translation": "bater (greve)"
  },
  {
    "present": "string",
    "past": "strung",
    "participle": "strung",
    "translation": "amarrar"
  },
  {
    "present": "strive",
    "past": "strove",
    "participle": "striven",
    "translation": "esforçar-se"
  },
  {
    "present": "sublet",
    "past": "sublet",
    "participle": "sublet",
    "translation": "sublocar"
  },
  {
    "present": "swear",
    "past": "swore",
    "participle": "sworn",
    "translation": "jurar"
  },
  {
    "present": "sweat",
    "past": "sweat",
    "participle": "sweat",
    "translation": "suar"
  },
  {
    "present": "sweep",
    "past": "swept",
    "participle": "swept",
    "translation": "varrer"
  },
  {
    "present": "swell",
    "past": "swelled",
    "participle": "swollen",
    "translation": "inchar"
  },
  {
    "present": "swim",
    "past": "swam",
    "participle": "swum",
    "translation": "nadar"
  },
  {
    "present": "swing",
    "past": "swung",
    "participle": "swung",
    "translation": "balançar"
  },
  {
    "present": "take",
    "past": "took",
    "participle": "taken",
    "translation": "pegar"
  },
  {
    "present": "teach",
    "past": "taught",
    "participle": "taught",
    "translation": "ensinar"
  },
  {
    "present": "tear",
    "past": "tore",
    "participle": "torn",
    "translation": "rasgar"
  },
  {
    "present": "tell",
    "past": "told",
    "participle": "told",
    "translation": "contar"
  },
  {
    "present": "think",
    "past": "thought",
    "participle": "thought",
    "translation": "pensar"
  },
  {
    "present": "thrive",
    "past": "throve",
    "participle": "thriven",
    "translation": "prosperar"
  },
  {
    "present": "throw",
    "past": "threw",
    "participle": "thrown",
    "translation": "jogar"
  },
  {
    "present": "thrust",
    "past": "thrust",
    "participle": "thrust",
    "translation": "empurrar"
  },
  {
    "present": "tread",
    "past": "trod",
    "participle": "trodden",
    "translation": "pisar"
  },
  {
    "present": "undergo",
    "past": "underwent",
    "participle": "undergone",
    "translation": "passar por"
  },
  {
    "present": "understand",
    "past": "understood",
    "participle": "understood",
    "translation": "entender"
  },
  {
    "present": "undertake",
    "past": "undertook",
    "participle": "undertaken",
    "translation": "empreender"
  },
  {
    "present": "upset",
    "past": "upset",
    "participle": "upset",
    "translation": "perturbar"
  },
  {
    "present": "wake",
    "past": "woke",
    "participle": "woken",
    "translation": "acordar"
  },
  {
    "present": "wear",
    "past": "wore",
    "participle": "worn",
    "translation": "vestir"
  },
  {
    "present": "weave",
    "past": "wove",
    "participle": "woven",
    "translation": "tecer"
  },
  {
    "present": "wed",
    "past": "wed",
    "participle": "wed",
    "translation": "casar"
  },
  {
    "present": "weep",
    "past": "wept",
    "participle": "wept",
    "translation": "chorar"
  },
  {
    "present": "wet",
    "past": "wet",
    "participle": "wet",
    "translation": "molhar"
  },
  {
    "present": "win",
    "past": "won",
    "participle": "won",
    "translation": "ganhar"
  },
  {
    "present": "wind",
    "past": "wound",
    "participle": "wound",
    "translation": "enrolar"
  },
  {
    "present": "withdraw",
    "past": "withdrew",
    "participle": "withdrawn",
    "translation": "retirar"
  },
  {
    "present": "withhold",
    "past": "withheld",
    "participle": "withheld",
    "translation": "reter"
  },
  {
    "present": "withstand",
    "past": "withstood",
    "participle": "withstood",
    "translation": "resistir"
  },
  {
    "present": "wring",
    "past": "wrung",
    "participle": "wrung",
    "translation": "torcer"
  },
  {
    "present": "write",
    "past": "wrote",
    "participle": "written",
    "translation": "escrever"
  }
];
