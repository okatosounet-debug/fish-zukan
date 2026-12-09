DRAW.hanakajika=o=>DRAW.kajika(Object.assign({},o,{tone:o.tone||"chu",label:o.label||"ハナカジカのイラスト"})).split("#54503e").join("#4c4a40").split("#8a8466").join("#8c8670").split("#a6a185").join("#9c937a");
Object.assign(SRC,{
hnkGoto75:{t:"後藤晃（1975）ハナカジカ Cottus nozawae Snyderの生態的・形態的分岐－I．産卵習性及び初期発育過程．北海道大学水産学部研究彙報26(1):31-37",u:"https://eprints.lib.hokudai.ac.jp/repo/huscap/all/23545/26(1)_P31-37.pdf"},
hnkGoto75b:{t:"後藤晃（1975）ハナカジカ Cottus nozawae Snyderの生態的・形態的分岐－II．成魚の形態及び分布について．北海道大学水産学部研究彙報26(1):39-48",u:"https://eprints.lib.hokudai.ac.jp/repo/huscap/all/23546/26(1)_P39-48.pdf"},
hnkGoto80:{t:"Goto A（1980）Geographic distribution and variations of two types of Cottus nozawae in Hokkaido, and morphological characteristics of C. amblystomopsis from Sakhalin．魚類学雑誌27(2):97-105",u:"https://www.jstage.jst.go.jp/article/jji1950/27/2/27_2_97/_article/-char/en"},
hnkGoto98:{t:"Goto A（1998）Life-history variations in the fluvial sculpin, Cottus nozawae, along the course of a small mountain stream．Environmental Biology of Fishes 52:203-212",u:"https://link.springer.com/article/10.1023/A:1007347631573"},
hnkYagami:{t:"Yagami T, Goto A（2000）Patchy distribution of a fluvial sculpin, Cottus nozawae, in the Gakko River system at the southern margin of its native range．Ichthyological Research 47:277-286",u:"https://link.springer.com/doi/10.1007/BF02674251"},
hnkNakaji:{t:"Nakajima S, Sueyoshi M, Hirota SK ほか（2021）A strategic sampling design revealed the local genetic structure of cold-water fluvial sculpin．Heredity 127:413-422",u:"https://www.nature.com/articles/s41437-021-00468-z"},
hnkIwate:{t:"いわてレッドデータブック「ハナカジカ」",u:"https://www2.pref.iwate.jp/~hp0316/rd/rdb/06tansuigyo/0763.html"},
hnkAomori:{t:"青森県（2020）青森県の希少な野生生物 青森県レッドデータブック2020年版「ハナカジカ」（執筆 佐原雄二）",u:"https://www.pref.aomori.lg.jp/soshiki/kankyo/shizen/files/RDB2020_zenbu.pdf"},
hnkKoto:{t:"コトバンク「ハナカジカ」（日本大百科全書・小学館の図鑑NEO 魚）",u:"https://kotobank.jp/word/%E3%81%AF%E3%81%AA%E3%81%8B%E3%81%98%E3%81%8B-1577824"},
hnkHidaka:{t:"日高山脈山岳センター「日高山脈の動物 ハナカジカ」",u:"https://hidakasanmyaku-sangakucenter.jp/hanakajika/"},
hnkAsahi:{t:"国土交通省 旭川開発建設部「大雪ダムの生き物 ハナカジカ」",u:"https://www.hkd.mlit.go.jp/as/tisui/ho928l0000001te9.html"},
hnkCAS:{t:"Eschmeyer's Catalog of Fishes「Cottus nozawae Snyder, 1911」",u:"https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=43079"},
hnkWpE:{t:"Wikipedia英語版「Cottus nozawae」",u:"https://en.wikipedia.org/wiki/Cottus_nozawae"}
});
Object.assign(FIGS,{
"hnk-body":()=>figKeysK("ハナカジカの体（見分けのポイント）",{kind:"hanakajika",vbK:"0 -22 600 252",label:"番号付きのハナカジカの図",marks:[[1,126,130,112,208],[2,196,116,250,-6],[3,160,172,196,214],[4,186,54,160,-6],[5,330,110,360,214]]},
["<b>えらぶたに3本のとげ</b>。一番上が太く上に曲がる（ニッポニカ）","<b>胸びれ上部のすじが枝分かれ</b>する（岩手RDB）","<b>腹びれの褐色の突起が縞</b>をつくる（岩手RDB）","背びれは2つ。<b>鱗はない</b>（日高山脈山岳センター）","体は茶褐色で<b>ごま状の斑紋</b>。濃さは川で違う（岩手RDB）"],"模式図。斑紋の濃さは場所で差が大きい。"),
"hnk-compare":()=>figPair("ハナカジカと似た魚",[["ハナカジカ","カジカ科 カジカ属",{kind:"hanakajika",label:"ハナカジカの模式図"},"一生を川で。胸びれのすじ13〜15本"],["エゾハナカジカ","カジカ科 カジカ属",{kind:"kajika",tone:"utsu",label:"エゾハナカジカの模式図"},"子が海へ下る。すじ15〜17本"],["カジカ大卵型","カジカ科 カジカ属",{kind:"kajika",tone:"dai",label:"カジカ大卵型の模式図"},"本州中部にもすむ。胸びれは枝分かれしない"]],"すじの数は日高山脈山岳センター、カジカとの違いは岩手RDBによる。"),
"hnk-egg":()=>figBarsH("雌1尾の卵の数（北海道南部）",[["ハナカジカ（少ない側）",122,"var(--r3)"],["ハナカジカ（多い側）",722,"var(--r3)"],["小卵型（少ない側）",550,"var(--sea)"],["小卵型（多い側）",3566,"var(--sea)"]],"粒","後藤（1975）。小卵型はのちにエゾハナカジカとされた（Goto 1980）。"),
"hnk-temp":()=>figThermo("ハナカジカと夏の水温",[[14.3,"子が広がる元の川の平均最高水温"],[20,"これを超えない川にすむ（岩手）"]],"14.3℃と流れ込む先の20.0℃はNakajimaほか（2021）、空知川上流の値。"),
"hnk-season":()=>figGantt("ハナカジカの一年（北海道）",[["産卵期",[[4,5,"var(--r3)"]]],["雄が卵を守る",[[4,5]]],["渓流釣りで混じる",[[6,9,"var(--sea)"]]]],"産卵期は後藤（1975）。釣期は経験則 [経]。"),
"hnk-life":()=>figLifeG("ハナカジカの一生",[["卵","平瀬の石の下","4〜5月","直径約3mmの卵。雄が守る"],["仔魚","ふ化","全長7.6〜7.8mm","大きな卵黄をもつ。海へ下らず産卵場に残る"],["稚魚","岸寄り","浅場・小さな淵","川の縁の浅い所で育つ"],["成魚","中流〜上流","体長7〜15cm","瀬と淵尻の石の間にすむ。雄が大きい"]])
});
FISH.push({
id:"hanakajika",name:"ハナカジカ",kana:"はなかじか 花鰍 花杜父魚 カジカ Nozawa's river sculpin Wrinklehead sculpin",group:"keiryu",
sci:"Cottus nozawae",author:"Snyder, 1911",
en:"Nozawa's river sculpin",family:"カジカ科 カジカ属",
base:"北海道と東北地方北部の川の中流〜上流（本州中部にはいない）",
hero:{kind:"hanakajika"},heroCap:"大きな頭と胸びれ。鱗のない茶褐色の体",
rating:[1,1,1,2,2,3,4,4,4,3,2,1],spawn:[4,5],
lead:"北の冷たい清流の石の下にすむカジカ。一生を川で過ごし、氷期の生き残りとされる。",
profileSrc:["hnkCAS","hnkKoto","hnkIwate","hnkGoto75"],
profile:[
["和名","ハナカジカ（花鰍）[確]"],
["学名","<i>Cottus nozawae</i> [確]"],
["英名","Nozawa's river sculpin [確]"],
["分類","カジカ科 カジカ属 [確]"],
["大きさ","体長7〜12cmが多い。最大15cmほど [確]"],
["寿命","知見乏しい（要確認）"],
["産卵期","4〜5月（北海道南部）[確]"],
["主な釣り方","渓流のミャク釣り・探り釣り [経]"]
],
sections:[
{h:"分類と名前",html:`
<p>カジカ科カジカ属。日本固有種とされる [確]。</p>
<p><b>記載。</b>1911年、スナイダーが記載した [確]。</p>
<p><b>基準産地。</b>札幌の石狩川 [確]。</p>
<p><b>種小名。</b>北海道の水産官Shunjiro Nozawaにちなむ [確]。</p>
<p><b>一度は同種。</b>カジカと同じ種とされた時期がある [確]。</p>
<p><b>二つの型。</b>北海道には大卵型と小卵型がいた [確]。</p>
<p><b>今の扱い。</b>小卵型はエゾハナカジカ。本種は大卵型だけ [確]。</p>
<p class="note">「花」の由来は知見乏しい（要確認）。</p>`,src:["hnkCAS","hnkWpE","hnkGoto75","hnkGoto80","hnkHidaka"]},
{h:"形態と見分け方",html:`
<figure class="fig" data-fig="hnk-body"></figure>
<p><b>体形。</b>頭が大きく平たい。体は太い [確]。</p>
<p><b>とげ。</b>前鰓蓋骨に3本。最上のとげは上に曲がる [確]。</p>
<p><b>鱗。</b>ない。背びれは2つ [確]。</p>
<p><b>色。</b>茶褐色や灰褐色。体に4つの斑紋 [確]。</p>
<figure class="fig" data-fig="hnk-compare"></figure>
<p><b>カジカとの差。</b>胸びれ上部のすじが分かれる [確]。</p>
<p><b>腹びれ。</b>褐色の突起が縞模様になる [確]。</p>
<p><b>エゾハナカジカ。</b>横帯が細く、尾の付け根も細い [確]。</p>
<p><b>数える。</b>胸びれのすじ13〜15。エゾハナは15〜17 [確]。</p>
<p class="note">雄の腹びれ内側には小さな骨の突起がある [確]。</p>`,src:["hnkKoto","hnkIwate","hnkHidaka","hnkGoto75b"]},
{h:"分布と生息環境",html:`
<p><b>範囲。</b>北海道と東北地方北部の川 [確]。</p>
<p><b>本州。</b>岩手のほぼ全域、宮城北部、青森南部 [確]。</p>
<p><b>北海道。</b>中流〜上流に途切れず分布する [確]。</p>
<p><b>南の縁。</b>月光川水系では上流の支流に点々といる [説]。</p>
<p><b>水温。</b>夏も20℃を超えない冷たい川 [確]。</p>
<figure class="fig" data-fig="hnk-temp"></figure>
<p><b>決め手。</b>夏の最高水温が低いほど多い [確]。</p>
<p><b>底。</b>砂泥〜石礫。大小の浮き石が欠かせない [確]。</p>
<p><b>本流より支流。</b>東北では流れの緩い支流が中心 [確]。</p>
<p class="note">国外（サハリン・朝鮮半島）の扱いは資料で違う。要確認。</p>`,src:["hnkKoto","hnkIwate","hnkAomori","hnkYagami","hnkGoto98","hnkNakaji","hnkWpE"]},
{h:"生活史",html:`
<figure class="fig" data-fig="hnk-season"></figure>
<p><b>産卵。</b>4月下旬〜5月中旬、平瀬の石の下 [確]。</p>
<p><b>卵。</b>産んだ卵の直径2.6〜3.3mm [確]。</p>
<figure class="fig" data-fig="hnk-egg"></figure>
<p><b>卵の数。</b>雌1尾で122〜722粒と少ない [確]。</p>
<p><b>仔魚。</b>全長7.6〜7.8mmでふ化。海へ下らない [確]。</p>
<p><b>稚魚。</b>岸寄りの浅場や小さな淵で育つ [確]。</p>
<figure class="fig" data-fig="hnk-life"></figure>
<p><b>場所で違う。</b>上流ほど密度が高く、小さいうちに熟す [確]。</p>
<p><b>下流側。</b>成長が速く、大きく遅く熟す [確]。</p>
<p class="note">年齢ごとの体長と寿命は要確認。</p>`,src:["hnkGoto75","hnkKoto","hnkGoto98"]},
{h:"食性と行動",html:`
<p><b>食べ物。</b>水生昆虫が中心の肉食 [確]。</p>
<p><b>ほか。</b>流れてくる陸の昆虫、小魚、サケの卵 [確]。</p>
<p><b>定住。</b>標識魚の多くは1年以上同じ場所にいた [確]。</p>
<p><b>遺伝子。</b>差が出るのは15〜27kmほどの距離 [確]。</p>
<p><b>流れの向き。</b>冷たい川から温かい川へ子が広がる [確]。</p>
<p class="note">昼と夜の動きの違いは知見乏しい。</p>`,src:["hnkGoto75b","hnkHidaka","hnkAsahi","hnkGoto98","hnkNakaji"]}
],
calSrc:["hnkGoto75","hnkIwate"],
calendar:{rows:[
["1","低水温","淵・石の下","中","×","—"],
["2","低水温","淵・石の下","中","×","—"],
["3","成熟","瀬の石の下","中","△","—"],
["4","産卵期","平瀬の石の下","中","×","（産卵期は控える）"],
["5","産卵期","平瀬の石の下","中","×","（産卵期は控える）"],
["6","摂餌","瀬・淵尻","小〜中","○","ミャク釣り"],
["7","摂餌","瀬・淵尻","小〜中","◎","ミャク釣り・探り釣り"],
["8","摂餌","瀬・淵尻","小〜中","◎","ミャク釣り・探り釣り"],
["9","摂餌","瀬・淵尻","中","○","渓流釣りの外道"],
["10","摂餌","瀬・淵尻","中","△","渓流釣りの外道"],
["11","水温低下","淵・石の下","中","×","—"],
["12","低水温","淵・石の下","中","×","—"]],
note:"産卵期は後藤（1975）[確]。月ごとの評価は経験則 [経]。"},
tactics:[
["ミャク釣り","6〜9月","中流〜上流の瀬・浮き石","日中〜夕方","底","渓流竿・ナイロン0.6〜1号・ガン玉・袖針","川虫・ミミズ","石のすき間に餌を入れる [経]"],
["探り釣り","7〜8月","浅い平瀬","日中","底","短い延べ竿＋ハリだけ","川虫","石の陰に餌を落とす [経]"],
["渓流釣りの外道","解禁中","ヤマメ・イワナの瀬","日中","底","渓流のエサ釣り仕掛け","川虫・イクラ","底を引くと掛かる [経]"],
["フライ（ニンフ）","7〜9月","流れの緩い支流","日中","底","#3〜4ロッド・重めのニンフ","—","まれに掛かる程度 [経]"],
["投げ釣り","—","本州中部の砂浜","—","—","—","—","海にはいない。対象外 [経]"]],
tacticsNote:"狙って釣る人は少なく、多くは外道 [経]。小さく、すむ範囲も狭い。写真を撮ったら元の石へ戻す [経]。東北では環境省の絶滅のおそれのある地域個体群。青森ではAランク、岩手ではBランク [確]。漁業権・遊漁券・禁漁期間は川と漁協ごとに要確認。北海道の川はサケ・マスの採捕禁止区域が多い（要確認）。外来生物法の対象ではない在来種（要確認）。別の川へ移さない [経]。",
logic:[
{q:"「ハナカジカは一生川で暮らす」",v:"支持",c:"s",a:"仔魚は産卵場に残る。海へ下るのは別種のエゾハナカジカ。",src:["hnkGoto75","hnkGoto80","hnkAomori"]},
{q:"「冷たい川でないとすめない」",v:"支持",c:"s",a:"夏の最高水温が密度を最もよく説明した。南の縁では上流の支流だけに残る。",src:["hnkYagami","hnkIwate"]},
{q:"「カジカは石の下からあまり動かない」",v:"支持",c:"s",a:"標識した魚の多くが1年以上同じ区間で再捕された。",src:["hnkGoto98"]},
{q:"「上流の小さいのは子ども」",v:"一部否定",c:"s",a:"上流ほど小さいうちに熟す。小さくても親の場合がある。",src:["hnkGoto98"]}],
fishery:`
<p><b>漁業。</b>漁業の対象としての統計は確認できず（要確認）。</p>
<p><b>国の評価。</b>東北の個体群は絶滅のおそれのある地域個体群 [確]。</p>
<p><b>青森。</b>県南の一部の上流だけ。Aランク [確]。</p>
<p><b>岩手。</b>Bランク。多くの場所で減っている [確]。</p>
<p><b>脅威。</b>森林伐採・林道工事・ダム・河川改修 [確]。</p>
<p><b>北海道。</b>高い密度の川も多く、すぐの絶滅の心配は小さい [説]。</p>
<p><b>分断。</b>砂防ダムの上の群れは遺伝的多様性が低かった [確]。</p>
<p class="note">IUCNは低懸念（LC、2020年）[確]。</p>`,
fisherySrc:["hnkAomori","hnkIwate","hnkNakaji","hnkWpE"],
food:`
<p><b>料理。</b>から揚げ・汁物・佃煮にする [確]。</p>
<p><b>生食。</b>川の魚は寄生虫の恐れ。加熱する [経]。</p>
<p><b>持ち帰り。</b>東北では保護の対象。持ち帰らない [経]。</p>
<p class="note">味の比較研究は知見乏しい。</p>`,
foodSrc:["hnkKoto"],
stories:[
{h:"氷期の生き残り",b:"東北の個体群は氷期の遺存種とされる。",f:"冷たい支流に取り残された小さな群れ。",src:["hnkIwate"],c:"説"},
{h:"一つの種が二つに",b:"昔のハナカジカには卵の大小2型がいた。",f:"小卵型はサハリンのエゾハナカジカと同じ種とされた。",src:["hnkGoto75","hnkGoto80"],c:"確"},
{h:"卵は少なく大きく",b:"本種の卵黄は小卵型の5倍以上。",f:"海へ行かず、すぐ川底で暮らせる大きな子を産む。",src:["hnkGoto75"],c:"確"},
{h:"子は冷たい川から来る",b:"遺伝子の流れは平均14.3℃の川から20.0℃の川へ。",f:"冷たい支流が群れの供給源になっている。",src:["hnkNakaji"],c:"確"},
{h:"サケの卵も食べる",b:"大雪ダムの調査で、サケの卵も食べるとされた。",f:"流れてくる陸の昆虫も食べる。",src:["hnkAsahi","hnkHidaka"],c:"確"},
{h:"住む場所で大人の大きさが違う",b:"上流は小さく早く熟し、下流は大きく遅く熟す。",f:"密度の差が原因の一つとされる。",src:["hnkGoto98"],c:"説"}],
mysteries:[
"寿命と年齢ごとの成長は要確認",
"東北の個体群の系統関係は未解決",
"「花」の名の由来は知見乏しい",
"温暖化で南の縁の群れがどうなるかは不明",
"サケの卵をどれだけ食べるかは知見乏しい"],
mysterySrc:["hnkIwate","hnkYagami"],
allSrc:["hnkGoto75","hnkGoto75b","hnkGoto80","hnkGoto98","hnkYagami","hnkNakaji","hnkIwate","hnkAomori","hnkKoto","hnkHidaka","hnkAsahi","hnkCAS","hnkWpE"]
});
PLANNED.push(["サビハゼ","ハゼ科"],["オキトラギス","トラギス科"],["フエフキダイ","フエフキダイ科"],["ヨコスジフエダイ","フエダイ科"],["ギンポ","ニシキギンポ科"],["クラカケトラギス","トラギス科"],["ニセクロホシフエダイ","フエダイ科"],["シマドジョウ","ドジョウ科","kawa"],["アブラボテ","コイ科","kawa"],["イトモロコ","コイ科","kawa"]);
