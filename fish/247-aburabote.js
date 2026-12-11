DRAW.aburabote=o=>DRAW.tanago(Object.assign({},o,{male:true,label:o.label||"アブラボテのイラスト"})).replace(/#5f6e66/g,"#3f4526").replace(/#aeb8b1/g,"#7d7a4c").replace(/#e9ebe6/g,"#c9c08f").replace(/fill="#c9ccc6"/g,'fill="#8f8a62"').replace('fill="#2b2f2c" opacity=".75"','fill="#e0892c" opacity=".9"').replace('fill="#e7a2a0" opacity=".55"','fill="#2b2a18" opacity=".2"').replace('stroke="#c8463a" stroke-width="5"','stroke="#1d1d16" stroke-width="5"').replace('<circle cx="56" cy="108" r="9"','<circle cx="24" cy="115" r="3.2" fill="#fff" stroke="var(--fish-line)" stroke-width=".6"/><circle cx="56" cy="108" r="9"');
Object.assign(SRC,{
abtBouz:{t:"市場魚貝類図鑑（ぼうずコンニャク）「アブラボテ」",u:"https://www.zukan-bouz.com/syu/%E3%82%A2%E3%83%96%E3%83%A9%E3%83%9C%E3%83%86"},
abtHonda:{t:"Honda釣り倶楽部 釣魚図鑑「アブラボテ」",u:"https://www.honda.co.jp/fishing/picture-book/aburabote/"},
abtKyoto:{t:"京都府レッドデータブック2015「アブラボテ」",u:"https://www.pref.kyoto.jp/kankyo/rdb/bio/db/fis0028.html"},
abtHyogo:{t:"兵庫県の資料「アブラボテ」（兵庫県ランクC・環境省NT）",u:"https://www.kankyo.pref.hyogo.lg.jp/download_file/view/2316/20724"},
abtAichi:{t:"愛知県 レッドデータブックあいち「アブラボテ」",u:"https://kankyojoho.pref.aichi.jp/rdb/pdf/animals/species/tansuigyo/%E3%82%A2%E3%83%96%E3%83%A9%E3%83%9C%E3%83%86.pdf"},
abtMlit:{t:"国土交通省 九州地方整備局 筑後川河川事務所「魚類 アブラボテ」",u:"https://www.qsr.mlit.go.jp/chikugo/siryo/02-kawa/01_chikugo/gyorui/aburabote.html"},
abtWja:{t:"Wikipedia（日本語）「アブラボテ」（北村淳一・内山りゅう『日本のタナゴ』2020 ほかを引用）",u:"https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%96%E3%83%A9%E3%83%9C%E3%83%86"},
abtWen:{t:"Wikipedia（英語）「Oily bitterling」（IUCN評価 Mukai, Taniguchi & Watanabe 2019 を引用）",u:"https://en.wikipedia.org/wiki/Oily_bitterling"},
abtUem:{t:"Uemura Y ほか（2018）Hybridization between two bitterling fish species in their sympatric range and a river where one species is native and the other is introduced. PLoS ONE 13(9)",u:"https://pmc.ncbi.nlm.nih.gov/articles/PMC6128550/"},
abtZs:{t:"Comparative phylogeography of two bitterlings, Tanakia lanceolata and T. limbata, in Japan. Zoological Science 23(4):309（2006）",u:"https://www.pubmed.gov/16702764/"}
});
Object.assign(FIGS,{
"abt-body":()=>figKeysK("アブラボテの雄（見分けのポイント）",{kind:"aburabote",vbK:"0 -20 606 248",label:"番号付きのアブラボテの図",marks:[[1,300,100,330,-4],[2,278,44,250,-4],[3,314,196,330,212],[4,44,146,70,212],[5,22,115,10,-4],[6,124,100,150,-4]]},
["<b>体は油を思わせる暗い褐色</b>。稚魚から黒っぽい（Honda）","<b>背びれに紡錘形の橙色の斑</b>（Wikipedia）","<b>尻びれの縁が黒い</b>。九州では黒帯2本（Wikipedia）","<b>口ひげは1対で長い</b>（Wikipedia・京都府）","繁殖期の雄は<b>吻端に白い追星</b>（愛知県・Wikipedia）","<b>肩の斑や縦帯はない</b>（Wikipedia・愛知県）"],"模式図。婚姻色は地域で違う（濃尾〜関西は暗緑色）。"),
"abt-compare":()=>figPair("アブラボテとヤリタナゴ",[["アブラボテ","コイ科 アブラボテ属",{kind:"aburabote",label:"アブラボテの雄の模式図"},"全体に黒っぽく、銀の光沢が弱い。体高がやや高い"],["ヤリタナゴ","コイ科 アブラボテ属",{kind:"tanago",male:true,label:"ヤリタナゴの雄の模式図"},"銀白色で光沢が強い。体は細長い"]],"Wikipedia・国交省 筑後川河川事務所による。同じ属で交雑もする。"),
"abt-size":()=>figBarsH("大きさの目安（cm）",[["京都府（体長）",5,"var(--r1)"],["兵庫県（全長）",6,"var(--sea)"],["ぼうず・Honda・国交省（全長）",7,"var(--sea)"],["大型個体（Wikipedia）",10,"var(--ochre)"]],"cm","1年で成熟し、寿命は2年（兵庫県・国交省）。"),
"abt-season":()=>figGantt("アブラボテの一年",[["産卵（ぼうず・Wikipedia）",[[3,7,"var(--r1)"]]],["産卵（京都府・筑後川）",[[4,8,"var(--r2)"]]],["釣りのベスト（Honda）",[[12,12,"var(--ochre)"],[1,4,"var(--ochre)"]]],["1年中釣れる（Honda）",[[1,12,"var(--sea)"]]]],"冬〜春のベストの月は目安。本州中部での産卵の盛期は要確認。"),
"abt-hyb":()=>figBarsH("ヤリタナゴとの雑種の割合（%）",[["最も高い川",40,"var(--r3)"],["国近川水系（愛媛）",10.2,"var(--sea)"],["芦田川・遠賀川",0,"var(--r1)"]],"%","Uemuraほか（2018）。川ごとに雑種の割合が大きく違う。")
});
FISH.push({
id:"aburabote",name:"アブラボテ",kana:"あぶらぼて 油帆手 ボテ ボテジャコ アブラタナゴ アブラセンパラ アブラジャコ ニガブナ ニガ セグロ クソブナ クソベンチョコ シュブタ シビンタ Oily bitterling Tanakia limbata",group:"kawa",
sci:"Tanakia limbata",author:"(Temminck & Schlegel, 1846)",
en:"Oily bitterling",family:"コイ科 アブラボテ属",
base:"本州中部では濃尾平野（愛知・岐阜）の小河川・用水路。分布の東の縁",
hero:{kind:"aburabote"},heroCap:"油を塗ったような体色の、気の強いタナゴ",
rating:[2,2,3,3,2,2,1,1,1,1,1,2],spawn:[3,4,5,6,7],
lead:"黒っぽい体で、ほかのタナゴとすぐ分かる。雄は二枚貝を縄張りにして守る。",
profileSrc:["abtBouz","abtWja","abtKyoto","abtHyogo"],
profile:[
["和名","アブラボテ（油帆手）[確]"],
["学名","<i>Tanakia limbata</i> [確]"],
["英名","Oily bitterling [確]"],
["分類","コイ科 タナゴ亜科 [確]"],
["大きさ","全長5〜7cm。大型は10cm [確]"],
["寿命","2年。1年で成熟 [確]"],
["産卵期","3〜7月（資料により4〜8月）[確]"],
["主な釣り方","タナゴ釣り（ウキ・ミャク）[確]"]
],
sections:[
{h:"分類と名前",html:`
<p>コイ科アブラボテ属。属名はこの魚から [確]。</p>
<p><b>記載。</b>1846年、テミンクとシュレーゲル [確]。</p>
<p><b>学名。</b><i>limbata</i>は「縁のある」の意味 [確]。</p>
<p><b>和名。</b>琵琶湖でタナゴ類を「ぼてじゃこ」と呼ぶ。その中の油色の魚 [確]。</p>
<p><b>固有種。</b>朝鮮半島の集団は別種に分けられた [確]。</p>
<p><b>3系統。</b>遺伝子で3つの群に分かれ、地域ごとに分布 [確]。</p>
<p class="note">地方名は20以上。ニガブナ・クソブナなど [確]。</p>`,src:["abtBouz","abtWja","abtZs"]},
{h:"形態と見分け方",html:`
<figure class="fig" data-fig="abt-body"></figure>
<p><b>体形。</b>体高が高く、平たい [確]。</p>
<p><b>色。</b>褐色をおびた銀白色。黒ずむ [確]。</p>
<p><b>ひげ。</b>長い口ひげが1対 [確]。</p>
<p><b>側線。</b>完全で、鱗は32〜36枚 [確]。</p>
<p><b>婚姻色。</b>濃尾〜関西は暗緑色、岡山は紫、九州は褐色 [確]。</p>
<p><b>雌。</b>黒い産卵管を伸ばす [確]。</p>
<figure class="fig" data-fig="abt-compare"></figure>
<p><b>ヤリタナゴ。</b>銀白色で光沢が強い [確]。</p>
<p class="note">稚魚はヤリタナゴに似る。黒色胞の形で分ける [確]。</p>`,src:["abtWja","abtKyoto","abtAichi","abtHonda","abtMlit"]},
{h:"分布と生息環境",html:`
<p><b>国内。</b>濃尾平野以西の本州・淡路島 [確]。</p>
<p><b>四国・九州。</b>瀬戸内側と九州北部。壱岐・福江島も [確]。</p>
<p><b>愛知。</b>三河と尾張北西部 [確]。</p>
<p><b>すみか。</b>丘陵や平野の細流・湧水・用水 [確]。</p>
<p><b>流れ。</b>比較的流れの速い所とされる [確]。</p>
<p><b>岐阜・滋賀。</b>丘陵の小河川や湧水のある所に多い [確]。</p>
<p class="note">愛媛の松山平野には1979年に人が持ち込んだ [確]。</p>`,src:["abtBouz","abtHonda","abtAichi","abtKyoto","abtUem"]},
{h:"生活史",html:`
<figure class="fig" data-fig="abt-season"></figure>
<p><b>産卵期。</b>3〜7月。京都・筑後川では4〜8月 [確]。</p>
<p><b>産卵場所。</b>イシガイ科の二枚貝のえらの中 [確]。</p>
<p><b>母貝。</b>マツカサガイ・ドブガイ・イシガイ・タガイなど [確]。</p>
<p><b>二山。</b>産卵の山が2つあるとの報告 [説]。</p>
<figure class="fig" data-fig="abt-size"></figure>
<p><b>成熟。</b>多くは1年で成熟 [確]。</p>
<p><b>寿命。</b>2年ほど [確]。</p>
<p><b>稚魚。</b>群れで水草の間にひそむ [確]。</p>
<p class="note">本州中部での産卵の盛期・卵数は知見乏しい。</p>`,src:["abtBouz","abtWja","abtKyoto","abtMlit","abtHyogo","yrtMatsushima2019"]},
{h:"食性と行動",html:`
<p><b>食性。</b>雑食。ユスリカ幼虫などを好む [確]。</p>
<p><b>ほか。</b>小さな水生昆虫・甲殻類・藻類 [確]。</p>
<p><b>単独。</b>成魚は単独で縄張りを作る [確]。</p>
<p><b>貝を守る。</b>雄は少数の決まった貝を固く守る [確]。</p>
<p><b>気性。</b>タナゴ類で最も荒いとされる [説]。</p>
<p class="note">雌は雄と関係なく貝に集まるとの観察 [確]。</p>`,src:["abtKyoto","abtWja","abtHonda","yrtMatsushima2019"]}
],
calSrc:["abtHonda","abtKyoto","abtWja"],
calendar:{rows:[
["1","越冬・群れる","水路の深み","3〜7cm","◎","ウキ釣り"],
["2","越冬・群れる","水路の深み","3〜7cm","◎","ウキ釣り"],
["3","産卵の始まり","水路・細流","4〜7cm","◎","ウキ・ミャク釣り"],
["4","産卵","二枚貝のいる砂泥底","4〜7cm","◎","ウキ・ミャク釣り"],
["5","産卵","二枚貝のいる砂泥底","4〜7cm","○","ミャク釣り"],
["6","産卵","二枚貝のいる砂泥底","4〜7cm","○","ミャク釣り"],
["7","産卵の終わり・稚魚","水草の間","1〜7cm","△","ミャク釣り"],
["8","稚魚が育つ","水草の間・流れのゆるい所","2〜7cm","△","ミャク釣り"],
["9","摂餌","細流・用水","2〜7cm","△","ウキ・ミャク釣り"],
["10","摂餌","細流・用水","3〜7cm","△","ウキ・ミャク釣り"],
["11","深みへ移る（要確認）","水路の深み","3〜7cm","△","ウキ釣り"],
["12","越冬・群れる","水路の深み","3〜7cm","○","ウキ釣り"]],
note:"産卵期は図鑑・京都府 [確]。冬〜春がベストはHonda [確]。月ごとの居場所と評価は経験則 [経]。"},
tactics:[
["タナゴ釣り（ウキ）","11〜4月","濃尾平野の用水路・細流の深み","日中の暖かい時間","底近く","1m前後のタナゴ竿・親ウキ＋連動シモリ・極小のタナゴ針（要確認）","黄身練り・グルテン","エサは米粒より小さく [経]"],
["ミャク釣り","3〜10月","流れのある細流・湧水の小川","日中","底","短いノベ竿・目印・軽いガン玉・タナゴ針（要確認）","アカムシ","目印の止まりや横ぶれで合わせる [経]"],
["観察（箱めがね）","4〜7月","二枚貝のいる浅い水路","晴れた日中","底","箱めがね","—","雄が貝を守る姿を見る。貝は動かさない [経]"]],
tacticsNote:"釣り方はタナゴ専用の道具でウキ・ミャク釣り [確]。<b>持ち帰り。</b>基本はその場で放す [確]。<b>保護。</b>環境省 準絶滅危惧（NT）[確]。京都府NT、兵庫県C、愛知県は情報不足 [確]。県や市町の条例で捕獲禁止の地域があるかは要確認。<b>漁業権・遊漁券。</b>漁協の管理する川では必要な場合がある（要確認）。<b>禁漁期間。</b>県の漁業調整規則・漁協で違う（要確認）。<b>外来生物法。</b>在来種で指定はない（要確認）。他の水系へ放すと国内外来種になる [確]。<b>安全。</b>水路は足元が滑る。増水時は近づかない [経]。",
logic:[
{q:"「ヤリタナゴとは混ざらない」",v:"否定的",c:"s",a:"雑種「ヤリボテ」が知られる。川によって雑種が4割の所も。",src:["yrtMatsushima2019","abtUem"]},
{q:"「タナゴは冬は釣れない」",v:"否定的",c:"k",a:"1年中釣れ、冬〜春がベストとされる。",src:["abtHonda"]},
{q:"「タナゴは何年も生きる」",v:"否定的",c:"s",a:"1年で成熟し、寿命は2年ほど。",src:["abtHyogo","abtMlit"]},
{q:"「どの貝にも卵を産む」",v:"一部支持",c:"s",a:"マツカサガイ・ドブガイ・イシガイなど複数の貝を使う。好みの差は要確認。",src:["abtKyoto","abtWja","abtBouz"]},
{q:"「池より流れのある所の魚」",v:"一部支持",c:"s",a:"比較的流れの速い場所とされる。一方、セボシタビラより緩い所で産むとの観察も。",src:["abtKyoto","yrtMatsushima2019"]}],
fishery:`
<p><b>漁業。</b>漁獲の対象ではない。統計は要確認。</p>
<p><b>利用。</b>観賞魚として飼われる [確]。</p>
<p><b>餌。</b>ナマズ釣りの餌にも使われた [確]。</p>
<p><b>減る理由。</b>河川改修・二枚貝の減少・外来魚・乱獲 [確]。</p>
<p><b>回復の遅さ。</b>武庫川では2002年の改修後、2016年も貝が戻らない [確]。</p>
<p><b>保全策。</b>すみかと二枚貝を守る。外来魚の侵入を防ぐ [確]。</p>
<p><b>IUCN。</b>低懸念（2019年）[確]。</p>
<p class="note">環境省は2007年から準絶滅危惧に載せる [確]。</p>`,
fisherySrc:["abtWja","abtKyoto","abtHyogo","abtWen"],
food:`
<p><b>味。</b>苦いとされる [確]。</p>
<p><b>食用。</b>基本的に食べない [確]。</p>
<p><b>寄生虫。</b>肝吸虫などのおそれ。生食は避ける [確]。</p>
<p><b>扱い。</b>釣ったらすぐ水に戻す [経]。</p>
<p class="note">飼うなら他の魚との同居に注意。気性が荒い [説]。</p>`,
foodSrc:["abtWja","abtBouz"],
stories:[
{h:"苦い魚の名",b:"地方名にニガブナ・ニガ・ニガザ。",f:"味が苦いとされ、食用には向かない。",src:["abtBouz","abtWja"],c:"確"},
{h:"地方で変わる婚姻色",b:"同じ種でも雄の色が違う。",f:"濃尾〜関西は暗緑、岡山は紫、九州は褐色。",src:["abtWja"],c:"確"},
{h:"貝を守る用心棒",b:"福岡の川で約100時間潜って観察。",f:"雄は縄張りの少数の貝を固く守っていた。",src:["yrtMatsushima2019"],c:"確"},
{h:"子を産める雑種「ヤリボテ」",b:"ヤリタナゴとの雑種。",f:"多くは子を残せるとされ、種の純粋さが心配される。",src:["yrtMatsushima2019"],c:"確"},
{h:"松山平野の新顔",b:"愛媛の松山平野はヤリタナゴだけの所だった。",f:"1979年にアブラボテが見つかり、雑種も生まれた。",src:["abtUem"],c:"確"},
{h:"貝とハゼとタナゴ",b:"産卵には二枚貝が要る。",f:"その貝の幼生はヨシノボリのえらに寄生して育つ。",src:["abtHyogo"],c:"確"},
{h:"国内は準絶滅危惧、世界は低懸念",b:"評価する所で判定が違う。",f:"環境省はNT、IUCNは2019年にLC。",src:["abtWja","abtWen"],c:"確"}],
mysteries:[
"3つの遺伝系統を別種にすべきかは要確認",
"中国地方の集団が朝鮮半島の別種に近い可能性は要確認",
"本州中部での産卵の盛期と卵数は知見乏しい",
"産卵の山が2つになる仕組みは要確認",
"愛知で情報不足とされる分布の現状は要確認",
"雑種の割合が川で大きく違う理由は要確認"],
mysterySrc:["abtZs","abtWja","abtAichi","yrtMatsushima2019","abtUem"],
allSrc:["abtBouz","abtHonda","abtKyoto","abtHyogo","abtAichi","abtMlit","abtWja","abtWen","abtUem","abtZs","yrtMatsushima2019"]
});
