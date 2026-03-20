const recipes = [
    {
      id: "chabushi",
      title: "茶節（ちゃぶし）",
      course: "汁物",
      difficulty: "最初に作る",
      sourceType: "公式",
      region: "薩摩半島南部",
      cost: "かなり安い",
      time: "5分",
      summary: "麦みそ・かつお節・熱い緑茶だけで作れる、鹿児島の超入門郷土料理。",
      story: "薩摩半島南部に伝わる郷土料理で、疲労回復や二日酔いのときにも県内で広く飲まれてきた一杯です。",
      ingredients: [
        "麦みそ 10g",
        "緑茶 100〜150cc",
        "かつお節 ひとつかみ（または小分け1袋）",
        "好みで生姜・刻みねぎ"
      ],
      steps: [
        "湯のみまたは小碗に麦みそとかつお節を入れる。",
        "熱い緑茶を注いでよく混ぜる。",
        "少し置いてだしを出し、好みで生姜やねぎを加える。"
      ],
      tips: [
        "忙しい朝や夜食に向く。",
        "まずはこの料理から始めると鹿児島の味の入口をつかみやすい。"
      ],
      tags: ["簡単", "節約", "汁物", "麦みそ", "お茶"],
      videoId: "D5GuS1O1lPU",
      youtubeQuery: "茶節 鹿児島 郷土料理",
      videoLabel: "参考動画",
      recipeUrl: "https://www.kagoshima-shoku.com/kyoudo/5011",
      videoUrl: "https://www.youtube.com/watch?v=D5GuS1O1lPU",
      siteLinks: [
        { label: "公式レシピ", url: "https://www.kagoshima-shoku.com/kyoudo/5011" },
        { label: "参考動画", url: "https://www.youtube.com/watch?v=D5GuS1O1lPU" },
        { label: "鹿児島の郷土料理一覧", url: "https://www.kagoshima-shoku.com/kyoudo" }
      ]
    },
    {
      id: "gane",
      title: "がね",
      course: "野菜・揚げ物",
      difficulty: "最初に作る",
      sourceType: "霧島食育研究会",
      region: "鹿児島県全域",
      cost: "安い",
      time: "25分",
      summary: "さつまいも中心で作る、甘めの鹿児島風かき揚げ。冷めてもおいしい。",
      story: "『がね』は鹿児島弁で『かに』。細長くまとめて揚げた形が、かにに見えることから名付けられています。",
      ingredients: [
        "さつまいも 200g",
        "人参 50g",
        "にら 30g",
        "小麦粉 100g",
        "もち米粉 50g",
        "砂糖 40g",
        "卵 1個",
        "うす口醤油 大さじ1と1/2"
      ],
      steps: [
        "さつまいも・人参・にらを細長く切る。",
        "具材と衣の材料を混ぜ、水でまとまり具合を調整する。",
        "170℃の油で、かにの足のような横長に整えて揚げる。",
        "全体がきつね色になったら取り出して油を切る。"
      ],
      tips: [
        "甘みをしっかり効かせると、冷めてもおいしい。",
        "おかずにもおやつにも寄せられる万能枠。"
      ],
      tags: ["節約", "さつまいも", "揚げ物", "定番", "甘め"],
      videoId: "6yl2T_fRQqs",
      youtubeQuery: "がね 鹿児島 郷土料理",
      videoLabel: "はじめての郷土料理",
      recipeUrl: "https://kirisyoku.com/recipe/4391.html",
      videoUrl: "https://www.youtube.com/watch?v=6yl2T_fRQqs",
      siteLinks: [
        { label: "霧島食育研究会レシピ", url: "https://kirisyoku.com/recipe/4391.html" },
        { label: "動画ページ", url: "https://kirisyoku.com/recipe/movie-local-cuisine.html" },
        { label: "YouTube", url: "https://www.youtube.com/watch?v=6yl2T_fRQqs" }
      ]
    },
    {
      id: "butamiso",
      title: "豚みそ",
      course: "常備菜",
      difficulty: "最初に作る",
      sourceType: "霧島食育研究会",
      region: "鹿児島県全域",
      cost: "安い",
      time: "30分",
      summary: "ご飯のお供として強い、甘めの味噌おかず。作り置きにも向く。",
      story: "鹿児島では最も好まれているみそ料理の一つ。ご飯だけでなく、おにぎりや炒め物の調味料にも使えます。",
      ingredients: [
        "豚もも肉 150g",
        "生椎茸 4枚",
        "ごぼう 50g",
        "生姜 10g",
        "ごま油 大さじ1",
        "麦みそ 250g",
        "本みりん 大さじ3",
        "砂糖 150g",
        "白ごま 大さじ2"
      ],
      steps: [
        "豚肉・椎茸・ごぼう・生姜をみじん切りにする。",
        "ごま油で生姜を炒めて香りを出す。",
        "豚肉、椎茸、ごぼうを加え、本みりん・砂糖・麦みそを順に入れて弱火で練る。",
        "とろりとしたら白ごまと一味を加えて仕上げる。"
      ],
      tips: [
        "ご飯、おにぎり、豆腐、野菜炒めに流用しやすい。",
        "量産枠の中でも生活コスパが高い。"
      ],
      tags: ["作り置き", "麦みそ", "ご飯のお供", "節約", "常備菜"],
      videoId: "SPqZBXTrMvk",
      youtubeQuery: "豚みそ 鹿児島 郷土料理",
      videoLabel: "はじめての郷土料理",
      recipeUrl: "https://kirisyoku.com/recipe/2062.html",
      videoUrl: "https://www.youtube.com/watch?v=SPqZBXTrMvk",
      siteLinks: [
        { label: "霧島食育研究会レシピ", url: "https://kirisyoku.com/recipe/2062.html" },
        { label: "動画ページ", url: "https://kirisyoku.com/recipe/movie-local-cuisine.html" },
        { label: "YouTube", url: "https://www.youtube.com/watch?v=SPqZBXTrMvk" }
      ]
    },
    {
      id: "tonjiru",
      title: "豚汁",
      course: "汁物",
      difficulty: "最初に作る",
      sourceType: "霧島食育研究会",
      region: "鹿児島県全域",
      cost: "安い",
      time: "35分",
      summary: "豚肉と野菜をたっぷり使う、体が温まる鹿児島の定番汁。",
      story: "大根や人参、じゃがいもなど多くの野菜と生姜を煮るため、香りもよく、食卓の主力になりやすい汁物です。",
      ingredients: [
        "大根 200g",
        "豚バラ肉薄切り 150g",
        "じゃがいも 100g",
        "人参 50g",
        "ごぼう 50g",
        "こんにゃく 50g",
        "厚揚げ 50g",
        "麦みそ 60g",
        "生姜 10g"
      ],
      steps: [
        "かつおだしを取る。",
        "野菜と豚肉を食べやすく切る。",
        "鍋で豚肉を炒め、野菜とこんにゃくを加えて油を回す。",
        "だしで煮て、大根が柔らかくなったら厚揚げと麦みそ、酒を加える。",
        "仕上げに生姜と小ねぎをのせる。"
      ],
      tips: [
        "豚肉は炒めてから煮ると香りがよくなる。",
        "一品で満足感が出やすく、平日向け。"
      ],
      tags: ["汁物", "野菜たっぷり", "平日向け", "麦みそ", "温まる"],
      videoId: "QlzMpG6tB8Q",
      youtubeQuery: "豚汁 鹿児島 郷土料理",
      videoLabel: "はじめての郷土料理",
      recipeUrl: "https://kirisyoku.com/recipe/8427.html",
      videoUrl: "https://www.youtube.com/watch?v=QlzMpG6tB8Q",
      siteLinks: [
        { label: "霧島食育研究会レシピ", url: "https://kirisyoku.com/recipe/8427.html" },
        { label: "動画ページ", url: "https://kirisyoku.com/recipe/movie-local-cuisine.html" },
        { label: "YouTube", url: "https://www.youtube.com/watch?v=QlzMpG6tB8Q" }
      ]
    },
    {
      id: "nettabo",
      title: "ねったぼ",
      course: "お菓子",
      difficulty: "最初に作る",
      sourceType: "霧島食育研究会",
      region: "鹿児島県全域",
      cost: "安い",
      time: "20分",
      summary: "さつまいもと餅で作る鹿児島の郷土菓子。少量でも作りやすい。",
      story: "年末のもちつきの最後に残した餅で作られてきたおやつで、蒸したさつまいもを加えてしっかり練るのが特徴です。",
      ingredients: [
        "さつまいも",
        "餅",
        "きな粉",
        "砂糖または黒糖",
        "塩 少々"
      ],
      steps: [
        "さつまいもを加熱して柔らかくする。",
        "餅を温めて柔らかくし、さつまいもと一緒に練る。",
        "食べやすい大きさに丸める。",
        "きな粉と砂糖をたっぷりまぶす。"
      ],
      tips: [
        "最初は少量で試すと失敗しにくい。",
        "おやつ枠として継続しやすい。"
      ],
      tags: ["お菓子", "さつまいも", "餅", "節約", "おやつ"],
      videoId: "LjzcFEvOSR8",
      youtubeQuery: "ねったぼ 鹿児島 郷土料理",
      videoLabel: "できたよ！おうちごはん",
      recipeUrl: "https://kirisyoku.com/recipe/movie-ochigohan.html",
      videoUrl: "https://www.youtube.com/watch?v=LjzcFEvOSR8",
      siteLinks: [
        { label: "動画で学べるページ", url: "https://kirisyoku.com/recipe/movie-ochigohan.html" },
        { label: "YouTube", url: "https://www.youtube.com/watch?v=LjzcFEvOSR8" },
        { label: "関連検索（霧島食育研究会）", url: "https://kirisyoku.com/recipe" }
      ]
    },
    {
      id: "fukuregashi",
      title: "ふくれ菓子",
      course: "お菓子",
      difficulty: "最初に作る",
      sourceType: "霧島食育研究会",
      region: "鹿児島県全域 / 奄美",
      cost: "安い",
      time: "30分",
      summary: "黒糖の香りが立つ、蒸して作る鹿児島の郷土菓子。",
      story: "鹿児島の代表的な黒糖菓子の一つで、重曹と酢でふっくら蒸し上げるのがポイントです。",
      ingredients: [
        "小麦粉 120g",
        "重曹 小さじ1",
        "ココアパウダー 大さじ1",
        "卵 1個",
        "粉黒糖 140g",
        "酢 小さじ1",
        "はちみつ 大さじ1/2",
        "水 80cc"
      ],
      steps: [
        "粉類を合わせてふるう。",
        "卵、粉黒糖、酢、はちみつ、水を混ぜて生地を作る。",
        "カップに7分目まで流し入れる。",
        "強火で10〜15分蒸す。"
      ],
      tips: [
        "黒糖の香りを楽しむおやつ枠。",
        "蒸し時間は強火を保つとふっくらしやすい。"
      ],
      tags: ["お菓子", "黒糖", "蒸し菓子", "おやつ", "郷土菓子"],
      videoId: "vzZU41eEXNY",
      youtubeQuery: "ふくれ菓子 鹿児島 郷土料理",
      videoLabel: "はじめての郷土料理",
      recipeUrl: "https://kirisyoku.com/recipe/5129.html",
      videoUrl: "https://www.youtube.com/watch?v=vzZU41eEXNY",
      siteLinks: [
        { label: "霧島食育研究会レシピ", url: "https://kirisyoku.com/recipe/5129.html" },
        { label: "動画ページ", url: "https://kirisyoku.com/recipe/movie-local-cuisine.html" },
        { label: "YouTube", url: "https://www.youtube.com/watch?v=vzZU41eEXNY" }
      ]
    },
    {
      id: "tsukeage",
      title: "つけあげ",
      course: "魚介のおかず",
      difficulty: "週末にじっくり",
      sourceType: "霧島食育研究会",
      region: "鹿児島県全域",
      cost: "中くらい",
      time: "35分",
      summary: "鹿児島の定番さつまあげ。魚のすり身を丸めて揚げる。",
      story: "鹿児島では『さつまあげ』より『つけあげ』の呼び名が根強い料理。家庭ではチーズやニラなどのアレンジもできます。",
      ingredients: [
        "魚のすり身",
        "好みでチーズ・しそ",
        "好みで人参・さつまいも・ニラ",
        "揚げ油"
      ],
      steps: [
        "すり身をボウルに出し、6等分ほどに分ける。",
        "手に油をつけて小判型に成形する。",
        "160℃の油で時々返しながら、ふくらんで薄いきつね色になるまで揚げる。"
      ],
      tips: [
        "すり身に豆腐を混ぜるとふわっとしやすい。",
        "まずはプレーンで作り、慣れたら具入りに広げるとよい。"
      ],
      tags: ["魚介", "揚げ物", "さつまあげ", "週末", "定番"],
      videoId: "FvroH646Z6Q",
      youtubeQuery: "つけあげ 鹿児島 郷土料理",
      videoLabel: "はじめての郷土料理",
      recipeUrl: "https://kirisyoku.com/recipe/6886.html",
      videoUrl: "https://www.youtube.com/watch?v=FvroH646Z6Q",
      siteLinks: [
        { label: "霧島食育研究会レシピ", url: "https://kirisyoku.com/recipe/6886.html" },
        { label: "動画ページ", url: "https://kirisyoku.com/recipe/movie-local-cuisine.html" },
        { label: "YouTube", url: "https://www.youtube.com/watch?v=FvroH646Z6Q" }
      ]
    },
    {
      id: "satsumasumoji",
      title: "さつますもじ",
      course: "ご飯もの",
      difficulty: "週末にじっくり",
      sourceType: "霧島食育研究会",
      region: "鹿児島県全域",
      cost: "中くらい",
      time: "55分",
      summary: "甘めの味付けが特徴の鹿児島版ちらし寿司。祝いの日にも向く。",
      story: "『すもじ』は『ちらし寿司』の意味。鹿児島ではすし飯も具材もやや甘めで、地酒を混ぜるとより深い味わいになります。",
      ingredients: [
        "米 3合",
        "酢・砂糖・塩で作る合わせ酢",
        "干椎茸・乾燥きくらげ",
        "鶏もも肉・人参・ごぼう・茹でたけのこ・さつま揚げ",
        "卵 3個",
        "かまぼこ・絹さや・木の芽"
      ],
      steps: [
        "米を炊き、合わせ酢を準備する。",
        "椎茸やきくらげ、鶏肉と野菜をそれぞれ甘辛く煮る。",
        "錦糸卵を作り、かまぼこや絹さやを準備する。",
        "ご飯に合わせ酢を混ぜ、具材と地酒を加えながら切るように混ぜる。",
        "錦糸卵や飾りをのせて仕上げる。"
      ],
      tips: [
        "行事食としても使える華やか枠。",
        "最初は具材を少し絞って簡略版にしてもよい。"
      ],
      tags: ["ちらし寿司", "ご飯もの", "行事食", "華やか", "週末"],
      videoId: "LCZZ9AWcp9o",
      youtubeQuery: "さつますもじ 鹿児島 郷土料理",
      videoLabel: "紹介動画",
      recipeUrl: "https://kirisyoku.com/recipe/8185.html",
      videoUrl: "https://www.youtube.com/watch?v=LCZZ9AWcp9o",
      siteLinks: [
        { label: "霧島食育研究会レシピ", url: "https://kirisyoku.com/recipe/8185.html" },
        { label: "YouTube", url: "https://www.youtube.com/watch?v=LCZZ9AWcp9o" },
        { label: "かごしまの味（概要）", url: "https://www.kagoshima-shoku.com/kagoshimanoaji" }
      ]
    },
    {
      id: "keihan",
      title: "鶏飯（けいはん）",
      course: "ご飯もの",
      difficulty: "週末にじっくり",
      sourceType: "公式",
      region: "奄美",
      cost: "中くらい",
      time: "60分",
      summary: "具材をご飯にのせ、鶏スープをたっぷりかけて食べる奄美の代表料理。",
      story: "奄美のもてなし料理として知られ、鶏肉や錦糸卵、しいたけなどを整えて美しく盛るのが魅力です。",
      ingredients: [
        "米",
        "鶏がら・鶏ささ身・しょうが",
        "干しいたけ",
        "卵",
        "さやいんげん",
        "葉ねぎ・のり・みかんの皮",
        "パパイヤ漬け（または大根漬け）"
      ],
      steps: [
        "米を炊く。",
        "鶏がらとしょうがで1時間ほどスープを取り、ささ身をゆでる。",
        "ささ身を裂き、しいたけを煮含め、錦糸卵を作る。",
        "具材をきれいに盛り、ご飯にのせてスープをかける。"
      ],
      tips: [
        "最初は具材数を少し減らした家庭版でもよい。",
        "食卓の満足度が高い休日料理。"
      ],
      tags: ["奄美", "ご飯もの", "おもてなし", "鶏", "スープ"],
      videoId: "5KhGIjC5c2o",
      youtubeQuery: "鶏飯 奄美 鹿児島 郷土料理",
      videoLabel: "できたよ！おうちごはん",
      recipeUrl: "https://www.kagoshima-shoku.com/kyoudo/755",
      videoUrl: "https://www.youtube.com/watch?v=5KhGIjC5c2o",
      siteLinks: [
        { label: "公式レシピ", url: "https://www.kagoshima-shoku.com/kyoudo/755" },
        { label: "YouTube", url: "https://www.youtube.com/watch?v=5KhGIjC5c2o" },
        { label: "動画で学べるページ", url: "https://kirisyoku.com/recipe/movie-ochigohan.html" }
      ]
    },
    {
      id: "satsumajiru",
      title: "さつま汁",
      course: "汁物",
      difficulty: "週末にじっくり",
      sourceType: "公式",
      region: "鹿児島県全域",
      cost: "中くらい",
      time: "40分",
      summary: "鶏肉とたっぷりの根菜を煮込む、鹿児島らしい具だくさん味噌汁。",
      story: "鶏肉が入った具だくさんみそ汁で、闘鶏で負けた鶏を使ったのが始まりと伝えられています。",
      ingredients: [
        "鶏肉",
        "乾しいたけ",
        "こんにゃく",
        "ごぼう",
        "にんじん",
        "大根",
        "さといも",
        "生揚げ",
        "みそ"
      ],
      steps: [
        "乾しいたけを戻し、戻し汁はだしに使う。",
        "鶏肉としいたけを炒める。",
        "ごぼう、にんじん、大根、こんにゃくを順に加えて炒める。",
        "だし汁とさといも、生揚げを加えて煮る。",
        "みそで味を整え、最後にねぎを入れる。"
      ],
      tips: [
        "具材は多いが構成は素直で、休日に作ると学びやすい。",
        "鶏の旨みが前に出る鹿児島らしい汁物。"
      ],
      tags: ["汁物", "鶏肉", "根菜", "郷土料理", "味噌"],
      videoId: "hbPXoegNFNk",
      youtubeQuery: "さつま汁 鹿児島 郷土料理",
      videoLabel: "公式動画",
      recipeUrl: "https://www.kagoshima-shoku.com/kyoudo/758",
      videoUrl: "https://www.youtube.com/watch?v=hbPXoegNFNk",
      siteLinks: [
        { label: "公式レシピ", url: "https://www.kagoshima-shoku.com/kyoudo/758" },
        { label: "YouTube", url: "https://www.youtube.com/watch?v=hbPXoegNFNk" },
        { label: "かごしまの味（概要）", url: "https://www.kagoshima-shoku.com/kagoshimanoaji" }
      ]
    },
    {
      id: "tonkotsu",
      title: "豚骨（とんこつ）",
      course: "肉のおかず",
      difficulty: "週末にじっくり",
      sourceType: "公式",
      region: "鹿児島県全域",
      cost: "中くらい",
      time: "2時間半",
      summary: "骨付き豚肉を焼酎・味噌・黒砂糖でじっくり煮込む鹿児島の豪快料理。",
      story: "豚の骨付き肉と大根、こんにゃくを長時間煮込む、鹿児島らしいコク深い煮込みです。",
      ingredients: [
        "豚骨（骨付き豚肉）",
        "大根",
        "にんじん",
        "こんにゃく",
        "しょうが",
        "焼酎",
        "黒砂糖",
        "みそ"
      ],
      steps: [
        "豚骨を炒めて表面に焦げ目を付け、焼酎をかけてアルコールを飛ばす。",
        "水を加えてアクを取りながら1時間ほど煮る。",
        "大根とにんじんを加えてさらに煮る。",
        "こんにゃく、しょうが、黒砂糖、みそを加え、味を見ながら煮込む。",
        "仕上げに残りのみそで味を整え、針しょうがや小ねぎをのせる。"
      ],
      tips: [
        "平日向けではなく、休日にじっくり作る料理。",
        "作ってみると鹿児島の焼酎文化と相性の良さも見えてくる。"
      ],
      tags: ["煮込み", "豚肉", "焼酎", "味噌", "週末"],
      videoId: "quIA6dipJuQ",
      youtubeQuery: "豚骨 鹿児島 郷土料理",
      videoLabel: "参考動画",
      recipeUrl: "https://www.kagoshima-shoku.com/kyoudo/753",
      videoUrl: "https://www.youtube.com/watch?v=quIA6dipJuQ",
      siteLinks: [
        { label: "公式レシピ", url: "https://www.kagoshima-shoku.com/kyoudo/753" },
        { label: "YouTube", url: "https://www.youtube.com/watch?v=quIA6dipJuQ" },
        { label: "かごしまの郷土料理一覧", url: "https://www.kagoshima-shoku.com/kyoudo" }
      ]
    },
    {
      id: "karaimogohan",
      title: "からいもごはん",
      course: "ご飯もの",
      difficulty: "最初に作る",
      sourceType: "公的資料",
      region: "鹿児島県全域",
      cost: "かなり安い",
      time: "10分 + 炊飯",
      summary: "さつまいもの甘みをそのまま楽しむ、鹿児島らしい炊き込みご飯。",
      story: "『からいも』は鹿児島でのさつまいもの呼び方。ほくほくした甘みとごはんの相性がよく、日常に入れやすい主食です。",
      ingredients: [
        "米",
        "さつまいも（からいも）",
        "塩 少々",
        "必要ならごま"
      ],
      steps: [
        "米を研いで通常の水加減にする。",
        "さつまいもを食べやすい大きさに切る。",
        "塩少々と一緒に炊飯器で炊く。",
        "炊き上がったらさっくり混ぜる。"
      ],
      tips: [
        "材料が少なく失敗しにくい。",
        "さつま汁と合わせると鹿児島らしい献立になる。"
      ],
      tags: ["ご飯もの", "さつまいも", "節約", "炊飯器", "入門"],
      videoId: "44aNq_cCaF8",
      youtubeQuery: "からいもごはん 鹿児島 郷土料理",
      videoLabel: "参考動画",
      recipeUrl: "https://www.maff.go.jp/j/keikaku/syokubunka/k_ryouri/search_menu/menu/karaimogohan_kagoshima.html",
      videoUrl: "https://www.youtube.com/watch?v=44aNq_cCaF8",
      siteLinks: [
        { label: "農水省 うちの郷土料理", url: "https://www.maff.go.jp/j/keikaku/syokubunka/k_ryouri/search_menu/menu/karaimogohan_kagoshima.html" },
        { label: "かごしまの味（概要）", url: "https://www.kagoshima-shoku.com/kagoshimanoaji" },
        { label: "参考動画", url: "https://www.youtube.com/watch?v=44aNq_cCaF8" }
      ]
    }
  ];
  
  const extraRecipeEntries = [
    { title: "大根と豚肉の旨煮", recipeUrl: "https://kirisyoku.com/recipe/9443.html" },
    { title: "いっかけ", recipeUrl: "https://kirisyoku.com/recipe/9184.html" },
    { title: "黒糖かりんとう", recipeUrl: "https://kirisyoku.com/recipe/8962.html" },
    { title: "梅干しと落花生の冷や汁", recipeUrl: "https://kirisyoku.com/recipe/8747.html" },
    { title: "豚汁", recipeUrl: "https://kirisyoku.com/recipe/8427.html" },
    { title: "干し柿のおはぎ", recipeUrl: "https://kirisyoku.com/recipe/8373.html" },
    { title: "父の作った弁当（昭和20年代）", recipeUrl: "https://kirisyoku.com/recipe/8391.html" },
    { title: "ずし", recipeUrl: "https://kirisyoku.com/recipe/8387.html" },
    { title: "くっかけ", recipeUrl: "https://kirisyoku.com/recipe/8384.html" },
    { title: "さつま芋のつるのきんぴら", recipeUrl: "https://kirisyoku.com/recipe/8370.html" },
    { title: "あおさ入り黒糖揚げ菓子", recipeUrl: "https://kirisyoku.com/recipe/8226.html" },
    { title: "あおさと小えびのてんぷら", recipeUrl: "https://kirisyoku.com/recipe/8229.html" },
    { title: "さつますもじ", recipeUrl: "https://kirisyoku.com/recipe/8185.html" },
    { title: "水炊き", recipeUrl: "https://kirisyoku.com/recipe/7985.html" },
    { title: "レンコン団子の鍋", recipeUrl: "https://kirisyoku.com/recipe/7988.html" },
    { title: "おでん", recipeUrl: "https://kirisyoku.com/recipe/7820.html" },
    { title: "ゆず胡椒", recipeUrl: "https://kirisyoku.com/recipe/7828.html" },
    { title: "とうぃ汁", recipeUrl: "https://kirisyoku.com/recipe/7551.html" },
    { title: "トイモガラときくらげのごま酢あえ", recipeUrl: "https://kirisyoku.com/recipe/7506.html" },
    { title: "モーウイの即席漬け", recipeUrl: "https://kirisyoku.com/recipe/7345.html" },
  
    { title: "ミニトマトのシロップ漬け", recipeUrl: "https://kirisyoku.com/recipe/7341.html" },
    { title: "あゆの甘露煮", recipeUrl: "https://kirisyoku.com/recipe/7295.html" },
    { title: "鶏レバーと砂ずりのみそ炒め", recipeUrl: "https://kirisyoku.com/recipe/7087.html" },
    { title: "つわとタケノコの煮しめ", recipeUrl: "https://kirisyoku.com/recipe/6985.html" },
    { title: "つけあげ", recipeUrl: "https://kirisyoku.com/recipe/6886.html" },
    { title: "たこと菜花の黄身酢かけ", recipeUrl: "https://kirisyoku.com/recipe/6824.html" },
    { title: "春菊の白和え", recipeUrl: "https://kirisyoku.com/recipe/6584.html" },
    { title: "たまごおにぎり・豚みそ", recipeUrl: "https://kirisyoku.com/recipe/6313.html" },
    { title: "サバのつみれ入りみそ汁", recipeUrl: "https://kirisyoku.com/recipe/6510.html" },
    { title: "しんこだんご", recipeUrl: "https://kirisyoku.com/recipe/6433.html" },
    { title: "生シイタケのみそ焼き", recipeUrl: "https://kirisyoku.com/recipe/6200.html" },
    { title: "ツキヒガイの醤油焼き", recipeUrl: "https://kirisyoku.com/recipe/6203.html" },
    { title: "手羽先のつけ焼き", recipeUrl: "https://kirisyoku.com/recipe/6188.html" },
    { title: "まぐろとろろ", recipeUrl: "https://kirisyoku.com/recipe/6196.html" },
    { title: "白ナスの田楽", recipeUrl: "https://kirisyoku.com/recipe/6139.html" },
    { title: "スイカのきらきらゼリー", recipeUrl: "https://kirisyoku.com/recipe/6097.html" },
    { title: "かつおみそ", recipeUrl: "https://kirisyoku.com/recipe/6090.html" },
    { title: "ニガウリと豆腐のみそ炒め", recipeUrl: "https://kirisyoku.com/recipe/6083.html" },
    { title: "めんつゆ", recipeUrl: "https://kirisyoku.com/recipe/5979.html" },
    { title: "イサキの煮つけ", recipeUrl: "https://kirisyoku.com/recipe/5797.html" },
  
    { title: "ラッキョウの酢味噌和え", recipeUrl: "https://kirisyoku.com/recipe/5559.html" },
    { title: "酢ラッキョウ", recipeUrl: "https://kirisyoku.com/recipe/5562.html" },
    { title: "大名竹とサバ缶の煮物", recipeUrl: "https://kirisyoku.com/recipe/5554.html" },
    { title: "けせん団子", recipeUrl: "https://kirisyoku.com/recipe/5536.html" },
    { title: "カツオの角煮", recipeUrl: "https://kirisyoku.com/recipe/5532.html" },
    { title: "コサンダケの卵とじ", recipeUrl: "https://kirisyoku.com/recipe/4241.html" },
    { title: "筍とサバ缶の煮物", recipeUrl: "https://kirisyoku.com/recipe/5315.html" },
    { title: "シイタケ寿司", recipeUrl: "https://kirisyoku.com/recipe/5232.html" },
    { title: "ココアふくれ菓子", recipeUrl: "https://kirisyoku.com/recipe/5129.html" },
    { title: "桜島大根と豚軟骨の味噌煮", recipeUrl: "https://kirisyoku.com/recipe/5067.html" },
    { title: "水イカのマダ汁", recipeUrl: "https://kirisyoku.com/recipe/4845.html" },
    { title: "むかごごはん", recipeUrl: "https://kirisyoku.com/recipe/4783.html" },
    { title: "むかごのかき揚げ", recipeUrl: "https://kirisyoku.com/recipe/4780.html" },
    { title: "しんこ団子", recipeUrl: "https://kirisyoku.com/recipe/4747.html" },
    { title: "ハヤトウリの佃煮", recipeUrl: "https://kirisyoku.com/recipe/4742.html" },
    { title: "つあんつあん", recipeUrl: "https://kirisyoku.com/recipe/4723.html" },
    { title: "里芋のとも和え", recipeUrl: "https://kirisyoku.com/recipe/4711.html" },
    { title: "栗おはぎ", recipeUrl: "https://kirisyoku.com/recipe/4705.html" },
    { title: "赤貝とこんにゃくの炒め煮", recipeUrl: "https://kirisyoku.com/recipe/4687.html" },
    { title: "かつおのごま漬け", recipeUrl: "https://kirisyoku.com/recipe/4653.html" },
  
    { title: "干しきゅうりの漬物", recipeUrl: "https://kirisyoku.com/recipe/4650.html" },
    { title: "枝豆と梅干しの混ぜご飯", recipeUrl: "https://kirisyoku.com/recipe/4593.html" },
    { title: "冬瓜（とうがん）のみそ汁", recipeUrl: "https://kirisyoku.com/recipe/4590.html" },
    { title: "かぼちゃのそぼろ煮", recipeUrl: "https://kirisyoku.com/recipe/4517.html" },
    { title: "あゆめし", recipeUrl: "https://kirisyoku.com/recipe/4461.html" },
    { title: "みょうがの甘酢漬け", recipeUrl: "https://kirisyoku.com/recipe/4470.html" },
    { title: "がね", recipeUrl: "https://kirisyoku.com/recipe/4391.html" },
    { title: "鶏そぼろ丼", recipeUrl: "https://kirisyoku.com/recipe/4163.html" },
    { title: "田舎風コロッケ", recipeUrl: "https://kirisyoku.com/recipe/4157.html" },
    { title: "ひじきご飯", recipeUrl: "https://kirisyoku.com/recipe/4113.html" },
    { title: "カンパチの漬け丼", recipeUrl: "https://kirisyoku.com/recipe/4106.html" },
    { title: "たけのことわかめの酢味噌かけ", recipeUrl: "https://kirisyoku.com/recipe/4013.html" },
    { title: "たけのこご飯", recipeUrl: "https://kirisyoku.com/recipe/4010.html" },
    { title: "椎茸のえびしんじょ揚げ", recipeUrl: "https://kirisyoku.com/recipe/3926.html" },
    { title: "大根の巻き漬け", recipeUrl: "https://kirisyoku.com/recipe/3779.html" },
    { title: "おとしいれ", recipeUrl: "https://kirisyoku.com/recipe/3774.html" },
    { title: "そばずい", recipeUrl: "https://kirisyoku.com/recipe/4229.html" },
    { title: "オバの酢みそかけ", recipeUrl: "https://kirisyoku.com/recipe/3877.html" },
  
    { title: "ささみの昆布巻き", recipeUrl: "https://kirisyoku.com/recipe/3748.html" },
    { title: "あわんなっと", recipeUrl: "https://kirisyoku.com/recipe/4232.html" },
    { title: "塩昆布入りさつまいもご飯", recipeUrl: "https://kirisyoku.com/recipe/3670.html" },
    { title: "みそがね", recipeUrl: "https://kirisyoku.com/recipe/3616.html" },
    { title: "豚肉と島野菜（パパイア）の炒め物", recipeUrl: "https://kirisyoku.com/recipe/3566.html" },
    { title: "落花生豆腐", recipeUrl: "https://kirisyoku.com/recipe/4213.html" },
    { title: "落花生入り炒り豆腐", recipeUrl: "https://kirisyoku.com/recipe/3530.html" },
    { title: "ところてん", recipeUrl: "https://kirisyoku.com/recipe/3462.html" },
    { title: "びわのシロップ煮", recipeUrl: "https://kirisyoku.com/recipe/4205.html" },
    { title: "鯛茶漬け", recipeUrl: "https://kirisyoku.com/recipe/3413.html" },
    { title: "茶の佃煮", recipeUrl: "https://kirisyoku.com/recipe/3407.html" },
    { title: "あくまき", recipeUrl: "https://kirisyoku.com/recipe/3983.html" },
    { title: "赤飯", recipeUrl: "https://kirisyoku.com/recipe/3332.html" },
    { title: "青のりのすまし汁", recipeUrl: "https://kirisyoku.com/recipe/3330.html" },
    { title: "鯨の竜田揚げ", recipeUrl: "https://kirisyoku.com/recipe/3864.html" },
    { title: "山菜いなり", recipeUrl: "https://kirisyoku.com/recipe/2303.html" },
    { title: "かねんすい", recipeUrl: "https://kirisyoku.com/recipe/4222.html" },
    { title: "押し大豆の卵とじ", recipeUrl: "https://kirisyoku.com/recipe/4216.html" },
    { title: "ふっのだご", recipeUrl: "https://kirisyoku.com/recipe/2334.html" },
    { title: "いもんせん揚げ物", recipeUrl: "https://kirisyoku.com/recipe/4225.html" },
  
    { title: "落花生みそ", recipeUrl: "https://kirisyoku.com/recipe/2372.html" },
    { title: "セシカラと野菜の煮物", recipeUrl: "https://kirisyoku.com/recipe/3868.html" },
    { title: "げたんは", recipeUrl: "https://kirisyoku.com/recipe/4209.html" },
    { title: "揚げ餅", recipeUrl: "https://kirisyoku.com/recipe/2259.html" },
    { title: "ぜんざい", recipeUrl: "https://kirisyoku.com/recipe/2254.html" },
    { title: "七草がゆ", recipeUrl: "https://kirisyoku.com/recipe/2039.html" },
    { title: "きんかんの甘煮", recipeUrl: "https://kirisyoku.com/recipe/2003.html" },
    { title: "数の子なます", recipeUrl: "https://kirisyoku.com/recipe/1998.html" },
    { title: "みそ味の雑煮", recipeUrl: "https://kirisyoku.com/recipe/1992.html" },
    { title: "えびの雑煮", recipeUrl: "https://kirisyoku.com/recipe/1919.html" },
    { title: "ぶりの鍋照り焼き", recipeUrl: "https://kirisyoku.com/recipe/2564.html" },
    { title: "麦みそ", recipeUrl: "https://kirisyoku.com/recipe/2531.html" },
    { title: "大豆の五目煮", recipeUrl: "https://kirisyoku.com/recipe/2401.html" },
    { title: "里芋の甘辛煮", recipeUrl: "https://kirisyoku.com/recipe/2406.html" },
    { title: "おはぎ", recipeUrl: "https://kirisyoku.com/recipe/2419.html" },
    { title: "にんにくみそ", recipeUrl: "https://kirisyoku.com/recipe/2425.html" },
    { title: "にがうり卵とじ", recipeUrl: "https://kirisyoku.com/recipe/2433.html" },
    { title: "にがうりの佃煮", recipeUrl: "https://kirisyoku.com/recipe/2444.html" },
    { title: "きびなごの菊花盛り", recipeUrl: "https://kirisyoku.com/recipe/2453.html" },
  
    { title: "とんこつ", recipeUrl: "https://kirisyoku.com/recipe/2503.html" },
    { title: "きらっのすい", recipeUrl: "https://kirisyoku.com/recipe/2511.html" },
    { title: "丸ぼうろ", recipeUrl: "https://kirisyoku.com/recipe/2516.html" },
    { title: "ぶり大根", recipeUrl: "https://kirisyoku.com/recipe/2264.html" },
    { title: "やっだご", recipeUrl: "https://kirisyoku.com/recipe/2068.html" },
    { title: "豚みそ", recipeUrl: "https://kirisyoku.com/recipe/2062.html" },
    { title: "きいこん", recipeUrl: "https://kirisyoku.com/recipe/2017.html" }
  ];
  
  function normalizeRecipeKey(value) {
    return String(value ?? "")
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
  }
  
  function recipeIdFromUrl(url, fallbackTitle = "") {
    const match = String(url).match(/\/(\d+)\.html$/);
    if (match) {
      return `kirisyoku_${match[1]}`;
    }
  
    return `kirisyoku_${String(fallbackTitle)
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, "_")
      .replace(/^_+|_+$/g, "")}`;
  }
  
  function inferCourseFromTitle(title) {
    const t = String(title);
  
    if (/(汁|すまし|雑煮|鍋|冷や汁|みそ汁|水炊き|おでん|マダ汁)/.test(t)) {
      return "汁物";
    }
    if (/(ご飯|丼|寿司|ずし|おにぎり|茶漬け|赤飯|いなり|めし|っかけ)/.test(t)) {
      return "ご飯もの";
    }
    if (/(菓子|団子|だんご|おはぎ|ぜんざい|ぼうろ|だご|あくまき|揚げ餅|げたんは|ゼリー)/.test(t)) {
      return "お菓子";
    }
    if (/(みそ$|胡椒|漬け|漬物|佃煮|めんつゆ|なます)/.test(t)) {
      return "漬物・佃煮・調味料";
    }
    if (/(豚|鶏|レバー|砂ずり|手羽先|セシカラ|とんこつ)/.test(t)) {
      return "肉のおかず";
    }
    if (/(かつお|カツオ|サバ|まぐろ|ツキヒガイ|イサキ|たこ|赤貝|水イカ|あゆ|カンパチ|鯛|鯨|きびなご|ぶり|オバ)/.test(t)) {
      return "魚介のおかず";
    }
    if (/(卵とじ|卵|たまご|白和え)/.test(t)) {
      return "卵のおかず";
    }
    if (/(大根|きゅうり|トマト|ナス|ラッキョウ|たけのこ|つわ|枝豆|冬瓜|かぼちゃ|みょうが|春菊|ハヤトウリ|里芋|にがうり|きんかん|びわ|モーウイ|椎茸|山菜|パパイア|トイモガラ)/.test(t)) {
      return "野菜のおかず";
    }
    return "その他のおかず";
  }
  
  function inferDifficultyFromTitle(title, course) {
    const t = String(title);
  
    if (/(あくまき|昆布巻き|寿司|ずし|鍋|水炊き|大根と豚肉の旨煮|桜島大根|豚骨|とんこつ|レンコン団子)/.test(t)) {
      return "週末にじっくり";
    }
  
    if (course === "ご飯もの" || course === "汁物" || course === "漬物・佃煮・調味料") {
      return "最初に作る";
    }
  
    if (course === "お菓子") {
      return /(あくまき|げたんは|けせん団子)/.test(t) ? "週末にじっくり" : "最初に作る";
    }
  
    return "最初に作る";
  }
  
  function inferRegionFromTitle(title) {
    const t = String(title);
    if (/(パパイア|あわんなっと|落花生豆腐)/.test(t)) {
      return "奄美地域";
    }
    if (/(薩摩川内)/.test(t)) {
      return "薩摩川内";
    }
    return "鹿児島県全域";
  }
  
  function inferCostFromTitle(title) {
    const t = String(title);
    if (/(鯛|カンパチ|イサキ|まぐろ|ツキヒガイ|水イカ|赤貝|鯨|ぶり|あゆ|たこ)/.test(t)) {
      return "中くらい";
    }
    if (/(桜島大根|落花生豆腐|昆布巻き)/.test(t)) {
      return "中くらい";
    }
    if (/(トマト|きんかん|びわ)/.test(t)) {
      return "安い";
    }
    return "安い";
  }
  
  function inferTime(title, course) {
    const t = String(title);
    if (/(あくまき|昆布巻き|とんこつ|豚骨)/.test(t)) return "長時間";
    if (/(鍋|水炊き|寿司|ずし|大根と豚肉の旨煮)/.test(t)) return "60分前後";
    if (course === "ご飯もの") return "30〜60分";
    if (course === "お菓子") return "30〜45分";
    return "15〜40分";
  }
  
  function inferTags(title, course) {
    const t = String(title);
    const tags = new Set();
  
    tags.add(course);
  
    if (/(黒糖|げたんは|かりんとう)/.test(t)) tags.add("黒糖");
    if (/(芋|いも|さつまいも|からいも|がね)/.test(t)) tags.add("さつまいも");
    if (/(みそ|味噌)/.test(t)) tags.add("みそ");
    if (/(ご飯|丼|寿司|ずし|茶漬け|赤飯|いなり)/.test(t)) tags.add("ご飯もの");
    if (/(漬け|漬物|佃煮|なます)/.test(t)) tags.add("保存食");
    if (/(鶏|豚|手羽|レバー|砂ずり|セシカラ)/.test(t)) tags.add("肉");
    if (/(かつお|カツオ|サバ|まぐろ|イサキ|ツキヒガイ|たこ|鯨|きびなご|ぶり|水イカ|鯛|あゆ)/.test(t)) tags.add("魚介");
    if (/(七草|雑煮|赤飯)/.test(t)) tags.add("行事食");
    if (/(春|夏|秋|冬|冷や汁)/.test(t)) tags.add("季節料理");
  
    return Array.from(tags).slice(0, 5);
  }
  
  function createAutoRecipe(entry) {
    const course = inferCourseFromTitle(entry.title);
  
    return {
      id: recipeIdFromUrl(entry.recipeUrl, entry.title),
      title: entry.title,
      course,
      difficulty: inferDifficultyFromTitle(entry.title, course),
      sourceType: "霧島食育研究会",
      region: inferRegionFromTitle(entry.title),
      cost: inferCostFromTitle(entry.title),
      time: inferTime(entry.title, course),
      summary: `${entry.title} を一覧から追加したレシピです。詳しい分量や背景は元レシピで確認してください。`,
      story: "霧島食育研究会の掲載レシピ一覧から追加した項目です。まずは一覧で探しやすくすることを優先し、必要になった料理から詳細データを厚くしていけるようにしています。",
      ingredients: [
        "詳しい分量は元レシピを確認",
        "使う食材は元ページで確認して買い出しする"
      ],
      steps: [
        "元レシピを開いて材料と分量を確認する。",
        "動画がない場合はYouTube検索リンクを使って手順の雰囲気を確認する。",
        "必要になったらこの料理だけ詳細データを追記する。"
      ],
      tips: [
        "まず一覧を充実させ、よく使う料理から詳細化すると管理しやすい。",
        "動画なし料理でもYouTube検索リンクから補助導線を使える。"
      ],
      tags: inferTags(entry.title, course),
      videoId: null,
      youtubeQuery: `${entry.title} 鹿児島 郷土料理`,
      recipeUrl: entry.recipeUrl,
      siteLinks: [
        { label: "霧島食育研究会レシピ", url: entry.recipeUrl }
      ]
    };
  }
  
  const existingRecipeKeys = new Set(recipes.map((item) => normalizeRecipeKey(item.title)));
  
  const autoRecipes = extraRecipeEntries
    .filter((entry) => !existingRecipeKeys.has(normalizeRecipeKey(entry.title)))
    .map(createAutoRecipe);
  
  recipes.push(...autoRecipes);
  
  const sourceHub = [
    {
      label: "Kirisyoku Recipe",
      title: "霧島食育研究会 レシピ検索",
      text: "材料・料理の種類・季節・地域で探せる鹿児島郷土料理の母艦。あとから料理を増やすときの起点に最適。",
      url: "https://kirisyoku.com/recipe"
    },
    {
      label: "Movie",
      title: "霧島食育研究会 動画ページ",
      text: "『はじめての郷土料理』6本と『できたよ！おうちごはん』の導線。動画で覚えたいときの主軸。",
      url: "https://kirisyoku.com/recipe/movie-local-cuisine.html"
    },
    {
      label: "Official",
      title: "かごしまの食 郷土料理",
      text: "県の郷土料理一覧。汁物・ご飯物・おかずの代表料理を俯瞰しやすく、由来も確認しやすい。",
      url: "https://www.kagoshima-shoku.com/kyoudo"
    },
    {
      label: "MAFF",
      title: "農水省 うちの郷土料理（鹿児島）",
      text: "由来や背景まで含めて学べる公的データベース。食文化の意味まで知りたいときに強い。",
      url: "https://www.maff.go.jp/j/keikaku/syokubunka/k_ryouri/search_menu/area/kagoshima.html"
    }
  ];
  
  const roadmap = [
    {
      step: "01",
      title: "まずは安い・早い・失敗しにくい料理",
      text: "鹿児島の味に慣れる入口。茶節、がね、豚みそ、豚汁、からいもごはんは、材料費や手間が比較的軽めです。",
      items: ["茶節", "がね", "豚みそ", "豚汁", "からいもごはん"]
    },
    {
      step: "02",
      title: "慣れたら週末料理へ広げる",
      text: "具材や工程が少し増える料理に進む段階。つけあげ、さつますもじ、鶏飯、さつま汁は学びが多いです。",
      items: ["つけあげ", "さつますもじ", "鶏飯", "さつま汁"]
    },
    {
      step: "03",
      title: "鹿児島らしい本格煮込みへ",
      text: "豚骨のような長時間煮込みは休日向き。焼酎・黒砂糖・味噌の使い方を覚えると、土地の食文化がぐっと見えます。",
      items: ["豚骨", "ふくれ菓子", "ねったぼ"]
    }
  ];
  
  const state = {
    search: "",
    course: "すべて",
    difficulty: "すべて",
    sourceType: "すべて"
  };
  
  const grid = document.getElementById("recipeGrid");
  const resultCount = document.getElementById("resultCount");
  const emptyState = document.getElementById("emptyState");
  const searchInput = document.getElementById("searchInput");
  const modal = document.getElementById("recipeModal");
  const modalBody = document.getElementById("modalBody");
  const closeModalButton = document.getElementById("closeModal");
  const cardTemplate = document.getElementById("recipeCardTemplate");
  
  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  
  function createPlaceholderImage(title, course = "鹿児島郷土料理") {
    const safeTitle = escapeHtml(title);
    const safeCourse = escapeHtml(course);
  
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#d57c43"/>
            <stop offset="100%" stop-color="#23364a"/>
          </linearGradient>
        </defs>
        <rect width="1200" height="675" fill="url(#bg)"/>
        <circle cx="1040" cy="120" r="140" fill="rgba(255,255,255,0.10)"/>
        <circle cx="180" cy="560" r="180" fill="rgba(255,255,255,0.08)"/>
        <text x="80" y="120" fill="rgba(255,255,255,0.82)" font-size="32" font-family="Hiragino Sans, Yu Gothic, sans-serif" letter-spacing="6">
          KAGOSHIMA HOME COOKING
        </text>
        <text x="80" y="300" fill="#ffffff" font-size="68" font-weight="700" font-family="Hiragino Sans, Yu Gothic, sans-serif">
          ${safeTitle}
        </text>
        <text x="80" y="380" fill="rgba(255,255,255,0.82)" font-size="34" font-family="Hiragino Sans, Yu Gothic, sans-serif">
          ${safeCourse}
        </text>
      </svg>
    `.trim();
  
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }
  
  function recipeImageUrl(recipe) {
    if (recipe.videoId) {
      return `https://i.ytimg.com/vi/${recipe.videoId}/hqdefault.jpg`;
    }
    return createPlaceholderImage(recipe.title, recipe.course);
  }
  
  function youtubeSearchUrl(recipe) {
    const query = recipe.youtubeQuery || `${recipe.title} 鹿児島 郷土料理`;
    return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
  }
  
  function buildSourceLinks(recipe) {
    const links = [];
  
    if (recipe.recipeUrl) {
      links.push({ label: "元レシピ", url: recipe.recipeUrl });
    }
  
    if (recipe.videoId) {
      links.push({
        label: "YouTube",
        url: `https://www.youtube.com/watch?v=${recipe.videoId}`
      });
    } else {
      links.push({
        label: "YouTubeで探す",
        url: youtubeSearchUrl(recipe)
      });
    }
  
    if (Array.isArray(recipe.siteLinks)) {
      recipe.siteLinks.forEach((item) => {
        if (!links.some((link) => link.label === item.label && link.url === item.url)) {
          links.push(item);
        }
      });
    }
  
    return links;
  }
  
  function buildVideoPanel(recipe) {
    if (recipe.videoId) {
      return `
        <div class="detail__iframe-wrap">
          <iframe
            src="https://www.youtube.com/embed/${recipe.videoId}"
            title="${escapeHtml(recipe.title)} の参考動画"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen>
          </iframe>
        </div>
      `;
    }
  
    return `
      <div class="detail__video-empty">
        <p>この料理は、まだ固定の埋め込み動画を設定していません。</p>
        <a href="${youtubeSearchUrl(recipe)}" target="_blank" rel="noreferrer">YouTubeで参考動画を探す →</a>
      </div>
    `;
  }
  
  function uniqueValues(key) {
    return [...new Set(recipes.map((item) => item[key]))];
  }
  
  function buildHeroStats() {
    const statsHost = document.getElementById("heroStats");
    if (!statsHost) return;
  
    const cards = [
      { value: `${recipes.length}`, label: "掲載料理" },
      { value: `${recipes.filter((r) => r.videoId).length}`, label: "動画つき" },
      { value: `${recipes.filter((r) => r.difficulty === "最初に作る").length}`, label: "入門向け" }
    ];
  
    statsHost.innerHTML = cards.map((card) => `
      <div class="stat-card">
        <strong>${card.value}</strong>
        <span>${card.label}</span>
      </div>
    `).join("");
  }
  
  function buildFilters() {
    makeChipRow(document.getElementById("courseFilters"), "course", ["すべて", ...uniqueValues("course")]);
    makeChipRow(document.getElementById("difficultyFilters"), "difficulty", ["すべて", ...uniqueValues("difficulty")]);
    makeChipRow(document.getElementById("sourceFilters"), "sourceType", ["すべて", ...uniqueValues("sourceType")]);
  }
  
  function makeChipRow(host, key, values) {
    if (!host) return;
  
    host.innerHTML = values.map((value) => {
      const active = state[key] === value ? "is-active" : "";
      return `<button type="button" class="filter-chip ${active}" data-key="${key}" data-value="${value}">${escapeHtml(value)}</button>`;
    }).join("");
  }
  
  function buildRoadmap() {
    const host = document.getElementById("roadmap");
    if (!host) return;
  
    host.innerHTML = roadmap.map((block) => `
      <article class="roadmap-card">
        <span class="roadmap-card__step">${escapeHtml(block.step)}</span>
        <h3>${escapeHtml(block.title)}</h3>
        <p>${escapeHtml(block.text)}</p>
        <ul>${block.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      </article>
    `).join("");
  }
  
  function buildSourceHub() {
    const host = document.getElementById("sourceGrid");
    if (!host) return;
  
    host.innerHTML = sourceHub.map((item) => `
      <article class="source-card">
        <span class="source-card__eyebrow">${escapeHtml(item.label)}</span>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.text)}</p>
        <a href="${item.url}" target="_blank" rel="noreferrer">サイトを開く →</a>
      </article>
    `).join("");
  }
  
  function normalized(text) {
    return String(text ?? "").toLowerCase().replace(/\s+/g, " ").trim();
  }
  
  function getFilteredRecipes() {
    const q = normalized(state.search);
  
    return recipes.filter((recipe) => {
      const haystack = normalized([
        recipe.title,
        recipe.course,
        recipe.difficulty,
        recipe.sourceType,
        recipe.region,
        recipe.summary,
        recipe.story,
        Array.isArray(recipe.ingredients) ? recipe.ingredients.join(" ") : "",
        Array.isArray(recipe.tags) ? recipe.tags.join(" ") : ""
      ].join(" "));
  
      const matchSearch = !q || haystack.includes(q);
      const matchCourse = state.course === "すべて" || recipe.course === state.course;
      const matchDifficulty = state.difficulty === "すべて" || recipe.difficulty === state.difficulty;
      const matchSource = state.sourceType === "すべて" || recipe.sourceType === state.sourceType;
  
      return matchSearch && matchCourse && matchDifficulty && matchSource;
    });
  }
  
  function renderCards() {
    if (!grid || !cardTemplate) return;
  
    const filtered = getFilteredRecipes();
    grid.innerHTML = "";
  
    if (resultCount) {
      resultCount.textContent = `${filtered.length}件を表示`;
    }
  
    if (emptyState) {
      emptyState.classList.toggle("hidden", filtered.length !== 0);
    }
  
    filtered.forEach((recipe) => {
      const fragment = cardTemplate.content.cloneNode(true);
      const article = fragment.querySelector(".recipe-card");
      const button = fragment.querySelector(".recipe-card__button");
      const image = fragment.querySelector(".recipe-card__media");
      const meta = fragment.querySelector(".recipe-card__meta");
      const title = fragment.querySelector(".recipe-card__title");
      const summary = fragment.querySelector(".recipe-card__summary");
      const tags = fragment.querySelector(".recipe-card__tags");
  
      article.dataset.id = recipe.id;
      button.dataset.id = recipe.id;
      image.src = recipeImageUrl(recipe);
      image.alt = `${recipe.title} の参考画像`;
      image.loading = "lazy";
  
      meta.innerHTML = `
        <span class="meta-pill">${escapeHtml(recipe.course)}</span>
        <span class="meta-pill">${escapeHtml(recipe.difficulty)}</span>
        <span class="meta-pill">${escapeHtml(recipe.cost)}</span>
      `;
  
      title.textContent = recipe.title;
      summary.textContent = recipe.summary;
  
      tags.innerHTML = (recipe.tags || [])
        .slice(0, 3)
        .map((tag) => `<span class="badge">#${escapeHtml(tag)}</span>`)
        .join("");
  
      button.addEventListener("click", () => openRecipe(recipe.id));
      grid.appendChild(fragment);
    });
  }
  
  function openRecipe(id) {
    const recipe = recipes.find((item) => item.id === id);
    if (!recipe || !modal || !modalBody) return;
  
    const title = escapeHtml(recipe.title);
    const sourceLinks = buildSourceLinks(recipe);
  
    modalBody.innerHTML = `
      <article class="detail">
        <header class="detail__hero">
          <div class="detail__hero-media">
            <img src="${recipeImageUrl(recipe)}" alt="${title} の参考画像" />
          </div>
          <div class="detail__hero-content">
            <div class="detail__meta">
              <span class="meta-pill">${escapeHtml(recipe.course)}</span>
              <span class="meta-pill">${escapeHtml(recipe.difficulty)}</span>
              <span class="meta-pill">${escapeHtml(recipe.sourceType)}</span>
              <span class="meta-pill">${escapeHtml(recipe.region)}</span>
            </div>
            <h2 class="detail__title" id="modalTitle">${title}</h2>
            <p class="detail__subtitle">${escapeHtml(recipe.summary)}</p>
            <div class="detail__keyfacts">
              <span class="fact-pill">所要時間：${escapeHtml(recipe.time)}</span>
              <span class="fact-pill">予算感：${escapeHtml(recipe.cost)}</span>
              <span class="fact-pill">動画：${recipe.videoId ? "埋め込みあり" : "検索リンクあり"}</span>
            </div>
          </div>
        </header>
  
        <div class="detail__content">
          <div class="detail__layout">
            <section class="detail__panel">
              <h3>料理メモ</h3>
              <p class="detail__story">${escapeHtml(recipe.story)}</p>
              <div class="detail__tags" style="margin-top: 16px;">
                ${(recipe.tags || []).map((tag) => `<span class="badge">#${escapeHtml(tag)}</span>`).join("")}
              </div>
            </section>
  
            <section class="detail__panel">
              <h3>材料</h3>
              <ul class="detail__ingredients">
                ${(recipe.ingredients || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
              </ul>
            </section>
  
            <section class="detail__panel">
              <h3>作り方</h3>
              <ol class="detail__steps">
                ${(recipe.steps || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
              </ol>
            </section>
  
            <section class="detail__panel">
              <h3>作るときのコツ</h3>
              <ul class="detail__tips">
                ${(recipe.tips || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
              </ul>
            </section>
          </div>
  
          <aside class="detail__aside">
            <section class="detail__aside-card">
              <h3>YouTubeで見る</h3>
              ${buildVideoPanel(recipe)}
            </section>
  
            <section class="detail__aside-card">
              <h3>元サイトへ行く</h3>
              <div class="detail__source-list">
                ${sourceLinks.map((link) => `
                  <a href="${link.url}" target="_blank" rel="noreferrer">
                    <span>${escapeHtml(link.label)}</span>
                    <span>↗</span>
                  </a>
                `).join("")}
              </div>
            </section>
          </aside>
        </div>
      </article>
    `;
  
    modal.classList.remove("hidden");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    history.replaceState(null, "", `#${id}`);
  }
  
  function closeRecipe() {
    if (!modal) return;
  
    modal.classList.add("hidden");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  
    if (location.hash) {
      history.replaceState(null, "", `${location.pathname}${location.search}`);
    }
  }
  
  function applyHashIfNeeded() {
    const hash = location.hash.replace("#", "").trim();
    if (!hash) return;
  
    const exists = recipes.some((item) => item.id === hash);
    if (exists) openRecipe(hash);
  }
  
  function bindEvents() {
    if (searchInput) {
      searchInput.addEventListener("input", (event) => {
        state.search = event.target.value;
        renderCards();
      });
    }
  
    const filterWrap = document.querySelector(".filter-wrap");
    if (filterWrap) {
      filterWrap.addEventListener("click", (event) => {
        const button = event.target.closest(".filter-chip");
        if (!button) return;
        const { key, value } = button.dataset;
        state[key] = value;
        buildFilters();
        renderCards();
      });
    }
  
    const resetFiltersButton = document.getElementById("resetFilters");
    if (resetFiltersButton) {
      resetFiltersButton.addEventListener("click", () => {
        state.search = "";
        state.course = "すべて";
        state.difficulty = "すべて";
        state.sourceType = "すべて";
  
        if (searchInput) {
          searchInput.value = "";
        }
  
        buildFilters();
        renderCards();
      });
    }
  
    const openRecommendedButton = document.getElementById("openRecommended");
    if (openRecommendedButton) {
      openRecommendedButton.addEventListener("click", () => {
        const planSection = document.getElementById("plan");
        if (planSection) {
          planSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }
  
    if (closeModalButton) {
      closeModalButton.addEventListener("click", closeRecipe);
    }
  
    if (modal) {
      modal.addEventListener("click", (event) => {
        if (event.target.matches("[data-close-modal='true']")) {
          closeRecipe();
        }
      });
    }
  
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && modal && !modal.classList.contains("hidden")) {
        closeRecipe();
      }
    });
  
    window.addEventListener("hashchange", applyHashIfNeeded);
  }
  
  function init() {
    buildHeroStats();
    buildFilters();
    buildRoadmap();
    buildSourceHub();
    renderCards();
    bindEvents();
    applyHashIfNeeded();
  }
  
  init();