DRAW.abura=o=>{const k=o.type==="taka",c="gab"+(++gid),B=k?"M28,122 C42,94 108,78 210,76 C320,74 410,96 470,112 L476,114 L476,132 L470,134 C410,152 320,168 210,168 C118,168 54,152 30,128 C26,126 26,124 28,122 Z":"M28,122 C42,96 108,80 210,78 C320,76 410,100 470,116 L486,118 L486,128 L470,130 C410,146 320,164 210,164 C118,164 54,150 30,128 C26,126 26,124 28,122 Z",F=`fill="${k?"#b3a684":"#c2b48e"}" fill-opacity=".7" stroke="var(--fish-line)" stroke-width="1"`;
let s=`<defs><linearGradient id="${c}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${k?"#5a5238":"#6a6040"}"/><stop offset=".5" stop-color="#b9a874"/><stop offset=".75" stop-color="var(--belly)"/><stop offset="1" stop-color="var(--belly)"/></linearGradient><clipPath id="${c}c"><path d="${B}"/></clipPath></defs><path ${F} d="M240,80 L254,46 L270,44 L284,50 L294,78 Z"/><path ${F} d="M230,162 L242,188 L260,164 Z"/><path ${F} d="M290,160 L298,190 C310,186 322,186 334,188 L340,154 Z"/>`;
s+=k?`<path ${F} d="M472,114 C500,98 530,82 566,70 C556,100 552,112 548,123 C552,134 556,146 566,176 C530,164 500,148 472,132 Z"/>`:`<path ${F} d="M482,118 C510,98 540,74 578,54 C560,94 552,110 538,123 C552,136 560,152 578,192 C540,172 510,148 482,128 Z"/>`;
s+=`<path d="${B}" fill="url(#${c})" stroke="var(--fish-line)" stroke-width="1.3"/><g clip-path="url(#${c}c)">`;
const st=k?18:11,r=k?2.6:1.5;for(let x=90;x<470;x+=st)for(let y=84;y<160;y+=st)if(k?((x+y)%36<18&&y>120):Math.abs(y-118)<8)s+=`<circle cx="${x+(y%2)*4}" cy="${y}" r="${r}" fill="#2b2618" opacity="${k?.6:.75}"/>`;
if(!k)s+=`<path d="M60,116 C200,112 360,116 486,123" stroke="#2b2618" stroke-width="5" fill="none" opacity=".55"/><path d="M80,108 C200,104 360,108 470,115" stroke="#d9b84a" stroke-width="2" fill="none" opacity=".7"/>`;
s+=`</g><path ${F} d="M114,136 C142,128 166,132 184,142 C162,147 138,149 116,146 Z"/><path d="M108,90 C96,112 98,140 112,156" fill="none" stroke="var(--fish-line)" stroke-width="1.2" opacity=".7"/><path d="M28,123 L50,127" stroke="var(--fish-line)" stroke-width="1.4"/><circle cx="64" cy="110" r="${k?8:9}" fill="var(--eye)" stroke="var(--fish-line)" stroke-width="1.1"/><circle cx="63" cy="110" r="4.2" fill="#13212b"/>`;
(o.marks||[]).forEach(m=>{s+=mark(m);});return `<svg viewBox="${o.vbK||"14 30 584 176"}" role="img" aria-label="${o.label||"アブラハヤのイラスト"}">${s}</svg>`;};
Object.assign(SRC,{
abhNagano:{t:"長野県水産試験場「信州の魚たち アブラハヤ」",u:"https://www.pref.nagano.lg.jp/suisan/joho/sakanatachi/aburahaya.html"},
abhKanagawa:{t:"神奈川県 淡水魚類図鑑「アブラハヤ」",u:"https://www.pref.kanagawa.jp/docs/a4y/images/aburahaya.html"},
abhMie:{t:"三重県水産研究所「アブラハヤ」（三重県の川の魚）",u:"https://www.pref.mie.lg.jp/suigi/hp/16177017490.htm"},
abhIbaraki:{t:"山口安男（2011）いばらき魚顔帳 アブラハヤ（茨城県内水面水産試験場）",u:"https://www.pref.ibaraki.jp/nourinsuisan/naisuishi/gyogancho/documents/012_aburahaya.pdf"},
abhHonda:{t:"Honda釣り倶楽部 魚図鑑 アブラハヤ",u:"https://www.honda.co.jp/fishing/picture-book/aburahaya/"},
abhHondaT:{t:"Honda釣り倶楽部 魚図鑑 タカハヤ",u:"https://www.honda.co.jp/fishing/picture-book/takahaya/"},
abhBouz:{t:"市場魚貝類図鑑（ぼうずコンニャク）「アブラハヤ」",u:"https://www.zukan-bouz.com/syu/%E3%82%A2%E3%83%96%E3%83%A9%E3%83%8F%E3%83%A4"},
abhWiki:{t:"ウィキペディア「アブラハヤ」（細谷和海『増補改訂 日本の淡水魚』、田城ほか2010 魚類学雑誌57(1) ほかを引用）",u:"https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%96%E3%83%A9%E3%83%8F%E3%83%A4"},
abhTsuri:{t:"TSURI HACK「アブラハヤ」の釣り方・タカハヤとの見分け方",u:"https://tsurihack.com/1973"},
abhHiguchi:{t:"樋口文夫・渡辺勝敏（2005）横浜市を流れる河川におけるアブラハヤの遺伝的多様性と交雑．魚類学雑誌52(1):41-46",u:"https://www.jstage.jst.go.jp/article/jji1950/52/1/52_1_41/_article/-char/ja"},
abhHata:{t:"Hata H, Fujita T, Watanabe S, Hosoya K（2019）Current status of two closely related Phoxinus species in the Ishi river (Yamato River basin), Osaka．魚類学雑誌66(1):15-22",u:"https://agris.fao.org/search/en/records/675c33940ce2cede71d40a9e"},
abhChiba:{t:"千葉洋明（北里大学）科研費23580263「アブラハヤの排卵に伴う吻部伸長における生殖腺刺激ホルモンの役割」（2011-2013）",u:"https://kaken.nii.ac.jp/ja/grant/KAKENHI-PROJECT-23580263"},
abhSakai:{t:"Sakai H, Watanabe K, Goto A（2020）A revised generic taxonomy for Far East Asian minnow Rhynchocypris and dace Pseudaspius．Ichthyological Research 67:330-334",u:"https://link.springer.com/10.1007/s10228-019-00726-5"},
abhCof:{t:"Catalog of Fishes「Rhynchocypris steindachneri (Sauvage 1883)」",u:"https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=30493"}
});
Object.assign(FIGS,{
"abh-body":()=>figKeysK("アブラハヤの体（見分けのポイント）",{kind:"abura",vbK:"14 4 590 220",label:"番号付きのアブラハヤの図",marks:[[1,280,118,300,22],[2,474,123,500,206],[3,560,80,584,22],[4,315,176,280,206],[5,120,96,90,22]]},
["<b>体側の黒い縦帯</b>：細かい黒点が並び1本の帯に見える（茨城）","<b>細長い尾の付け根</b>：尾柄高は頭長の48%以下（Honda）","<b>尾びれの切れ込みが深い</b>（日本の淡水魚・TSURI HACK）","<b>しりびれの位置</b>：始まりが背びれの付け根の後端とほぼ同じ（茨城）","<b>鱗が細かい</b>：側線より上の横列鱗は20枚以上（Honda）"],"模式図。体はぬめりが強く、黄褐色。"),
"abh-compare":()=>figPair("アブラハヤとタカハヤ",[["アブラハヤ","コイ科 ヒメハヤ属",{kind:"abura",label:"アブラハヤの模式図"},"縦帯がはっきり。鱗が細かい。尾の付け根が細長い"],["タカハヤ","コイ科 ヒメハヤ属",{kind:"abura",type:"taka",label:"タカハヤの模式図"},"縦帯が不明瞭で黒点が目立つ。鱗が粗い。尾の付け根が太短い"]],"違いはHonda・TSURI HACK・三重県の資料。形は模式図。"),
"abh-key":()=>figBarsH("数字で見る違い",[["アブラハヤ：尾柄高／頭長（以下）",48,"var(--sea)"],["タカハヤ：尾柄高／頭長（以上）",50,"var(--r3)"],["アブラハヤ：横列鱗（以上）",20,"var(--sea)"],["タカハヤ：横列鱗（以下）",18,"var(--r3)"]],"％・枚","Honda釣り倶楽部「タカハヤ」。横列鱗は側線より上。"),
"abh-grow":()=>figBarsH("年齢と大きさ（長野）",[["1歳",5,"var(--r2)"],["2歳（成熟）",10,"var(--sea)"],["最大（神奈川・Honda）",15,"var(--r3)"]],"cm","長野県水産試験場は体長、最大は全長。最大20cmの記述もある（日本の淡水魚）。"),
"abh-season":()=>figGantt("アブラハヤの一年",[["産卵期",[[4,7,"var(--r3)"]]],["よく釣れる",[[4,10]]],["旬（ぼうずコンニャク）",[[1,3,"var(--ochre)"],[10,12,"var(--ochre)"]]]],"産卵はぼうずコンニャク・日本の淡水魚、釣期はHonda・TSURI HACK。"),
"abh-life":()=>figLifeG("アブラハヤの一生",[["卵","淵・平瀬の砂礫底","4〜7月","雌が頭から砂礫に潜って産む。集団産卵"],["仔魚","流れの弱い岸寄り","ふ化後","約1週間でふ化。浅いゆるい流れで群れる"],["幼魚","浅場の群れ","1歳で体長5cm","成長すると淵やよどみへ移る"],["成魚","淵・よどみ","2歳で10cm","満2年で成熟（長野）"]])
});
FISH.push({
id:"aburahaya",name:"アブラハヤ",kana:"あぶらはや 油鮠 ハヤ アブラッペ ニガハヤ アブラメ ヌメ ドロクソ ムギクソ ヤマガオ アッパヘ",group:"keiryu",
sci:"Rhynchocypris lagowskii steindachneri",author:"(Sauvage, 1883)",
en:"Downstream fatminnow",family:"コイ科 ヒメハヤ属",
base:"本州中部の川の上〜中流（長野・神奈川・茨城・三重の資料が中心）",
hero:{kind:"abura"},heroCap:"細かい黒点の縦帯とぬめる体",
rating:[0,0,1,2,3,3,3,3,3,2,1,0],spawn:[4,5,6,7],
lead:"渓流から町の小川まで、淵やよどみに群れる小さなコイ科の魚。触るとぬるぬるするのが名の由来。ヤマメ釣りの外道として嫌われるが、子どもの川遊びでは一番の遊び相手。産卵期の雌は、鼻先が伸びて砂利に頭から潜る。",
profileSrc:["abhHonda","abhNagano","abhKanagawa","abhBouz","abhCof"],
profile:[
["和名","アブラハヤ（油鮠）[確]"],
["学名","<i>Rhynchocypris lagowskii steindachneri</i>。独立種 <i>R. steindachneri</i> とする扱いも [確]"],
["英名","Downstream fatminnow [確]"],
["分類","コイ目 コイ科 ヒメハヤ属 [確]"],
["大きさ","全長10cm前後。最大15cm（神奈川・Honda）[確]"],
["寿命","知見乏しい（要確認）。2歳で成熟 [確]"],
["旬","秋〜春 [確]"],
["主な釣り方","ノベザオのミャク釣り・ウキ釣り [確]"],
["食味","苦みがあるが、天ぷら・唐揚げで食べられる [確]"]
],
sections:[
{h:"分類と名前",html:`
<p>コイ目コイ科ヒメハヤ属 [確]。近縁種にタカハヤがいる [確]。</p>
<p><b>学名の変遷。</b><i>Phoxinus</i>、<i>Moroco</i> と属が移ってきた [確]。</p>
<p><b>今の属。</b><i>Rhynchocypris</i> は <i>Phoxinus</i> から分けられた属 [確]。</p>
<p><b>種か亜種か。</b>大陸の <i>R. lagowskii</i> の亜種とも、独立種とも扱われる [説]。</p>
<p><b>タイプ産地。</b>原記載の標本は琵琶湖のもの [確]。</p>
<p><b>名前の由来。</b>ぬめりが多く「油をぬったハヤ」から [説]。</p>
<p><b>ハヤ。</b>ウグイ・オイカワなどもまとめて呼ぶ総称 [確]。</p>
<div class="tbl"><table><tr><th>呼び名</th><th>地域</th></tr><tr><td>アブラッペ</td><td>秋田</td></tr><tr><td>ニガハヤ</td><td>栃木</td></tr><tr><td>アブラメ</td><td>岐阜</td></tr><tr><td>ヌメ</td><td>兵庫・丹波</td></tr></table></div>
<p class="note">地方名はぼうずコンニャクによる [確]。</p>`,src:["abhBouz","abhKanagawa","abhCof","abhSakai","abhWiki"]},
{h:"形態と見分け方",html:`
<figure class="fig" data-fig="abh-body"></figure>
<p><b>体。</b>細長く、ぬめりが強い [確]。</p>
<p><b>色。</b>黄褐色で腹は白い [確]。</p>
<p><b>縦帯。</b>体側中央に黒い帯と金色の帯 [確]。</p>
<p><b>鱗。</b>小さく細かい [確]。</p>
<p><b>雌の吻。</b>産卵期の雌は鼻先がへら状に伸びる [確]。</p>
<figure class="fig" data-fig="abh-compare"></figure>
<p><b>タカハヤとの差。</b>アブラハヤは縦帯が明瞭で尾の付け根が細長い [確]。</p>
<p><b>尾びれ。</b>アブラハヤの方が深く切れ込む [確]。</p>
<figure class="fig" data-fig="abh-key"></figure>
<p><b>ウグイ類との差。</b>しりびれの始まりが前寄り [確]。</p>
<p class="note">両種は混同されやすい。尾の付け根と鱗で見る [経]。</p>`,src:["abhIbaraki","abhWiki","abhHondaT","abhTsuri","abhMie","abhNagano"]},
{h:"分布と生息環境",html:`
<p><b>国内。</b>日本海側は青森〜福井、太平洋側は青森〜岡山 [確]。</p>
<p><b>北海道。</b>1970年代後半に記録。道南で国内外来種として定着 [確]。</p>
<p><b>海外。</b>朝鮮半島の日本海側などに分布するとされる [説]。</p>
<p><b>すむ所。</b>川の上〜中流の淵やよどみ。山地の湖沼にも [確]。</p>
<p><b>長野。</b>最も上は渓流域。下流でも普通に見られる [確]。</p>
<p><b>タカハヤと。</b>同じ川ではタカハヤの方が上流側にすむ [確]。</p>
<p><b>人工の川。</b>護岸に強く、コンクリートの川で優占種になることも [確]。</p>
<p class="note">神奈川県では湧水の減少で姿を消しつつあり、準絶滅危惧 [確]。</p>`,src:["abhHonda","abhWiki","abhBouz","abhNagano","abhHondaT","abhKanagawa"]},
{h:"生活史",html:`
<p><b>産卵期。</b>4〜7月。春から初夏 [確]。</p>
<p><b>産卵場。</b>淵や平瀬の砂礫・砂泥底に集団で産む [確]。</p>
<p><b>産み方。</b>雌は砂礫に頭から潜り込んで産卵する [確]。</p>
<figure class="fig" data-fig="abh-life"></figure>
<p><b>ふ化。</b>約1週間。仔魚は流れの弱い所で群れる [確]。</p>
<p><b>移動。</b>育つと流れのある所や淵へ移る [確]。</p>
<figure class="fig" data-fig="abh-grow"></figure>
<p><b>成長。</b>1年で体長5cm、2年で10cm（長野）[確]。</p>
<p><b>成熟。</b>満2年で成熟する（長野）[確]。</p>
<p class="note">寿命の調査は確認できず（要確認）。近縁のタカハヤは3歳前後 [確]。</p>`,src:["abhBouz","abhWiki","abhNagano","abhHonda","abhHondaT"]},
{h:"食性と行動",html:`
<p><b>雑食。</b>付着藻類、水生昆虫、落下昆虫を食べる [確]。</p>
<p><b>貪欲。</b>何でも食べるので外道になりやすい [確]。</p>
<p><b>群れ。</b>流れのゆるい淀みや淵にまとまって群れる [確]。</p>
<p><b>水温。</b>低水温を好むとされる [説]。</p>
<figure class="fig" data-fig="abh-season"></figure>
<p class="note">季節ごとの胃の中身を調べた研究は確認できず（要確認）。</p>`,src:["abhNagano","abhIbaraki","abhKanagawa","abhWiki"]}
],
calSrc:["abhHonda","abhBouz","abhTsuri"],
calendar:{rows:[
["1","低水温","淵の底","中","×","—"],
["2","低水温","淵の底","中","×","—"],
["3","動き出す","淵・よどみ","中","△","ミャク釣り"],
["4","産卵期の始まり","淵・平瀬","中","○","ミャク・ウキ"],
["5","産卵期","淵・平瀬","中","◎","ミャク・ウキ"],
["6","産卵期","淵・よどみ","小〜中","◎","ミャク・ウキ"],
["7","産卵期の終わり","淵・よどみ","小〜中","◎","ミャク・ウキ"],
["8","稚魚が群れる","淵・岸寄り","小〜中","◎","ウキ釣り"],
["9","活発","淵・よどみ","中","◎","ミャク・ウキ"],
["10","水温低下","淵","中","○","ミャク釣り"],
["11","食いが落ちる","淵の底","中","△","ミャク釣り"],
["12","低水温","淵の底","中","×","—"]],
note:"釣期は春〜秋（Honda）[確]。産卵期はぼうずコンニャク [確]。月ごとの評価は経験則 [経]。漁業権のある川では遊漁券が要る場合がある。渓流の禁漁期間は県・漁協ごとに違う（要確認）。"},
tactics:[
["ミャク釣り","4〜10月","淵の流れ込み・よどみ","日中","底〜中層","ノベザオ＋目印＋小さなオモリ、小バリ","川虫・アカムシ・ミミズ","群れの層に流し、目印の動きで合わせる [経]"],
["ウキ釣り","4〜10月","小川・淵の岸寄り","日中","中層","ノベザオ＋玉ウキ、3号程度の小バリ","糸ミミズ・練りエサ・魚肉ソーセージ","口が小さいので針は小さめ [確]"],
["小型ルアー","5〜9月","淵","日中","表層〜中層","極小スプーン・ワーム","—","タカハヤと同様に反応する [説]"],
["避けたいとき（渓流）","3〜9月","瀬・落ち込み","日中","—","大きめのハリ","大きめの川虫","淵やよどみを避け瀬を探る [経]"]],
tacticsNote:"ヤマメ・アマゴ釣りの外道として嫌われる（長野）[確]。仕掛けとエサはTSURI HACK [確]。漁業権・遊漁券・禁漁期間は川ごとに確認（要確認）。",
logic:[
{q:"「ハヤは淵にいる」",v:"裏付けあり",c:"k",a:"淀みや淵に群れることが各県の資料に共通する。",src:["abhNagano","abhWiki"]},
{q:"「瀬を釣ればハヤを避けられる」",v:"一部あり",c:"s",a:"成魚は淵・よどみに多い。瀬での釣れにくさは未検証。",src:["abhNagano","abhHonda"]},
{q:"「上流ほどタカハヤ」",v:"一部あり",c:"s",a:"同じ川ではタカハヤが上流側。大和川では上流と中流に分かれた。",src:["abhHondaT","abhHata"]},
{q:"「アブラハヤは苦くて食べられない」",v:"否定的",c:"s",a:"内臓を取れば天ぷら・唐揚げで食べられる。郷土料理もある。",src:["abhBouz","abhHonda"]},
{q:"「どこにでもいる雑魚」",v:"一部あり",c:"s",a:"三重では普通。神奈川では減って準絶滅危惧。",src:["abhMie","abhKanagawa"]}],
fishery:`
<p><b>漁業。</b>主な漁獲対象ではない。統計は確認できず [確]。</p>
<p><b>獲り方。</b>投網やもんどり（筌）で獲れる [確]。</p>
<p><b>郷土料理。</b>秋田県横手市の「ざっこ蒸し」などに使う [確]。</p>
<p><b>減少。</b>神奈川では都市化と湧水減で準絶滅危惧 [確]。</p>
<p><b>交雑。</b>横浜ではタカハヤの移入で遺伝子の混じりが見つかった [確]。</p>
<p><b>規制。</b>外来生物法の特定外来生物ではない（要確認）[説]。</p>
<p><b>放流しない。</b>北海道では国内外来種。生きたまま他の川へ移さない [確]。</p>
<p class="note">漁業権・遊漁券・禁漁期間は県・漁協ごとに確認（要確認）。</p>`,
fisherySrc:["abhMie","abhBouz","abhKanagawa","abhHiguchi","abhWiki","envIASReg"],
food:`
<p><b>旬。</b>秋〜春 [確]。</p>
<p><b>身。</b>白身で骨はやわらかい [確]。</p>
<p><b>苦み。</b>内臓がとても苦いので取り除く [確]。</p>
<p><b>料理。</b>しょうゆ煮・塩焼き・天ぷら・唐揚げ [確]。</p>
<p><b>ぬめり。</b>体表のぬめりが嫌われる理由の一つ [確]。</p>
<p class="note">川魚は寄生虫のおそれがある。生食は避け、よく加熱する [経]。</p>`,
foodSrc:["abhBouz","abhHonda","abhNagano"],
stories:[
{h:"産卵期に鼻が伸びる",b:"排卵した雌は吻が伸びる。生殖腺刺激ホルモンが吻に水を吸わせて伸ばすと分かった。",f:"春に鼻の長いハヤが釣れたら、産卵直前の雌。",src:["abhChiba","abhNagano"],c:"確"},
{h:"砂利に頭から潜る",b:"雌は砂礫の中に頭から潜り込んで産卵する。へら状の上あごが役立つ。",f:"春の平瀬の砂利底は産卵場かもしれない。",src:["abhNagano"],c:"確"},
{h:"北海道に渡ったハヤ",b:"もとは本州の魚。1970年代後半に北海道で記録され、道南で定着した。",f:"釣った魚をよその川に放さない。",src:["abhWiki"],c:"確"},
{h:"横浜で起きた交雑",b:"タカハヤが持ち込まれた水系で、27個体中1個体にタカハヤ型のDNA。",f:"見た目では分からない混じりがある。",src:["abhHiguchi"],c:"確"},
{h:"上流と中流ですみ分け",b:"大阪の大和川水系では、上流と中流で2種に分かれ、交わっていなかった。",f:"同じ川でも、場所で釣れるハヤが違う。",src:["abhHata"],c:"確"},
{h:"高野山の焼き串の魚",b:"高野山の「大師焼串の魚」の伝説の魚とされる。",f:"身近な川魚が、古くから伝承に登場する。",src:["abhBouz"],c:"説"}],
mysteries:[
"種か亜種か、学名の扱いは定まっていない [説]",
"寿命と年齢ごとの成長は長野以外の知見乏しい",
"タカハヤとの雑種がどこまで広がっているかは不明",
"季節ごとの食べ物の変化は要確認",
"神奈川などで減った原因の詳しい検証は知見乏しい"],
mysterySrc:["abhCof","abhNagano","abhHiguchi","abhKanagawa"],
allSrc:["abhNagano","abhKanagawa","abhMie","abhIbaraki","abhHonda","abhHondaT","abhBouz","abhWiki","abhTsuri","abhHiguchi","abhHata","abhChiba","abhSakai","abhCof","envIASReg"]
});
