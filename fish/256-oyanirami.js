GROUPS.find(g=>g.id==="kawa").f.push("ケツギョ科");
DRAW.oyanirami=o=>{const c="oyn"+(++gid),F=`fill="#6b5a3e" fill-opacity=".85" stroke="var(--fish-line)" stroke-width="1" stroke-linejoin="round"`;let s=`<defs><linearGradient id="${c}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3d29"/><stop offset=".55" stop-color="#8a7650"/><stop offset="1" stop-color="#d8cba8"/></linearGradient></defs><path ${F} d="M150,52 L158,20 L174,46 L186,14 L200,42 L214,12 L228,40 L242,14 L256,42 L270,20 L282,46 C320,30 370,34 404,70 L398,84 C360,64 300,60 150,60 Z"/><path ${F} d="M290,196 L300,224 C330,232 370,220 400,180 L392,170 C360,190 320,198 290,196 Z"/><path ${F} d="M418,100 C450,74 500,70 530,90 C548,116 548,150 530,174 C500,192 450,186 418,160 Z"/><path d="M36,128 C38,96 70,56 150,48 C250,40 350,60 420,104 L426,130 L420,156 C350,196 250,214 150,208 C80,202 40,166 36,128 Z" fill="url(#${c})" stroke="var(--fish-line)" stroke-width="1.3"/>`;[190,240,290,340,385].forEach((x,i)=>{s+=`<path d="M${x},${58+i*4} C${x-8},110 ${x-6},160 ${x+4},${200-i*6}" stroke="#3b3020" stroke-width="${16-i*2}" opacity=".35" fill="none"/>`;});s+=`<path d="M84,112 L52,146 M90,120 L72,168" stroke="#3b3020" stroke-width="3" opacity=".6"/><path ${F} d="M170,200 C190,222 214,236 240,240 C226,222 206,206 186,196 Z"/><path ${F} d="M196,126 C222,114 250,112 272,118 C250,130 222,138 198,138 Z"/><path d="M140,58 C122,98 124,160 144,200" fill="none" stroke="var(--fish-line)" stroke-width="1.2" opacity=".7"/><circle cx="156" cy="104" r="15" fill="#e9d9a8" stroke="var(--fish-line)" stroke-width="1"/><circle cx="156" cy="104" r="10" fill="#13213a"/><path d="M36,128 C50,146 70,150 92,140" fill="none" stroke="var(--fish-line)" stroke-width="1.6"/><circle cx="94" cy="100" r="15" fill="var(--eye)" stroke="var(--fish-line)" stroke-width="1.1"/><circle cx="93" cy="100" r="7.5" fill="#13212b"/><circle cx="90" cy="97" r="2" fill="#fff"/>`;(o.marks||[]).forEach(m=>{s+=mark(m);});return `<svg viewBox="${o.vbK||"16 0 560 260"}" role="img" aria-label="${o.label||"オヤニラミのイラスト"}">${s}</svg>`;};
Object.assign(SRC,{
oynBouz:{t:"市場魚貝類図鑑（ぼうずコンニャク）「オヤニラミ」",u:"https://www.zukan-bouz.com/syu/%E3%82%AA%E3%83%A4%E3%83%8B%E3%83%A9%E3%83%9F"},
oynHonda:{t:"Honda釣り倶楽部 釣り魚図鑑「オヤニラミ」",u:"https://www.honda.co.jp/fishing/picture-book/oyanirami/"},
oynWikiJ:{t:"Wikipedia（日本語）「オヤニラミ」",u:"https://ja.wikipedia.org/wiki/%E3%82%AA%E3%83%A4%E3%83%8B%E3%83%A9%E3%83%9F"},
oynHan:{t:"Han KH, Park JT, Kim BM ほか（2000）Spawning behavior and early life history of Aucha perch, Coreoperca kawamebari from Korea. Korean J Ichthyol 12(2):129-136",u:"https://koreascience.or.kr/article/JAKO200027236817022.page"},
oynShimane:{t:"川島隆寿・山根恭道「江川水系出羽川におけるオヤニラミ生息状況調査」島根県水産試験場 事業報告（1989年調査）",u:"https://www.pref.shimane.lg.jp/industry/suisan/shinkou/suigi/publish/jigyouhou/1989/index.data/198903-33.pdf"},
oynAichi:{t:"愛知県「平成28年度 愛知県外来種調査結果の概要」オヤニラミ",u:"https://www.pref.aichi.jp/uploaded/life/158170_242903_misc.pdf"},
oynTojo:{t:"東條凜・三内悠吾・大下遼・大澤遥介（2023）滋賀県琵琶湖淀川水系岩倉川で確認された国内外来魚オヤニラミ．Ichthy, Natural History of Fishes of Japan 37:1-5",u:"https://www.museum.kagoshima-u.ac.jp/ichthy/INHFJ_2023_037_001.pdf"},
oynOshita:{t:"太下蓮・永安由弥・伊藤玄（2025）東京都荒川水系における国内外来種オヤニラミの初記録．Ichthy, Natural History of Fishes of Japan 54:42-44",u:"https://www.museum.kagoshima-u.ac.jp/ichthy/INHFJ_2025_054_042.pdf"},
oynRL2010:{t:"環境省（2010）改訂レッドリスト 付属説明資料 汽水・淡水魚類",u:"https://ikilog.biodic.go.jp/rdbdata/files/explanatory_pdf/21fish.pdf"},
oynRL2013:{t:"環境省 第4次レッドリスト（2013）汽水・淡水魚類 新旧対照表",u:"https://www.env.go.jp/press/files/jp/21445.pdf"}
});
Object.assign(FIGS,{
"oyn-body":()=>figKeysK("オヤニラミの体（見分けのポイント）",{kind:"oyanirami",vbK:"6 -16 580 290",label:"番号付きのオヤニラミの図",marks:[[1,156,104,150,250],[2,80,124,40,236],[3,240,120,300,262],[4,214,14,330,-4],[5,480,130,540,240]]},
["えらぶたの上に<b>目のような斑紋</b>（ぼうず）","目から<b>斜め後ろに黒い線</b>が走る（模式図）","<b>褐色の横帯</b>。色はよく変わる（Honda）","背びれは<b>棘の部分が長い</b>。メバルに似る（Honda）","<b>尾びれの後ろは丸い</b>（模式図）"],"模式図。体は平たく、口が大きい。全長は普通8cm前後（Honda）。"),
"oyn-compare":()=>figPair("えらぶたに黒い点のある川の魚",[["オヤニラミ","ケツギョ科 オヤニラミ属",{kind:"oyanirami",label:"オヤニラミの模式図"},"斑紋は縁取りのある「目玉」。尾は丸い"],["ブルーギル","サンフィッシュ科 ブルーギル属",{kind:"gill",label:"ブルーギルの模式図"},"えらぶたの先が黒く伸びる。尾は二叉"]],"ブルーギルは特定外来生物（国立環境研究所）。オヤニラミは在来地では絶滅危惧種。"),
"oyn-early":()=>figBarsH("ふ化後の育ち（全長mm・韓国の飼育）",[["ふ化直後",5.4,"var(--r1)"],["5日目（卵黄なくなる）",6.5,"var(--sea)"],["22日目（稚魚）",11.5,"var(--r2)"],["32日目",13.1,"var(--r3)"]],"mm","Han ほか（2000）。水温18〜22℃で、ふ化まで約194時間。"),
"oyn-size":()=>figBarsH("大きさのめやす（全長cm）",[["飼育1年（成熟）",6.5,"var(--r1)"],["ふつう",8,"var(--sea)"],["飼育3年",10,"var(--ochre)"],["最大",15,"var(--r3)"]],"cm","飼育は Wikipedia 日本語版の例。ふつうは Honda、最大は Wikipedia（Honda は14cm）。"),
"oyn-season":()=>figGantt("オヤニラミの一年（在来域）",[["産卵",[[4,9,"var(--r2)"]]],["産卵の盛期",[[5,6,"var(--r3)"]]],["雄が卵を守る",[[5,7,"var(--sea)"]]],["釣りやすい時期",[[5,10,"var(--ochre)"]]]],"産卵と釣期は Honda、ぼうずコンニャク。雄の保護期間は盛期に合わせた目安。")
});
FISH.push({
id:"oyanirami",name:"オヤニラミ",kana:"おやにらみ 親睨 ヨツメ カワメバル ミコウオ ネラミ セイベイ ミズクリセイベエ ヨルメヒルメ Japanese perch Coreoperca kawamebari",
sci:"Coreoperca kawamebari",author:"(Temminck & Schlegel, 1843)",
en:"Japanese perch",family:"ケツギョ科 オヤニラミ属",group:"kawa",
base:"在来の東の端は京都府の桂川（保津川）・由良川水系。本州中部の東海・関東・滋賀では国内外来",
hero:{kind:"oyanirami"},heroCap:"えらぶたの「目玉」で四つ目に見える。川のメバル",
rating:[0,0,0,1,2,2,3,3,2,1,0,0],spawn:[4,5,6,7,8,9],
lead:"雄が卵を守る川の小さなスズキ形魚。在来地では絶滅危惧、東では外来という二つの顔を持つ。",
profileSrc:["oynBouz","oynHonda","oynRL2013"],
profile:[
["和名","オヤニラミ（親睨）[確]"],
["学名","<i>Coreoperca kawamebari</i> [確]"],
["英名","Japanese perch [確]"],
["分類","ケツギョ科 オヤニラミ属 [確]"],
["大きさ","ふつう全長8cm前後。最大14〜15cm [確]"],
["寿命","5歳前後。飼育で10年以上も [説]"],
["産卵期","4〜9月。盛期は5〜6月 [確]"],
["主な釣り方","ミャク釣り・小型ルアー [確]"],
["保全","環境省 絶滅危惧IB類（2013年〜）[確]"]
],
sections:[
{h:"分類と名前",html:`
<p>ケツギョ科オヤニラミ属 [確]。</p>
<p><b>記載。</b>1843年、テミンクとシュレーゲル [確]。</p>
<p><b>属名。</b>Coreoperca は「朝鮮のパーチ」の意味 [説]。</p>
<p><b>種小名。</b>kawamebari は「カワメバル」から [確]。</p>
<p><b>和名。</b>斑紋が親を睨む子のようだから [説]。</p>
<p><b>地方名。</b>ヨツメ（岡山）、ミコウオ（兵庫）、セイベイ（福岡）など [確]。</p>
<p><b>珍しさ。</b>日本のスズキ形魚で数少ない純淡水魚 [確]。</p>
<p class="note">ケツギョ属（<i>Siniperca</i>）に入れる扱いもあり、学名は要確認。</p>`,src:["oynBouz","oynHonda","oynWikiJ"]},
{h:"形態と見分け方",html:`
<figure class="fig" data-fig="oyn-body"></figure>
<p><b>体形。</b>平たく、口が大きい [確]。</p>
<p><b>斑紋。</b>えらぶたの上に目のような斑紋 [確]。</p>
<p><b>色。</b>褐色の横縞。体色はよく変わる [確]。</p>
<p><b>姿。</b>海のメバルに似る [確]。</p>
<p><b>数。</b>側線のうろこ34〜38枚、背びれ軟条11 [確]。</p>
<figure class="fig" data-fig="oyn-compare"></figure>
<p class="note">朝鮮半島のコウライオヤニラミは別種。鱗やひれの数で分ける [確]。</p>`,src:["oynBouz","oynHonda","oynOshita","blgNies"]},
{h:"分布と生息環境",html:`
<p><b>在来。</b>桂川・由良川水系以西の本州 [確]。</p>
<p><b>ほか。</b>四国の北東部、九州の北部、朝鮮半島南部 [確]。</p>
<p><b>外来。</b>滋賀・愛知・三重・静岡・神奈川・東京などで記録 [確]。</p>
<p><b>東京。</b>多摩川で2001年、荒川水系で2020年に確認 [確]。</p>
<p><b>すみか。</b>澄んだ川の緩い流れ、小さな支流、農業用水路 [確]。</p>
<p><b>好み。</b>ヨシや倒木が水に張り出す所 [確]。</p>
<p><b>流れ。</b>島根の調査では流速15cm/秒以下の所 [確]。</p>
<p class="note">本州中部の外来群がどこまで広がるかは要確認。</p>`,src:["oynBouz","oynHonda","oynOshita","oynShimane","oynTojo"]},
{h:"生活史",html:`
<figure class="fig" data-fig="oyn-season"></figure>
<p><b>産卵。</b>ヨシなど植物の茎に卵を産む [確]。</p>
<p><b>卵の数。</b>1巣で250〜1,000個とされる [説]。</p>
<p><b>子守り。</b>雄がひれで水を送り、卵を守る [確]。</p>
<p><b>期間。</b>ふ化後10日まで雄が守った（韓国）[確]。</p>
<p><b>卵。</b>直径約2.4mm。18〜22℃で約8日でふ化 [確]。</p>
<figure class="fig" data-fig="oyn-early"></figure>
<p><b>成長。</b>飼育で1年6〜7cm、成熟する [説]。</p>
<figure class="fig" data-fig="oyn-size"></figure>
<p class="note">野外での年齢と成長の研究は知見乏しい。</p>`,src:["oynWikiJ","oynHan","oynHonda","oynBouz"]},
{h:"食性と行動",html:`
<p><b>餌。</b>水生昆虫、水辺の昆虫、甲殻類 [確]。</p>
<p><b>島根。</b>胃からカゲロウ、トビケラ、ミズムシ、クモ [確]。</p>
<p><b>大きさ。</b>体長5cm未満はカゲロウとトビケラだけ [確]。</p>
<p><b>縄張り。</b>雄も雌も縄張りを持つ [確]。</p>
<p><b>性格。</b>とても攻撃的 [確]。</p>
<p><b>隠れ家。</b>岸のヨシや木の根に隠れる [確]。</p>
<p class="note">冬の暮らし方は知見乏しい。</p>`,src:["oynShimane","oynBouz","oynHonda"]}
],
calSrc:["oynHonda","oynBouz"],
calendar:{rows:[
["1","越冬","深みの物陰","小","×","—"],
["2","越冬","深みの物陰","小","×","—"],
["3","—","緩い淵・ヨシ際","小","×","—"],
["4","産卵の始まり","ヨシ際・水草","小〜中","△","ミャク釣り"],
["5","産卵の盛期","ヨシ際・水草","小〜中","○","ミャク釣り・小型ルアー"],
["6","産卵の盛期","ヨシ際・水草","小〜中","○","ミャク釣り・小型ルアー"],
["7","産卵期","倒木・ワンド","小〜中","◎","ミャク釣り・小型ルアー"],
["8","産卵期","倒木・ワンド","小〜中","◎","ミャク釣り・小型ルアー"],
["9","産卵の終わり","倒木・ワンド","小〜中","○","ミャク釣り・小型ルアー"],
["10","—","緩い淵","小〜中","△","ミャク釣り"],
["11","—","深みの物陰","小","×","—"],
["12","越冬","深みの物陰","小","×","—"]],
note:"水温の高い5〜10月が釣りやすい [確]。卵を守る雄は釣らない配慮を [経]。"},
tactics:[
["ミャク釣り（ノベ竿）","5〜10月","在来域の川の緩流部・用水路","日中","物陰の中層〜底","ノベ竿2〜3m・道糸0.6〜0.8号・ハリス0.4号・小針（要確認）","キジ（ミミズ）。よく動くもの","ヨシの穴、倒木の際に落とす [確]"],
["チョウチン釣り","5〜10月","ヨシ帯の穴・ワンド","日中","物陰の中","短いノベ竿・ガン玉1個（要確認）","キジ","竿先の真下に餌を止める [確]"],
["ダウンショット","5〜10月","倒木・ワンド","日中","底近く","アジングロッド等・PE0.2〜0.3号・リーダー3〜4lb（要確認）","小型ワーム","動く物にしか反応しにくい [確]"],
["小型ルアー","5〜10月","ストラクチャー周り","朝夕・日中","表層〜中層","ライトロッド・ナイロン3〜4lb（要確認）","極小スプーン・ミノー","体長に近いミノーでも釣れる [確]"]],
tacticsNote:"在来域では絶滅危惧種。持ち帰らずリリースする [確]。釣った場所以外へ放さない [確]。府県や市町の条例で採捕禁止の所がある（例：島根県六日市町の高津川、1983年から）[確]。徳島・香川などに乱獲を規制する条例がある（要確認）。滋賀県は条例の指定外来種で、放流や無届けの飼育は罰則の対象（要確認）。漁業権・遊漁券・禁漁期は川ごとに要確認。ヨシ際は足場が悪い。単独で深みに入らない [経]。",
logic:[
{q:"「動く餌にしか食わない」",v:"おおむね支持",c:"k",a:"動きの良いキジが最も効くとされる。胃には虫が多い。",src:["oynHonda","oynShimane"]},
{q:"「ヨシ際の物陰に付く」",v:"支持的",c:"s",a:"張り出したヨシや竹が多い所ほど数が多かった。",src:["oynShimane"]},
{q:"「縄張りに入れば何でも襲う」",v:"一部支持",c:"s",a:"雌雄とも縄張りを持ち攻撃的。餌でなく追い払いの反応もありうる。",src:["oynBouz","oynHonda"]},
{q:"「どこの川にもいる在来の魚」",v:"否定的",c:"s",a:"在来は京都以西。東海・関東は放流由来の外来とされる。",src:["oynOshita","oynAichi"]},
{q:"「卵を守る雄は動かない」",v:"支持的",c:"s",a:"雄はふ化後10日まで守った。巣のそばに居続ける。",src:["oynHan","oynWikiJ"]}],
fishery:`
<p><b>漁業。</b>食用の漁業的価値はほぼない [確]。</p>
<p><b>減った理由。</b>河川改修、外来魚、観賞用の乱獲 [確]。</p>
<p><b>レッドリスト。</b>2010年にII類、2013年にIB類へ [確]。</p>
<p><b>愛知。</b>2004年ごろから見つかり、条例の公表種 [確]。</p>
<p><b>密度。</b>五条川上流で20地点中13地点、2.9尾/100㎡ [確]。</p>
<p><b>国。</b>国内由来の総合対策外来種 [確]。</p>
<p><b>起源。</b>飼育魚の放流とみられる [説]。</p>
<p class="note">最新のレッドリストの区分は要確認。外来生物法の特定外来生物ではない（要確認）。</p>`,
fisherySrc:["oynShimane","oynRL2010","oynRL2013","oynAichi","oynOshita","envIASReg"],
food:`
<p><b>食用。</b>食べる地方はないとされる [確]。</p>
<p><b>流通。</b>食用の流通はない [確]。</p>
<p><b>観賞魚。</b>人に慣れやすく人気 [確]。</p>
<p><b>持ち帰り。</b>在来域でも外来域でも勧めない [経]。</p>
<p class="note">外来の個体を生きたまま運ぶと、条例違反になる地域がある（要確認）。</p>`,
foodSrc:["oynBouz","oynShimane","oynTojo"],
stories:[
{h:"目が四つある魚",b:"えらぶたの斑紋。",f:"ヨツメ、ヨルメヒルメという地方名がある。",src:["oynWikiJ","oynBouz"],c:"確"},
{h:"子守りを押し付けられる",b:"雄が卵を守る巣。",f:"ムギツクがそこへ卵を産み、世話をさせる。",src:["oynBouz"],c:"確"},
{h:"在来では絶滅危惧、東では駆除",b:"同じ魚の二つの顔。",f:"愛知では電気ショッカーでの駆除が勧められる。",src:["oynAichi","oynRL2013"],c:"確"},
{h:"町の天然記念物",b:"島根県の高津川。",f:"1983年、六日市町が指定し採捕禁止に。",src:["oynShimane"],c:"確"},
{h:"東京の湧水の川にも",b:"荒川水系の落合川。",f:"2020年に確認。駆除後は支流だけに残る。",src:["oynOshita"],c:"確"},
{h:"ネット通販が入り口か",b:"滋賀の新しい生息地。",f:"観賞魚取引からの放流が疑われる。",src:["oynTojo"],c:"説"},
{h:"20尾/10mの密集地",b:"島根の出羽川の潜水調査。",f:"堰の上のトロ場に集中していた。",src:["oynShimane"],c:"確"}],
mysteries:[
"野外での年齢と成長は知見乏しい",
"外来群が在来の虫や魚へ与える影響は要確認",
"冬の居場所と行動は知見乏しい",
"属の扱い（オヤニラミ属かケツギョ属か）は要確認",
"各地の外来群の出どころ（遺伝的な由来）は要確認",
"ムギツクの卵が雄の子育てに与える損得は知見乏しい"],
mysterySrc:["oynWikiJ","oynAichi","oynTojo","oynBouz"],
allSrc:["oynBouz","oynHonda","oynWikiJ","oynHan","oynShimane","oynAichi","oynTojo","oynOshita","oynRL2010","oynRL2013","blgNies","envIASReg"]
});
