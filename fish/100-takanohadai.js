DRAW.takanoha=function(o){const t=o.type||"tk",c="tk"+(++gid),P={tk:["#9aa3ab","#eceee9","#c8693a","#e0b84a"],migi:["#cfcabd","#f1eee6","#2b2b2b","#a8a598"],yuda:["#b8ad98","#efe9dc","#7a4a2a","#c9a46a"]}[t]||["#9aa3ab","#eceee9","#c8693a","#e0b84a"];const B="M40,122 C50,92 90,56 170,48 C260,42 380,70 450,100 L470,106 L470,132 L450,138 C380,160 270,176 180,174 C100,172 52,152 40,128 Z",F=`fill="${P[3]}" fill-opacity=".7" stroke="var(--fish-line)" stroke-width="1"`;let s=`<defs><linearGradient id="${c}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P[0]}"/><stop offset=".55" stop-color="${P[0]}"/><stop offset="1" stop-color="${P[1]}"/></linearGradient><clipPath id="${c}c"><path d="${B}"/></clipPath><clipPath id="${c}t"><path d="M466,108 C500,92 540,70 572,58 C552,92 548,108 556,119 C548,130 552,146 572,180 C540,168 500,146 466,130 Z"/></clipPath></defs><path ${F} d="M150,50 L170,22 L300,44 L310,52 Z"/><path ${F} d="M300,52 L312,38 L440,86 L452,98 Z"/><path ${F} d="M330,166 L338,184 L440,142 L448,136 Z"/><path ${F} d="M466,108 C500,92 540,70 572,58 C552,92 548,108 556,119 C548,130 552,146 572,180 C540,168 500,146 466,130 Z"/>`;if(t==="tk"){s+=`<g clip-path="url(#${c}t)">`;[[512,96],[536,84],[530,112],[552,100],[516,128],[540,142],[556,160],[548,124]].forEach(p=>{s+=`<circle cx="${p[0]}" cy="${p[1]}" r="4.2" fill="#fff" stroke="#888" stroke-width=".8"/>`;});s+=`</g>`;}s+=`<path d="${B}" fill="url(#${c})" stroke="var(--fish-line)" stroke-width="1.2"/><g clip-path="url(#${c}c)">`;const n=t==="yuda"?6:8,d=t==="yuda"?30:70;for(let k=0;k<n;k++){const x=120+k*(t==="yuda"?56:44);s+=`<path d="M${x},30 L${x+d},190" stroke="${P[2]}" stroke-width="${t==="migi"?15:12}" opacity=".78"/>`;}s+=`<path d="M60,70 L96,170" stroke="${P[2]}" stroke-width="9" opacity=".7"/></g><path d="M120,126 C150,118 190,122 205,132 C190,148 160,154 120,134 Z" fill="${P[3]}" fill-opacity=".55" stroke="var(--fish-line)"/><path d="M124,134 L200,158 M124,137 L190,165" stroke="var(--fish-line)" stroke-width="1.6"/><path d="M112,70 C98,100 98,140 114,164" fill="none" stroke="var(--fish-line)" opacity=".6"/>`;s+=t==="migi"?`<ellipse cx="44" cy="124" rx="7" ry="4.5" fill="#c8332a"/>`:`<path d="M40,124 L52,126" stroke="var(--fish-line)" stroke-width="1.6"/>`;s+=`<circle cx="78" cy="104" r="7" fill="var(--eye)" stroke="var(--fish-line)"/><circle cx="77" cy="104" r="3.4" fill="#13212b"/>`;(o.marks||[]).forEach(m=>{s+=mark(m);});return `<svg viewBox="${o.vbK||"20 10 570 190"}" role="img" aria-label="${o.label||"タカノハダイのイラスト"}">${s}</svg>`;};
Object.assign(SRC,{
tkhBouz:{t:"市場魚貝類図鑑（ぼうずコンニャク）「タカノハダイ」",u:"https://www.zukan-bouz.com/syu/%E3%82%BF%E3%82%AB%E3%83%8E%E3%83%8F%E3%83%80%E3%82%A4"},
tkhMoto:{t:"畑晴陵・本村浩之（2016）奄美群島徳之島から得られたタカノハダイ Cheilodactylus zonatus．Nature of Kagoshima 42:279-287",u:"https://www.museum.kagoshima-u.ac.jp/staff/motomura/2016_05_Takanohadai.pdf"},
tkhAkita:{t:"秋田県 公開資料「タカノハダイ」（男鹿市船川港での採捕記録）",u:"https://www.pref.akita.lg.jp/uploads/public/archive_0000006923_00/takanohadai.pdf"},
tkhSano:{t:"Sano M, Moyer JT（1985）三宅島の同所性タカノハダイ科2種の深さ分布と食性．魚類学雑誌 32(2):239-247（FishBase文献情報）",u:"https://fishbase.de/references/FBRefSummary.php?id=37324"},
tkhTerr:{t:"Matsumoto K（2001）Overlapping territory of a benthophagous fish, Goniistius zonatus．Ecological Research 16(4):715-726",u:"https://doi.org/10.1046/j.1440-1703.2001.00428.x"},
tkhGill:{t:"Matsumoto K, Kohda M（2001）Differences in gill raker morphology between two local populations of Goniistius zonatus．Ichthyological Research 48(3):269-273",u:"https://ibl.kb.nl/article/0000000021097/48/3/7/lang/uk"},
tkhAssoc:{t:"Matsumoto K, Kohda M, Yanagisawa Y（1999）Size-dependent feeding association of two wrasses with the morwong, Goniistius zonatus．Ichthyological Research 46:57-65",u:"https://link.springer.com/article/10.1007/BF02674948"},
tkhLudt:{t:"Ludt WB, Burridge CP, Chakrabarty P（2019）A taxonomic revision of Cheilodactylidae and Latridae．Zootaxa 4585(1):121-141",u:"https://repository.lsu.edu/biosci_pubs/4862"},
tkhEno:{t:"伊藤寿茂ほか（新江ノ島水族館）（2008）相模湾生息魚種に対するホンソメワケベラの掃除行動の水槽内観察．動物園水族館雑誌 49(2)",u:"https://www.jaza.jp/literatures/1026"},
tkhHonda:{t:"Honda釣り倶楽部 魚図鑑 タカノハダイ",u:"https://www.honda.co.jp/fishing/picture-book/takanohadai/"},
tkhHack:{t:"TSURI HACK タカノハダイを釣って食べた記事",u:"https://tsurihack.com/7983"},
tkhBoso:{t:"房総爆釣通信「タカノハダイ 魚の生態・海水編」",u:"https://bosobakucho.jp/fishing-seitaiumi/takanohadai/"},
tkhChiba:{t:"千葉県・千葉海区漁業調整委員会「船釣りをする遊漁者の皆さんへ」（令和6年8月1日現在）",u:"https://www.pref.chiba.lg.jp/suisan/documents/yuugyonomakieduri2.pdf"},
tkhFb:{t:"FishBase Goniistius zonatus（Spottedtail morwong）",u:"https://fishbase.se/summary/6586"}
});
Object.assign(FIGS,{
"tkh-body":()=>figKeysK("タカノハダイの体（見分けのポイント）",{kind:"takanoha",type:"tk",vbK:"0 -10 600 245",label:"番号付きのタカノハダイの図",marks:[[1,536,100,580,26],[2,250,100,250,216],[3,44,124,22,196],[4,180,46,136,8],[5,180,152,196,222]]},
["<b>尾びれの白い点</b>：同属の2種と分ける決め手（畑・本村）","<b>斜めの帯</b>：鷹の羽の模様。6〜9本と数え方で違う（畑・本村・秋田県・Honda）","<b>小さな口</b>：上あごは目の前縁に届かない（畑・本村）","<b>盛り上がった背</b>：頭の後ろで背がせり出す（ぼうずコンニャク）","<b>太い胸びれの下側</b>：下の6本が太い。体を支える（畑・本村・Honda）"],"模式図。帯の色は生きているとき蜜柑色（畑・本村）。"),
"tkh-compare":()=>figPair("タカノハダイと同属の2種",[["タカノハダイ","タカノハダイ科 タカノハダイ属",{kind:"takanoha",type:"tk",label:"タカノハダイの模式図"},"尾に白点。最大45cm"],["ミギマキ","タカノハダイ科 タカノハダイ属",{kind:"takanoha",type:"migi",label:"ミギマキの模式図"},"尾に白点なし。体長30cm前後。唇が赤い（要確認）"],["ユウダチタカノハ","タカノハダイ科 タカノハダイ属",{kind:"takanoha",type:"yuda",label:"ユウダチタカノハの模式図"},"尾に白点なし。帯の形が違う（要確認）"]],"尾の白点の有無は畑・本村（2016）。ミギマキの大きさはぼうずコンニャク。帯と唇の細部は要確認。形は模式図。"),
"tkh-size":()=>figBarsH("大きさの目安",[["最大全長（FishBase・Honda）",45,"var(--ochre)"],["なわばり調査の最大（全長）",34,"var(--sea)"],["成熟の目安Lm（FishBase）",26,"var(--r2)"],["秋田の採捕魚（体長の最大）",19.1,"var(--sea)"],["なわばり調査の最小（全長）",12,"var(--sea)"]],"cm","なわばり調査はMatsumoto（2001）。秋田は2007年12月の3尾。Lmは推定値 [説]。"),
"tkh-season":()=>figGantt("タカノハダイの一年",[["産卵・推定",[[10,12,"var(--r2)"]]],["稚魚が網に",[[2,2,"var(--sea)"]]],["釣期",[[11,12],[1,3]]],["旬・推定",[[4,9,"var(--ochre)"]]],["秋田の記録",[[10,12,"var(--sea)"]]]],"産卵期・稚魚・旬はぼうずコンニャクの推定。釣期はHonda。秋田は1975〜2007年の4回の記録。"),
"tkh-wrasse":()=>figBarsH("タカノハダイについて歩くベラの全長",[["アカササノハベラ（最大）",17,"var(--r2)"],["アカササノハベラ（最小）",9,"var(--r2)"],["ホシササノハベラ（最大）",12,"var(--sea)"],["ホシササノハベラ（最小）",7.5,"var(--sea)"]],"cm","Matsumoto ほか（1999）。宇和海。タカノハダイが掘り出した小動物をベラが食べる。")
});
FISH.push({
id:"takanohadai",name:"タカノハダイ",kana:"たかのはだい 鷹羽鯛 鷹羽魚 タカッパ たかっぱ キッコリ キコリ キシャンコウ ションベンタレ ヒダリマキ シカウオ ムコナカセ 婿泣かせ",
sci:"Goniistius zonatus",author:"(Cuvier, 1830)",
en:"Spottedtail morwong",family:"タカノハダイ科 タカノハダイ属",
base:"本州中部の太平洋側の浅い岩礁（相模湾・房総・伊豆）。生態の数字は三宅島と宇和海（愛媛）",
hero:{kind:"takanoha",type:"tk"},heroCap:"鷹の羽の帯と、尾の白い星",
rating:[2,2,2,1,1,1,1,1,1,1,2,2],spawn:[10,11,12],
lead:"堤防や磯でよく見る、斜めの帯の魚。底の砂ごと吸い込み、えらで小動物をこして食べる。釣れても外道扱いで、「婿泣かせ」の名もある。だが手当てしだいでおいしい。",
profileSrc:["tkhBouz","tkhMoto","tkhFb","tkhHonda"],
profile:[
["和名","タカノハダイ（鷹羽鯛）[確]"],
["学名","<i>Goniistius zonatus</i> (Cuvier, 1830) [確]"],
["別の学名","<i>Cheilodactylus zonatus</i> [確]"],
["英名","Spottedtail morwong [確]"],
["分類","タカノハダイ科 タカノハダイ属 [確]"],
["大きさ","全長40cm前後、最大約45cm [確]"],
["寿命","知見乏しい（要確認）"],
["旬","ほぼ一年中。4〜9月とも冬ともいう [説]"],
["主な釣り方","磯・堤防のウキ釣り、探り釣り（外道）[確]"]
],
sections:[
{h:"分類と名前",html:`
<p>タカノハダイ科タカノハダイ属 [確]。同属に、ミギマキとユウダチタカノハがいる [確]。</p>
<p><b>属名がゆれる。</b><i>Goniistius</i> と <i>Cheilodactylus</i> の両方が使われる [確]。</p>
<p><b>科もゆれる。</b>本来のタカノハダイ科は南アフリカの2種だけ、とする研究がある [確]。</p>
<p><b>その場合。</b>日本の種は別の科（Latridae）に近いとされる [説]。和名の科は今もタカノハダイ科 [確]。</p>
<p><b>名前。</b>斜めの縞を鷹の羽に見立てた [確]。江戸時代の『和漢三才図会』にも載る [確]。</p>
<p><b>学名の意味。</b><i>zonatus</i> は「帯のある」[確]。</p>
<p class="note">「ムコナカセ」は、婿に出すと泣くほどまずい、の意味 [確]。三崎や伊豆の呼び名。</p>`,src:["tkhBouz","tkhMoto","tkhLudt"]},
{h:"形態と見分け方",html:`
<figure class="fig" data-fig="tkh-body"></figure>
<p><b>決め手は尾。</b>尾びれに白い点が散らばる [確]。同属の2種にはない [確]。</p>
<p><b>帯。</b>体に斜めの帯が6〜9本 [確]。数え方は資料で違う。</p>
<p><b>色。</b>背は藍色がかった灰色、帯は蜜柑色 [確]。背びれは黄色 [確]。</p>
<p><b>口。</b>小さく、歯は細かいブラシ状 [確]。</p>
<p><b>胸びれ。</b>下の6本が太い [確]。休むとき体を支える [確]。</p>
<figure class="fig" data-fig="tkh-compare"></figure>
<p><b>数。</b>背びれのとげ17本、側線の鱗58枚（徳之島の1尾）[確]。</p>
<p class="note">鱗はとても硬い [確]。</p>`,src:["tkhMoto","tkhAkita","tkhHonda","tkhBouz"]},
{h:"分布と生息環境",html:`
<p><b>国内。</b>津軽海峡〜九州南岸、瀬戸内海 [確]。伊豆・小笠原・琉球にも [確]。</p>
<p><b>南は少ない。</b>奄美の記録は徳之島で3例目 [確]。</p>
<p><b>北の記録。</b>秋田では1975〜1982年に3回 [確]。2007年12月に3尾まとまって獲れた [確]。</p>
<p><b>海外。</b>台湾、朝鮮半島、済州島、香港 [確]。</p>
<p><b>すみか。</b>海藻の生えた浅い岩礁 [確]。堤防から見えるほどの浅場にも来る [確]。</p>
<p><b>水深。</b>多くは1〜15m [説]。</p>
<p class="note">北で記録が増えているかは要確認。</p>`,src:["tkhMoto","tkhAkita","tkhBouz","tkhHonda"]},
{h:"生活史",html:`
<p><b>産卵期。</b>10〜12月ごろと推定 [説]。秋〜冬とする解説もある [説]。</p>
<p><b>卵。</b>直径1mmほどの浮く卵とされる [説]。</p>
<p><b>稚魚。</b>浮遊物について育つ [確]。2月ごろから定置網に入る [説]。</p>
<p><b>着底。</b>初夏にタイドプールで見られる [説]。育つと深みへ移る [説]。</p>
<p><b>成熟。</b>全長26cmほどで成熟するとの推定 [説]。</p>
<figure class="fig" data-fig="tkh-size"></figure>
<figure class="fig" data-fig="tkh-season"></figure>
<p class="note">年齢と成長、産卵行動の野外記録は知見乏しい（要確認）。</p>`,src:["tkhBouz","tkhBoso","tkhHonda","tkhFb","tkhTerr"]},
{h:"食性と行動",html:`
<p><b>食べ物。</b>ヨコエビやエビ・カニなど小さな底の動物 [確]。三宅島の研究。</p>
<p><b>昼に食べる。</b>主に昼間に食事する [確]。</p>
<p><b>食べ方。</b>底の砂や藻ごと口に入れ、えらでこす [確]。</p>
<p><b>えらは場所で変わる。</b>宇和海の2地点で、えらの「くし」の形が違った [確]。小さな餌が多い所では目が細かい [確]。</p>
<p><b>珍しい食事。</b>流れ藻に付いたトビウオの卵を大量に食べた例がある [確]。</p>
<p><b>なわばり。</b>餌場をなわばりとして守る [確]。全長12〜34cmの魚を調べた [確]。</p>
<p><b>大きさで違う。</b>ある場所では大小が重なって暮らした [確]。別の場所では大きい魚が同じ大きさの魚を追い出した [確]。</p>
<p><b>ベラがついて歩く。</b>掘り出された小動物をササノハベラ2種が食べる [確]。</p>
<figure class="fig" data-fig="tkh-wrasse"></figure>
<p class="note">釣り場の胃の中身を割合で示した本州の研究は未確認（要確認）。</p>`,src:["tkhSano","tkhMoto","tkhGill","tkhTerr","tkhAssoc"]}
],
calSrc:["tkhHonda","tkhBouz","tkhHack"],
calendar:{rows:[
["1","低水温期","浅い岩礁","中〜大","○","ウキ釣り・探り釣り"],
["2","稚魚が現れ始める","浅い岩礁","中〜大","○","ウキ釣り・探り釣り"],
["3","低水温期","浅い岩礁","中〜大","○","ウキ釣り・探り釣り"],
["4","水温上昇","藻場の岩礁","中","△","探り釣り"],
["5","活動期","藻場の岩礁","中","△","探り釣り"],
["6","若魚が浅場へ","タイドプール・藻場","小〜中","△","探り釣り"],
["7","活動期","藻場の岩礁","小〜中","△","探り釣り・ちょい投げ"],
["8","活動期","藻場の岩礁","小〜中","△","探り釣り・ちょい投げ"],
["9","活動期","藻場の岩礁","中","△","探り釣り"],
["10","産卵期（推定）","岩礁","中〜大","△","ウキ釣り"],
["11","産卵期（推定）","岩礁","中〜大","○","ウキ釣り"],
["12","産卵期（推定）","岩礁","中〜大","○","ウキ釣り・探り釣り"]],
note:"釣期の晩秋〜3月はHonda [確]。産卵期と稚魚はぼうずコンニャクの推定 [説]。評価は経験則 [経]。"},
tactics:[
["ウキ釣り","11〜3月","磯・堤防の岩礁","日中","底近く","磯竿＋ウキ＋細めのハリス","オキアミ","メジナ・クロダイ釣りで掛かる [確]"],
["探り釣り","通年","堤防の際・テトラ","日中","底","軽いオモリの胴突き","オキアミ・ゴカイ類","足元の藻の際を探す [経]"],
["サビキ釣り","秋〜冬","漁港・堤防","日中","底近く","サビキ仕掛け","アミコマセ","アジ狙いの外道 [確]"],
["ちょい投げ","7〜10月","岩礁まじりの砂地","日中","底","短竿＋小型天秤","アオイソメ","根のきわに置く [経]"],
["磯の底釣り","秋〜冬","地磯","日中","底","イシダイ用の仕掛け","貝（ムール貝など）","イシダイ狙いの外道 [確]"]],
tacticsNote:"釣り方はHonda・TSURI HACK [確]。専門に狙う人は少ない [確]。まき餌の量や場所は県で決まりがある（千葉県の例）。地元の規則は要確認。",
logic:[
{q:"「タカノハダイが釣れると本命が来ない」",v:"経験則のみ",c:"e",a:"千葉県のジンクスとして紹介される。研究はない。",src:["tkhBouz"]},
{q:"「浅場に多い」",v:"裏付けあり",c:"k",a:"浅い岩礁にすみ、堤防から見える浅場にも来る。",src:["tkhBouz","tkhMoto"]},
{q:"「夜は釣れない」",v:"一部あり",c:"s",a:"主に昼間に食べると報告がある。夜釣りの調査は未確認。",src:["tkhSano","tkhMoto"]},
{q:"「冬が釣期」",v:"一部あり",c:"s",a:"Hondaは晩秋〜3月。秋田の記録も10〜12月。冬の水温との関係は未確認。",src:["tkhHonda","tkhAkita"]},
{q:"「まずい魚」",v:"否定的",c:"s",a:"白身で年中おいしいとする図鑑もある。扱いが悪いと臭みが出る。",src:["tkhBouz","tkhHonda"]}],
fishery:`
<p><b>獲り方。</b>刺し網・定置網 [確]。</p>
<p><b>イセエビ網で混ざる。</b>イセエビやサザエを狙う刺し網で多く獲れる [確]。</p>
<p><b>主産地。</b>徳島県 [確]。</p>
<p><b>値段。</b>とても安い。冬に入荷が多いが、不安定 [確]。</p>
<p><b>加工。</b>徳島県南部で塩干しやみりん干しを作る [確]。</p>
<p class="note">国の資源評価は見つからなかった（要確認）。IUCNは低懸念 [確]。</p>`,
fisherySrc:["tkhBouz","tkhFb"],
food:`
<p><b>旬。</b>極端に味が落ちる時期はない [説]。冬がうまいとの声もある [説]。</p>
<p><b>身。</b>透明感のある白身。皮は厚く、熱に強い [確]。</p>
<p><b>締め方。</b>扱いが悪いと臭みが出る [確]。すぐに血抜きし、内臓とえらを取る [経]。</p>
<p><b>冷やし方。</b>海水氷で冷やす [経]。</p>
<p><b>鱗。</b>とても硬い。熱湯をかけてからこそげる [確]。</p>
<p><b>料理。</b>刺身・焼霜造り・煮つけ・フライ・みそ汁 [確]。</p>
<p><b>郷土の味。</b>長崎の「湯がけ」、高知・徳島の「焼き切り」 [確]。</p>
<p class="note">頭の近くの赤い部分は、味に問題ない [確]。</p>`,
foodSrc:["tkhBouz","tkhHack"],
stories:[
{h:"ベラのお供つき",b:"タカノハダイが底を掘ると、ササノハベラ2種がついて歩く。こぼれた小動物を食べる。",f:"タカノハダイの近くでベラがよく釣れるかもしれない。",src:["tkhAssoc"],c:"確"},
{h:"えらは食卓に合わせて変わる",b:"宇和海の2地点で、えらのくしの形が違った。小さな餌が多い所では細かい。",f:"同じ種でも、海ごとに道具を持ちかえている。",src:["tkhGill","tkhMoto"],c:"確"},
{h:"トビウオの卵をむさぼる",b:"屋久島近くでは、流れ藻に付いたトビウオの卵を大量に食べた。",f:"普段は底の小動物でも、季節の大ごちそうは逃さない。",src:["tkhMoto"],c:"確"},
{h:"掃除屋さんの常連",b:"新江ノ島水族館の水槽で、ホンソメワケベラに掃除された回数は48回。クエの55回に次いで多かった。",f:"体についた寄生虫を落としてもらう魚。",src:["tkhEno"],c:"確"},
{h:"本当は別の科かも",b:"本来のタカノハダイ科は南アフリカの2種だけ、という研究がある。",f:"日本のタカノハダイは、名前の科から外れるかもしれない。",src:["tkhLudt"],c:"説"},
{h:"秋田にも来る",b:"秋田県男鹿では2007年12月に3尾がまとめて獲れた。それまでは単発の記録だけ。",f:"日本海側の北でも出会うことがある。",src:["tkhAkita"],c:"確"}],
mysteries:[
"産卵の場所と行動の野外記録は知見乏しい [確]",
"年齢・成長・寿命は知見乏しい [確]",
"臭みが出る原因は要確認 [説]",
"ミギマキとの自然交雑の頻度は要確認。八丈島で雑種らしい例がある [確]",
"北の海での記録が増えているかは要確認 [説]"],
mysterySrc:["tkhMoto","tkhAkita","tkhBouz"],
allSrc:["tkhBouz","tkhMoto","tkhAkita","tkhSano","tkhTerr","tkhGill","tkhAssoc","tkhLudt","tkhEno","tkhHonda","tkhHack","tkhBoso","tkhChiba","tkhFb"]
});
