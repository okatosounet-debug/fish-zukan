GROUPS.find(g=>g.id==="other").f.push("ヤガラ科");
DRAW.yagara=o=>{const id="gyg"+(++gid),b=o.blue,c1=b?"#5d6f5a":"#c0503a",c2=b?"#a9b49a":"#e8957a",F=`fill="${b?"#b9b9a0":"#e9a088"}" fill-opacity=".85" stroke="var(--fish-line)" stroke-width="1" stroke-linejoin="round"`;let s=`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset=".5" stop-color="${c2}"/><stop offset=".75" stop-color="#efe3dc"/><stop offset="1" stop-color="#efe3dc"/></linearGradient></defs><path ${F} d="M392,111 L412,96 L438,104 L446,114 Z"/><path ${F} d="M392,129 L412,144 L438,136 L446,126 Z"/><path ${F} d="M252,126 L262,134 L270,126 Z"/><path ${F} d="M468,114 C484,104 496,100 506,96 L500,120 L506,144 C496,140 484,136 468,126 Z"/><path d="M500,120 C530,120 560,121 592,123" fill="none" stroke="${c1}" stroke-width="2.2" stroke-linecap="round"/><path d="M182,112 C230,106 330,104 420,108 C448,110 462,113 472,116 L472,124 C462,127 448,130 420,132 C330,136 230,134 182,128 Z" fill="url(#${id})" stroke="var(--fish-line)" stroke-width="1.3"/><path d="M34,116 L170,111 C180,110 188,110 196,111 L196,129 C188,130 180,130 170,129 L34,124 Z" fill="url(#${id})" stroke="var(--fish-line)" stroke-width="1.2"/><path d="M22,115 L36,114 L36,126 L22,125 Z" fill="${c1}" stroke="var(--fish-line)" stroke-width="1"/><path d="M24,120 L34,120" stroke="#2a1a14" stroke-width="1.4"/><path d="M196,112 C200,118 200,124 196,128" fill="none" stroke="var(--fish-line)" stroke-width="1.1" opacity=".6"/><path ${F} d="M200,124 L222,120 L216,132 Z"/><path d="M200,120 C300,118 400,119 470,120" fill="none" stroke="var(--fish-line)" stroke-width=".8" opacity=".45"/>`;if(b)[[60,116],[100,115],[230,112],[280,110],[330,109],[380,110],[150,114]].forEach(p=>{s+=`<circle cx="${p[0]}" cy="${p[1]}" r="2.4" fill="#5aa8d8"/>`;});else{for(let x=210;x<380;x+=14)s+=`<path d="M${x},106.5 l5,0" stroke="#7a2a1c" stroke-width="2.2"/>`;for(let x=446;x<470;x+=6)s+=`<path d="M${x},${121} l4,-2.5" stroke="#5a2014" stroke-width="1.4"/>`;}s+=`<circle cx="182" cy="116" r="6" fill="var(--eye)" stroke="var(--fish-line)" stroke-width="1.1"/><circle cx="181" cy="116" r="3" fill="#13212b"/><circle cx="179.8" cy="114.8" r="1" fill="#fff"/>`;(o.marks||[]).forEach(m=>{s+=mark(m);});return `<svg viewBox="${o.vbK||"10 78 590 84"}" role="img" aria-label="${o.label||(b?"アオヤガラ":"アカヤガラ")+"のイラスト"}">${s}</svg>`;};
Object.assign(SRC,{
aygBouz:{t:"市場魚貝類図鑑（ぼうずコンニャク）「アカヤガラ」",u:"https://www.zukan-bouz.com/syu/%E3%82%A2%E3%82%AB%E3%83%A4%E3%82%AC%E3%83%A9"},
aygHon:{t:"Honda釣り倶楽部 釣魚図鑑「アカヤガラ」",u:"https://www.honda.co.jp/fishing/picture-book/akayagara/"},
aygFb:{t:"FishBase「Fistularia petimba」",u:"https://www.fishbase.se/summary/Fistularia-petimba.html"},
aygFao:{t:"Fritzsche RA & Thiesfeld KG：Fistulariidae（FAO 種同定ガイド Bony Fishes）",u:"https://www.fao.org/4/x2400e/x2400e18.pdf"},
aygKng:{t:"神奈川県水産技術センター（2020）漁況情報・浜の話題 No.2020-15",u:"https://www.pref.kanagawa.jp/documents/25026/wadai20_15.pdf"},
aygKon:{t:"Kondylatos G ほか（2024）Life-history traits of Fistularia commersonii in Rhodes, Greece, with notes on F. petimba. Hydrobiology 3(3):183-208",u:"https://www.mdpi.com/2673-9917/3/3/13"},
aygCie:{t:"CIESM Atlas of Exotic Fishes in the Mediterranean 第2版「Fistularia petimba」",u:"https://ciesm.org/atlas/fishes_2nd_edition/Fistularia_petimba.pdf"},
aygTH:{t:"TSURI HACK「全長の3分の1が口！？高級魚アカヤガラは美味な魚」",u:"https://tsurihack.com/1166"},
aygWp:{t:"ウィキペディア日本語版「アカヤガラ」",u:"https://ja.wikipedia.org/wiki/%E3%82%A2%E3%82%AB%E3%83%A4%E3%82%AC%E3%83%A9"}
});
Object.assign(FIGS,{
"ayg-body":()=>figKeysK("アカヤガラの体（見分けのポイント）",{kind:"yagara",vbK:"10 44 590 152",label:"番号付きのアカヤガラの図",marks:[[1,28,120,40,60],[2,110,118,110,180],[3,290,106,250,60],[4,456,120,440,180],[5,560,121,560,60]]},
["<b>筒状の長い吻</b>。先に小さな口（Honda）","<b>頭が体の約3分の1</b>（ぼうずコンニャク）","<b>背中の正中線に骨板の列</b>。アオヤガラにはない（FAO）","<b>尾柄の側線に後ろ向きの鋭い棘</b>（FAO・Honda）","<b>尾びれ中央が糸状に長く伸びる</b>"],"模式図。骨板や棘の数は単純化している。"),
"ayg-compare":()=>figPair("アカヤガラと似た魚",[["アカヤガラ","ヤガラ科 ヤガラ属",{kind:"yagara",label:"アカヤガラの模式図"},"赤〜橙褐色。背に骨板。尾柄に棘。やや深い砂泥底"],["アオヤガラ","ヤガラ科 ヤガラ属",{kind:"yagara",blue:true,label:"アオヤガラの模式図"},"緑褐色に青い点や線。骨板も棘もない。浅い藻場・サンゴ礁"],["ダツ","ダツ科",{kind:"datsu",label:"ダツの模式図"},"両あごが長く歯が鋭い。吻は筒ではない"]],"アカ・アオの違いはFAO・Honda、ダツは本図鑑のページによる。"),
"ayg-size":()=>figBarsH("アカヤガラの大きさ",[["最大全長（FishBase・Honda）",200,"var(--r2)"],["普通の大きさの上限（FAO・CIESM）",100,"var(--sea)"],["地中海で調べた13尾の最大（Kondylatos ら）",59.2,"var(--ochre)"]],"cm","2mは最大記録。1mを超える個体は少ない（FishBase注記）。"),
"ayg-depth":()=>figBarsH("アカヤガラのすむ深さ",[["分布の最深（FishBase）",200,"var(--r2)"],["よくいる深さの下限（FishBase）",57,"var(--sea)"],["よくいる深さの上限（FishBase）",18,"var(--sea)"],["地中海初記録の刺し網（CIESM）",50,"var(--ochre)"]],"m","多くは水深10mより深い砂泥底（FAO）。"),
"ayg-season":()=>figGantt("アカヤガラの一年（文献ごと）",[["産卵期（Honda）",[[12,12,"var(--r3)"],[1,3,"var(--r3)"]]],["産卵期（九州・ウィキペディア）",[[5,8,"var(--r3)"]]],["よく釣れる（Honda）",[[6,7,"var(--sea)"],[10,12,"var(--sea)"]]],["旬（ぼうずコンニャク）",[[9,12],[1,2]]]],"産卵期は資料で食い違う。本州中部の産卵期は要確認。"),
"ayg-life":()=>figLifeG("アカヤガラの一生",[["卵","浮性卵","4〜5日で孵化","Honda"],["仔魚","浮遊","6〜7mm","大きな浮性卵から孵る（英語版ウィキペディア）"],["稚魚","浅い岩礁・サンゴ礁","—","物陰に隠れて育つ（Honda）"],["成魚","沖のやや深い岩礁・砂泥底","〜1m（最大2m）","大型はほぼ魚食"]])
});
FISH.push({
id:"akayagara",name:"アカヤガラ",kana:"あかやがら 赤矢柄 ヤガラ フエフキ シャクハチ クギウオ Red cornetfish",
sci:"Fistularia petimba",author:"Lacepède, 1803",
en:"Red cornetfish",family:"ヤガラ科 ヤガラ属",
base:"本州中部の太平洋岸（相模湾・東京湾口・房総〜熊野灘）の沖の岩礁まわりと砂泥底、水深200m以浅",
hero:{kind:"yagara"},heroCap:"筒の吻と、尾から伸びる長い糸",
rating:[1,1,1,1,1,2,2,1,1,2,2,2],spawn:[12,1,2,3],
lead:"体の3分の1が頭という細長い魚。筒の口で獲物を吸い込む。最大2m。身がわずかで「超高級魚」とも呼ばれる。",
profileSrc:["aygBouz","aygHon","aygFb","aygFao"],
profile:[
["和名","アカヤガラ [確]"],
["学名","<i>Fistularia petimba</i> [確]"],
["英名","Red cornetfish [確]"],
["分類","ヤガラ科 ヤガラ属 [確]"],
["大きさ","最大全長2m・4.7kg。普通は1mまで [確]"],
["寿命","知見乏しい（要確認）"],
["産卵期","12〜3月（Honda）。資料で異なる [説]"],
["主な釣り方","船の泳がせ釣り・ジギング（多くは外道）[確]"]
],
sections:[
{h:"分類と名前",html:`
<p>ヤガラ科ヤガラ属の大型種 [確]。</p>
<p><b>日本の仲間。</b>同じ科は本種とアオヤガラの2種だけ [確]。</p>
<p><b>名前。</b>矢の棒（簳）に似た形と赤い色から [説]。</p>
<p><b>呼び分け。</b>市場では単にヤガラ。アカはアオとの区別 [確]。</p>
<p><b>学名。</b>属名 <i>Fistularia</i> は笛の意味 [確]。</p>
<p><b>地方名。</b>フエフキ（下関）、シャクハチ（丹後）、クギウオ（宮津）[確]。</p>
<p class="note">異名に <i>F. serrata</i>・<i>F. villosa</i> がある [確]。</p>`,src:["aygBouz","aygHon"]},
{h:"形態と見分け方",html:`
<figure class="fig" data-fig="ayg-body"></figure>
<p><b>体。</b>細長い棒状で断面は丸い [確]。</p>
<p><b>頭。</b>体長の約3分の1を占める [確]。</p>
<p><b>口。</b>長い筒状の吻の先にある [確]。</p>
<p><b>色。</b>背は赤〜橙褐色、腹は銀白 [確]。</p>
<p><b>小棘。</b>成魚も体に小さな棘が残る [確]。</p>
<p><b>尾。</b>尾びれの中央が糸のように伸びる [確]。</p>
<figure class="fig" data-fig="ayg-compare"></figure>
<p><b>決め手。</b>背中の骨板と尾柄の棘があればアカ [確]。</p>
<p class="note">ぼうずコンニャクは「見分けがつかないほど似る」と書く。色で迷ったら骨板を見る [経]。</p>`,src:["aygFao","aygHon","aygBouz","aygCie"]},
{h:"分布と生息環境",html:`
<p><b>日本。</b>北海道〜九州、瀬戸内海、琉球列島、伊豆・小笠原 [確]。</p>
<p><b>世界。</b>インド・西太平洋と大西洋の暖かい海 [確]。</p>
<p><b>地中海。</b>1997年にスペイン南部で初記録 [確]。</p>
<p><b>その後。</b>イスラエル・トルコ・キプロスでも。定着は低調 [確]。</p>
<p><b>すみか。</b>沿岸〜沖合の砂泥底。多くは10m以深 [確]。</p>
<p><b>岩礁。</b>沖のやや浅い岩礁域にもすむ [確]。</p>
<figure class="fig" data-fig="ayg-depth"></figure>
<p><b>南の海。</b>熱帯では深場や冷たい湧昇域に多い [説]。</p>
<p class="note">本州中部での季節移動は知見乏しい。</p>`,src:["aygHon","aygFb","aygCie","aygBouz","aygFao"]},
{h:"生活史",html:`
<figure class="fig" data-fig="ayg-season"></figure>
<p><b>産卵期。</b>12〜3月とする資料がある [確]。</p>
<p><b>別の説。</b>九州で5〜8月とする資料も [説]。</p>
<p><b>卵。</b>浮性卵。4〜5日で孵化 [確]。</p>
<p><b>稚魚。</b>浅い岩礁やサンゴ礁で育つ [確]。</p>
<p><b>成長後。</b>沖の少し深い岩礁域へ移る [確]。</p>
<figure class="fig" data-fig="ayg-size"></figure>
<p><b>性比。</b>地中海の13尾では雌が多かった [確]。</p>
<p><b>増える力。</b>倍加時間1.4〜4.4年の推定 [説]。</p>
<figure class="fig" data-fig="ayg-life"></figure>
<p class="note">年齢・成長・成熟体長は本種では知見乏しい。</p>`,src:["aygHon","aygWp","aygKon","aygFb"]},
{h:"食性と行動",html:`
<p><b>食べ物。</b>小魚とエビ類 [確]。</p>
<p><b>大型。</b>ほぼ魚だけを食べる [確]。</p>
<p><b>吸い込み。</b>吻を隙間に差し込み、水ごと吸う [確]。</p>
<p><b>忍び寄り。</b>細い体で群れに近づき、一気に吸う [説]。</p>
<p><b>時間。</b>薄明・薄暮に活発とされる [説]。</p>
<p><b>栄養段階。</b>4.4。食性調査に基づく値 [確]。</p>
<p><b>釣れ方。</b>掛かった魚を追って掛かることがある [確]。</p>
<p class="note">地中海の個体は甲殻類が主だった。場所で変わる [確]。</p>`,src:["aygHon","aygFb","aygWp","aygBouz","aygKon"]}
],
calSrc:["aygHon","aygBouz","aygKng"],
calendar:{rows:[
["1","産卵期（説）","沖の岩礁","中","△","船・泳がせ"],
["2","産卵期（説）","沖の岩礁","中","△","船・泳がせ"],
["3","産卵期（説）","沖の岩礁","中","△","船・泳がせ"],
["4","回復","沖の岩礁","中","△","船"],
["5","活発","岩礁・砂泥","中","△","船・ジギング"],
["6","好期","岩礁・砂泥","中〜大","○","泳がせ・ジギング"],
["7","好期","岩礁・砂泥","中〜大","○","泳がせ・ジギング"],
["8","活発","岩礁・砂泥","中","△","船"],
["9","活発","岩礁・砂泥","中","△","船"],
["10","好期","岩礁・定置網に入る","中〜大","○","泳がせ・ジギング"],
["11","好期","岩礁・定置網に入る","中〜大","○","泳がせ・ジギング"],
["12","好期","沖の岩礁","中〜大","○","泳がせ"]],
note:"好期と産卵期はHonda。10〜11月の横須賀の定置網の入網は神奈川県水産技術センター [確]。本州中部での季節差は要確認。"},
tactics:[
["船の泳がせ釣り","6〜7月・10〜12月","沖の岩礁帯の底近く","日中","底上1〜数m","中型電動・両軸、PE4〜6号、ハリス10号前後","活きアジ類","ヒラマサ針13〜15号。ゆっくり上下させて誘う [確]"],
["ジギング","6〜7月・10〜12月","水深に応じた岩礁","朝夕","底ダナ","PE1〜2号、ジグ100〜200号（Honda、単位要確認）","—","底から数mを丁寧に探る [確]"],
["船の五目（イサキ・アジ）","通年","沖の岩場","日中","中層〜底","各釣りの標準仕掛け","オキアミ・コマセ","掛かった魚を追って食う [確]"],
["タイラバ・SLJ","通年","砂泥と岩の境","朝夕","底","PE0.8〜1.5号","—","外道として掛かることあり [経]"],
["岸から","秋","外洋に面した堤防","朝夕","表層〜中層","ショアジギング・小型ジグ","—","小型が混じることあり。狙う釣りは確認できず（要確認）"]],
tacticsNote:"専門に狙う釣りは少なく、泳がせやジギングの外道が多い [確]。HondaのジグはPE1〜2号に「100〜200号」とあり、単位を要確認。リーダーはフロロ8〜12号前後が目安 [経]。ドラグは強すぎず、細い体を切らない設定に [経]。ファイトは突っ込みより重さが主体とされる [経]。取り込みは玉網が安全。長い体はタモに入れにくい [経]。ギャフは身を傷めるので避ける [経]。尾柄の棘で手を切らない。尾を素手で握らない [経]。",
logic:[
{q:"「ヤガラは高級魚」",v:"裏付けあり",c:"k",a:"関東では古くから椀種の上等な魚。頭が大きく可食部が少ないため実質は超高級。",src:["aygBouz","aygHon"]},
{q:"「アカとアオは同じ魚」",v:"否定的",c:"s",a:"別種。骨板と尾柄の棘の有無で分かる。関東ではアカが高値。",src:["aygFao","aygBouz"]},
{q:"「口が小さいから大きな魚は食べない」",v:"否定的",c:"s",a:"筒の吻で吸い込む。大型はほぼ魚食で、アジの泳がせに食う。",src:["aygHon"]},
{q:"「夕まずめに強い」",v:"一部あり",c:"s",a:"薄明薄暮性とする資料がある。釣りでの時合いの検証は要確認。",src:["aygWp"]}],
fishery:`
<p><b>漁法。</b>定置網と釣り。底びき網でも [確]。</p>
<p><b>産地。</b>九州など。房総以南で水揚げが多い [確]。</p>
<p><b>相模湾。</b>2020年秋、横須賀の定置網で1日30kgの日も [確]。</p>
<p><b>専門の漁。</b>世界的に本種を狙う漁はない [確]。</p>
<p><b>評価。</b>IUCNは低懸念（LC、2024年）[確]。</p>
<p><b>国の評価。</b>資源評価の対象とは確認できず（要確認）。</p>
<p><b>遊漁の規制。</b>本種だけの採捕制限は確認できず（要確認）。</p>
<p class="note">県の漁業調整規則と遊漁船のルールは事前に確認（要確認）。</p>`,
fisherySrc:["aygBouz","aygKng","aygFao","aygFb"],
food:`
<p><b>身。</b>やや赤みのある白身 [確]。</p>
<p><b>旬。</b>秋〜冬。年中味が落ちにくい [確]。</p>
<p><b>汁物。</b>椀種・潮汁が最上とされる [確]。</p>
<p><b>刺身。</b>皮目が美しい。霜皮造りも [確]。</p>
<p><b>加熱。</b>硬く締まらず身離れがよい [確]。</p>
<p><b>揚げ物。</b>皮付きの唐揚げは鶏肉に近い弾力 [確]。</p>
<p><b>干物。</b>三重県尾鷲が名産地 [確]。</p>
<p class="note">頭の硬い部分を落としてからさばく [確]。選ぶときは赤く硬いもの [確]。</p>`,
foodSrc:["aygBouz","aygHon","aygTH"],
stories:[
{h:"ストローで骨が取れる？",b:"乾かした吻をストローにして水を飲む。",f:"喉の骨が取れるという言い伝えがある。",src:["aygBouz"],c:"確"},
{h:"寝小便の薬",b:"乾物は腎臓病や喘息の薬とされた。",f:"田中茂穂は科学的根拠なしとみた。",src:["aygBouz"],c:"確"},
{h:"「あこぎ」の魚",b:"禁漁の海で密漁した漁師の伝承。",f:"その魚がヤガラとされる。津の平治煎餅にも。",src:["aygBouz"],c:"確"},
{h:"地中海への二つの道",b:"最初の個体はジブラルタル経由とみられる。",f:"他はスエズ運河経由。定着はまだ低調。",src:["aygCie"],c:"確"},
{h:"網から飛ぶ",b:"定置網で揚がるとき、よく跳ねる。",f:"細い体で勢いよく飛び出す。",src:["aygBouz"],c:"確"},
{h:"大人も棘だらけ",b:"ヤガラ類の小棘はふつう若魚だけ。",f:"本種はインド太平洋で唯一、成魚にも残る。",src:["aygFao"],c:"確"},
{h:"長いのに軽い",b:"最大全長は2mとされる。",f:"最大体重の記録は4.7kg。細さゆえ [説]。",src:["aygFb","aygBouz"],c:"確"}],
mysteries:[
"産卵期が冬か夏か、資料で食い違う",
"年齢と成長は知見乏しい",
"稚魚がどこから沖へ移るか要確認",
"本州中部での季節移動は要確認",
"アオヤガラとのすみ分けの仕組みは要確認"],
mysterySrc:["aygHon","aygWp","aygKon","aygFao"],
allSrc:["aygBouz","aygHon","aygFb","aygFao","aygKng","aygKon","aygCie","aygTH","aygWp"]
});
