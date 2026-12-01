DRAW.gt=o=>{const t=o.type||"gt",P={gt:["#39424a","#97a1a8","var(--fin)"],meki:["#5d6f7c","#d3dbe0","#e2b83a"],kasumi:["#3f5a64","#b9c9c6","#3d7fc0"],ginga:["var(--back)","var(--side)","var(--fin)"]}[t],sp={gt:[1.34,12,300,"",0],meki:[1.42,14,320,"",0],kasumi:[1.26,13,300,"",0],ginga:[1.18,16,296,"#2a2a2a",4]}[t];
let s=fishSVG(Object.assign({},o,{kind:null,marks:[],vb:o.vbK||"28 -22 568 282",slim:sp[0],eyeR:sp[1],scuteFromX:sp[2],scuteColor:sp[3]||undefined,scuteW:sp[4]||undefined,spot:t==="ginga"?undefined:false,label:o.label||"ロウニンアジのイラスト"})).replace('stop-color="var(--back)"','stop-color="'+P[0]+'"').replace('stop-color="var(--side)"','stop-color="'+P[1]+'"').replace(/fill="var\(--fin\)"/g,'fill="'+P[2]+'"'),l="";
if(t==="gt")l+=`<ellipse cx="186" cy="174" rx="18" ry="9" fill="#f4f1e8" opacity=".85" stroke="var(--fish-line)" stroke-width=".8" stroke-dasharray="3 2"/>`;
if(t==="meki")[150,215,280,345].forEach(x=>{l+=`<path d="M${x},60 L${x+8},176" stroke="#2c3a44" stroke-width="10" opacity=".14"/>`;});
if(t==="kasumi")[[200,96],[236,120],[262,90],[290,132],[318,104],[350,124],[380,98],[214,148],[300,82],[410,116],[170,118],[256,150]].forEach(p=>{l+=`<circle cx="${p[0]}" cy="${p[1]}" r="2.4" fill="#1b2328" opacity=".8"/>`;});
(o.marks||[]).forEach(m=>{l+=mark(m);});return s.replace("</svg>",l+"</svg>");};
Object.assign(SRC,{
gtxBouz:{t:"市場魚貝類図鑑（ぼうずコンニャク）「ロウニンアジ」",u:"https://www.zukan-bouz.com/syu/%E3%83%AD%E3%82%A6%E3%83%8B%E3%83%B3%E3%82%A2%E3%82%B8"},
gtxKasumi:{t:"市場魚貝類図鑑（ぼうずコンニャク）「カスミアジ」",u:"https://www.zukan-bouz.com/syu/%E3%82%AB%E3%82%B9%E3%83%9F%E3%82%A2%E3%82%B8"},
gtxFb:{t:"FishBase「Caranx ignobilis, Giant trevally」",u:"https://www.fishbase.se/summary/Caranx-ignobilis.html"},
gtxSude:{t:"Sudekum AE, Parrish JD, Radtke RL, Ralston S（1991）Life history and ecology of large jacks in undisturbed, shallow, oceanic communities. Fishery Bulletin 89(3):493-513（北西ハワイ諸島）",u:"https://spo.nmfs.noaa.gov/sites/default/files/pdf-content/1991/893/sudekum.pdf"},
gtxPard:{t:"Pardee C, Wiley J, Springer S（2021）Age, growth and maturity for two highly targeted jack species: Caranx ignobilis and Caranx melampygus. Journal of Fish Biology 99(4):1247-1255（ハワイ）",u:"https://repository.library.noaa.gov/view/noaa/63122"},
gtxMeyer:{t:"Meyer CG, Holland KN, Papastamatiou YP（2007）Seasonal, diel, and tidal movements of green jobfish and giant trevally at remote Hawaiian atolls. Marine Ecology Progress Series 333:13-25",u:"https://int-res.com/abstracts/meps/v333/p13-25"},
gtxDaly:{t:"EurekAlert!（2021）セーシェルのロウニンアジの行動圏研究（Daly ほか, Marine Ecology Progress Series, 2021）",u:"https://www.eurekalert.org/news-releases/905738"},
gtxHonda:{t:"Honda釣り倶楽部 釣魚図鑑「ロウニンアジ」",u:"https://www.honda.co.jp/fishing/picture-book/rouninaji/"},
gtxHack:{t:"TSURI HACK「ビギン・ザ・GT！ロウニンアジを釣るために知っておきたい3つの基本」",u:"https://tsurihack.com/2053"},
gtxShimetsu:{t:"TSURI HACK「冬に全滅してしまう死滅回遊魚（季節来遊魚）｜越冬する魚が増えている現状について」",u:"https://tsurihack.com/7914"},
gtxKaken:{t:"科研費 研究課題13876043（中園明信, 2001〜2003年度）北部九州における海水温上昇に伴う磯魚の分布変動と再生産撹乱",u:"https://kaken.nii.ac.jp/ja/grant/KAKENHI-PROJECT-13876043"},
gtxMhlw:{t:"厚生労働省 自然毒のリスクプロファイル：魚類：シガテラ毒",u:"https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/shokuhin/syokuchu/poison/animal_det_02.html"},
gtxOkinawa:{t:"沖縄県「シガテラ（魚類食中毒）について」（2024年1月更新）",u:"https://www.pref.okinawa.jp/kurashikankyo/shoku/1004101/1018584/1004114.html"},
gtxWikiJa:{t:"Wikipedia（日本語）「ロウニンアジ」",u:"https://ja.wikipedia.org/wiki/%E3%83%AD%E3%82%A6%E3%83%8B%E3%83%B3%E3%82%A2%E3%82%B8"},
gtxWikiEn:{t:"Wikipedia（英語）「Giant trevally」",u:"https://en.wikipedia.org/wiki/Giant_trevally"}
});
Object.assign(FIGS,{
"gtx-body":()=>figKeysK("ロウニンアジの体（見分けのポイント）",{kind:"gt",vbK:"24 -40 576 300",label:"番号付きのロウニンアジの図",marks:[[1,110,80,60,-30],[2,186,174,150,252],[3,124,100,200,-30],[4,420,118,430,252],[5,380,60,470,-30]]},
["<b>額が急に落ちる</b>。目は高い位置（ぼうず・Honda）","<b>胸に鱗のない部分</b>。腹びれの前に小さな鱗の島（Wikipedia）","<b>えらぶたに黒い斑がない</b>（Wikipedia英語版）","<b>ぜいごは26〜38枚</b>。強く大きい（同）","<b>第2背びれは18〜20軟条</b>。前が鎌状に高い（Honda）"],"成魚の模式図。50cmを超えると雄は黒っぽく、雌は銀灰色になる（Wikipedia英語版）。"),
"gtx-meki":()=>figKeysK("幼魚（メッキ）",{kind:"gt",type:"meki",vbK:"24 -40 576 300",label:"番号付きのロウニンアジ幼魚の図",marks:[[1,330,170,330,252],[2,230,90,250,-30]]},["<b>腹びれ・しりびれ・尾びれ下葉が黄色</b>（Honda）","<b>暗い横帯が4本出ることがある</b>。体高はさらに高い（同）"],"本州の秋に釣れるのはほとんどこの大きさ。"),
"gtx-compare":()=>figPair("ロウニンアジと似たギンガメアジ属",[["ロウニンアジ","アジ科 ギンガメアジ属",{kind:"gt",label:"ロウニンアジの模式図"},"胸に鱗のない部分。えらぶたの黒斑なし。属で最大"],["ギンガメアジ","アジ科 ギンガメアジ属",{kind:"gt",type:"ginga",label:"ギンガメアジの模式図"},"目が大きい。胸まで鱗。ぜいごが黒ずむ"],["カスミアジ","アジ科 ギンガメアジ属",{kind:"gt",type:"kasumi",label:"カスミアジの模式図"},"成魚はひれが青い。体に小さな黒点。胸まで鱗"]],"ギンガメアジ・カスミアジはサカナト・ぼうずコンニャク。カスミアジの幼魚は黒点がない。形は模式図。"),
"gtx-grow":()=>figLine("年齢と体長（北西ハワイ諸島）",[{n:"標準体長",c:"var(--sea)",d:[[0,10.6],[1,60.6],[2,98.5],[3,118]]}],["0.75歳","4.3歳","6.5歳","9.3歳"],"cm","Sudekum ほか（1991）の耳石日輪による推定。横軸の間隔は等しくない。"),
"gtx-mat":()=>figBarsH("成熟する大きさ（ハワイ）",[["雄（2.8歳）",46.5,"var(--sea)"],["雌（4.4歳）",59.4,"var(--r3)"],["雌（約3.5歳・1991年）",60,"var(--r2)"]],"cm","上2つは Pardee ほか（2021）。下は Sudekum ほか（1991）、標準体長。"),
"gtx-size":()=>figBarsH("大きさの目安",[["本州のメッキ（秋〜初冬）",30,"var(--r2)"],["成熟の始まり（雌）",60,"var(--r3)"],["ふつう（全長）",100,"var(--sea)"],["最大（全長）",170,"var(--ochre)"]],"cm","メッキは15〜30cm（TSURI HACK）の上限。ふつう・最大は FishBase。"),
"gtx-food":()=>figBarsH("胃の中身（体積％・北西ハワイ諸島）",[["魚類",73.1,"var(--sea)"],["頭足類（タコなど）",15.9,"var(--r3)"],["甲殻類",11,"var(--ochre)"]],"%","Sudekum ほか（1991）、餌が確認できた81尾。魚ではブダイ科・ベラ科が多い。"),
"gtx-thermo":()=>figThermo("メッキと冬の水温",[[13,"暖海性魚の稚魚が越冬できるかの境とされる"],[15,"死滅回遊魚の動きが極端に鈍る目安"],[26,"成魚の分布域の水温（26〜29℃）"]],"13℃は北部九州の研究（科研費）、15℃は TSURI HACK、26℃は FishBase。ロウニンアジでの実験値は確認できず。"),
"gtx-season":()=>figGantt("ロウニンアジの一年",[["産卵（ハワイ）",[[4,11,"var(--r2)"]]],["産卵盛期",[[5,8,"var(--r3)"]]],["本州のメッキ",[[8,11,"var(--sea)"]]],["本州で死滅",[[12,12,"var(--ochre)"],[1,3,"var(--ochre)"]]],["成魚の釣期",[[1,12]]]],"産卵は Sudekum ほか（1991）。メッキは Honda。成魚の釣期は琉球列島・小笠原（Honda）。"),
"gtx-life":()=>figLifeG("ロウニンアジの一生",[["卵・仔魚","外洋に面した礁や沖の浅瀬","暖かい季節","月の満ち欠けに合わせ集団産卵"],["幼魚","内湾・河口・汽水","〜30cm","本州へも流れ着く。冬に死ぬことが多い"],["若魚","礁湖・礁","2〜4歳","雄は約46cm、雌は約60cmで成熟"],["成魚","礁の外縁・急な落ち込み","1m〜","単独で回遊。最高31歳の記録"]])
});
FISH.push({
id:"roninaji",name:"ロウニンアジ",kana:"ろうにんあじ 浪人鰺 GT ジーティー ジャイアントトレバリー メッキ ガーラ カマジャー カマジーガーラ マルエバ シロカッポレ ギシギシ プン ヒラバー Giant trevally",
sci:"Caranx ignobilis",author:"(Forsskål, 1775)",
en:"Giant trevally",family:"アジ科 ギンガメアジ属",
base:"本州中部の内湾・河口（幼魚）。成魚の数値は主にハワイの研究",
hero:{kind:"gt"},heroCap:"額が急に落ち、胸に鱗のない部分がある。アジ科屈指の大物",
rating:[0,0,0,0,0,1,1,3,3,3,2,1],spawn:[5,6,7,8],
lead:"1.7mになるギンガメアジ属の最大種。釣り人は「GT」と呼ぶ。本州に来るのは秋の幼魚メッキだけで、冬を越せないことが多い。南の海では跳び上がって海鳥のひなを捕る。",
profileSrc:["gtxBouz","gtxFb","gtxWikiEn","gtxPard"],
profile:[
["和名","ロウニンアジ（浪人鰺）。古くはラウニンアヂ [確]"],
["学名","<i>Caranx ignobilis</i> [確]"],
["英名","Giant trevally。略してGT [確]"],
["分類","アジ科 ギンガメアジ属 [確]"],
["大きさ","ふつう全長1m。最大170cm・80kg [確]"],
["寿命","ハワイで最高31歳の記録 [確]"],
["旬","秋〜冬とされる [説]"],
["主な釣り方","成魚は船からのキャスティング。幼魚はメッキ釣り [確]"]
],
sections:[
{h:"分類と名前",html:`
<p>アジ科ギンガメアジ属の魚。属で最大 [確]。</p>
<p><b>記載。</b>1775年、紅海の標本で <i>Scomber ignobilis</i> として記載 [確]。</p>
<p><b>ignobilis。</b>ラテン語で「無名の」「卑しい」[確]。</p>
<p><b>和名。</b>大型は群れず単独で泳ぐ。浪人に見立てた [説]。</p>
<p><b>別の説。</b>えらぶたの線を刀傷に見立てた [説]。</p>
<p><b>地方名。</b>沖縄でガーラ、高知でマルエバ、小笠原でシロカッポレ [確]。</p>
<p><b>メッキ。</b>静岡などの小型の呼び名。他種も混ざる [確]。</p>
<p class="note">ハワイでカスミアジとの雑種が見つかっている [確]。</p>`,src:["gtxBouz","gtxWikiJa","gtxWikiEn","gtxFb","gtxHonda"]},
{h:"形態と見分け方",html:`
<figure class="fig" data-fig="gtx-body"></figure>
<p><b>体。</b>側へ平たく、体高が高い [確]。</p>
<p><b>頭。</b>背から吻へ急に下がる。目は高い [確]。</p>
<p><b>胸。</b>腹びれの前の小さな鱗のほか、鱗がない [確]。</p>
<p><b>ぜいご。</b>側線の直線部に26〜38枚 [確]。</p>
<p><b>色。</b>50cmを超えると雄は黒っぽく、雌は銀灰色 [確]。</p>
<figure class="fig" data-fig="gtx-meki"></figure>
<p><b>幼魚。</b>下側のひれが黄色。暗い横帯が出ることも [確]。</p>
<figure class="fig" data-fig="gtx-compare"></figure>
<p><b>ギンガメアジ。</b>胸まで鱗がそろい、ぜいごが黒ずむ [確]。</p>
<p><b>カスミアジ。</b>胸まで鱗。成魚はひれが青い [確]。</p>
<p><b>オニヒラアジ。</b>第2背びれが21〜23軟条。本種は18〜20 [確]。</p>
<p class="note">メッキは数種が混じる。胸の鱗を見るのが確実 [経]。</p>`,src:["gtxBouz","gtxHonda","gtxWikiEn","gtxWikiJa","ggSakanato","gtxKasumi"]},
{h:"分布と生息環境",html:`
<p><b>世界。</b>紅海・東アフリカ〜ハワイのインド・太平洋 [確]。</p>
<p><b>国内。</b>茨城県〜九州南岸の太平洋側、九州西岸 [確]。</p>
<p><b>南の島。</b>伊豆・小笠原諸島、屋久島、琉球列島 [確]。</p>
<p><b>本州中部。</b>相模湾・駿河湾は幼魚が多い [確]。</p>
<p><b>大型。</b>鹿児島県以南に多い [確]。</p>
<p><b>成魚。</b>礁湖や外洋に面した礁。水深10〜188m [確]。</p>
<p><b>幼魚。</b>内湾・河口・汽水湖。ほぼ真水にも耐える [確]。</p>
<figure class="fig" data-fig="gtx-thermo"></figure>
<p><b>越冬。</b>本州では冬に死ぬ「死滅回遊魚」とされる [説]。</p>
<p class="note">温排水の周りでは越冬する例がある [説]。</p>`,src:["gtxFb","gtxBouz","gtxHonda","gtxWikiEn","gtxWikiJa","gtxShimetsu","gtxKaken"]},
{h:"生活史",html:`
<p><b>産卵期。</b>北西ハワイで4〜11月、盛期5〜8月 [確]。</p>
<p><b>集団産卵。</b>特定の月齢に礁や沖の浅瀬へ集まる [確]。</p>
<p><b>産卵場。</b>ハワイの環礁では夏だけ他の場所から集まる [確]。</p>
<p><b>成熟。</b>雄46.5cm・2.8歳、雌59.4cm・4.4歳 [確]。</p>
<figure class="fig" data-fig="gtx-mat"></figure>
<p><b>成長。</b>4.3歳で約61cm、9.3歳で約118cm（標準体長）[確]。</p>
<figure class="fig" data-fig="gtx-grow"></figure>
<p><b>寿命。</b>ハワイの調査で最高31歳 [確]。</p>
<figure class="fig" data-fig="gtx-size"></figure>
<p><b>日本。</b>本州に来る若魚は繁殖できない [説]。</p>
<figure class="fig" data-fig="gtx-life"></figure>
<p class="note">日本近海の産卵場と成長は知見乏しい（要確認）。</p>`,src:["gtxSude","gtxPard","gtxMeyer","gtxWikiEn","gtxWikiJa"]},
{h:"食性と行動",html:`
<p><b>食べ物。</b>体積で魚73%、タコなど16%、甲殻類11% [確]。</p>
<p><b>魚。</b>ハワイではブダイ科とベラ科が多い [確]。</p>
<figure class="fig" data-fig="gtx-food"></figure>
<p><b>時間。</b>主に夜に食べるとの報告がある [説]。</p>
<p><b>行動圏。</b>ハワイの環礁で最大29km動く。島の間は移らない [確]。</p>
<p><b>成長と範囲。</b>セーシェルでは育つほど行動圏が広がる [確]。</p>
<p><b>横取り。</b>モンクアザラシやサメの狩りに付いて回る [確]。</p>
<p><b>鳥。</b>跳び上がり、セグロアジサシのひなを捕る [確]。</p>
<figure class="fig" data-fig="gtx-season"></figure>
<p class="note">本州のメッキの食べ物は知見乏しい（要確認）。</p>`,src:["gtxSude","gtxMeyer","gtxDaly","gtxFb","gtxWikiEn"]}
],
calSrc:["gtxHonda","gtxShimetsu","gtxSude"],
calendar:{rows:[
["1","本州では死滅","温排水の周り","メッキ","×","—"],
["2","本州では死滅","温排水の周り","メッキ","×","—"],
["3","本州では死滅","—","—","×","—"],
["4","南方で産卵期入り","—","—","×","—"],
["5","南方で産卵盛期","—","—","×","—"],
["6","幼魚が北へ流れる","内湾","小","△","ルアー"],
["7","幼魚が北へ流れる","内湾・河口","小","△","ルアー"],
["8","メッキ接岸","港・河口","10〜20cm","◎","ルアー・ウキ"],
["9","メッキ成長","港・河口・サーフ","15〜25cm","◎","ルアー・ちょい投げ"],
["10","メッキ成長","港・河口・サーフ","15〜30cm","◎","ルアー"],
["11","水温低下","港の奥・温排水","15〜30cm","○","ルアー"],
["12","動きが鈍る","温排水の周り","15〜30cm","△","ルアー"]],
note:"本州中部の幼魚の釣期は8〜11月（Honda）[確]。成魚は琉球列島・小笠原で通年 [確]。月ごとの評価は経験則 [経]。"},
tactics:[
["メッキのルアー","8〜12月","港・河口・汽水域","朝夕","表層〜中層","ライトゲームロッド・PE0.4〜0.6号・リーダー6〜8lb","小型ミノー・ポッパー・ジグ・ワーム","速めに巻いて止める。群れを追う [経]"],
["ちょい投げ・ウキ","8〜11月","港・砂浜","朝夕","表層〜底","ジェット天秤・ウキ・ハリス1.5〜2号","アオイソメ・キビナゴ","群れが入れば数釣り [経]"],
["GTキャスティング（船）","通年","琉球列島・トカラ・小笠原の礁","日中","表層","8〜8.6ft・PE6〜10号・ナイロン130〜220lb","ポッパー・ペンシル80〜200g","船はエンジンを止めて流す。最大ドラグ15〜30kg級のリール [確]"],
["泳がせ・ジギング（船）","通年","南方の礁・瀬","朝夕","中層〜底","PE6〜8号・リーダー130lb以上","生き餌・メタルジグ","根に走られる前に止める [経]"],
["陸からの餌釣り","通年","トカラの堤防・沖縄の川","夜","底","太いタックル","生き餌・切り身","場所は限られる（TSURI HACK）[確]"]],
tacticsNote:"成魚はPE6号以上を200m以上巻く（TSURI HACK）。ギンバルで下腹を守る。取り込みはハンドランディングかギャフで、手をラインに巻かない [経]。ルアーの成魚は放流が多い。甲板を濡らし、えらに海水を流す [確]。",
logic:[
{q:"「メッキは冬に死ぬ」",v:"一部あり",c:"s",a:"15℃前後で動きが鈍る。温排水では越冬する例も。",src:["gtxShimetsu","gtxWikiJa"]},
{q:"「GTは単独で行動する」",v:"一部あり",c:"s",a:"大型は単独が多い。だが産卵期には群れる。",src:["gtxBouz","gtxMeyer","gtxWikiEn"]},
{q:"「夜に食う」",v:"一部あり",c:"s",a:"夜行性の報告がある。昼の採集の偏りもある。",src:["gtxSude"]},
{q:"「大物は潮の変わり目」",v:"経験則のみ",c:"e",a:"産卵は潮止まりに起きる。食いとの関係は未確認。",src:["gtxWikiEn"]},
{q:"「冷凍すればシガテラは消える」",v:"否定的",c:"s",a:"冷凍しても毒は減らない（沖縄県の調査）。",src:["gtxOkinawa"]}],
fishery:`
<p><b>漁法。</b>釣り・定置網・刺網 [確]。</p>
<p><b>産地。</b>鹿児島県と沖縄県 [確]。</p>
<p><b>本州。</b>若魚が食用になるが、知名度は極めて低い [確]。</p>
<p><b>アジア。</b>1997〜2007年に年4,000〜10,000t [確]。</p>
<p><b>ハワイ。</b>1900年代初めから水揚げが84%以上減った [確]。</p>
<p><b>評価。</b>IUCNは低懸念（LC、2015年）[確]。</p>
<p><b>回復力。</b>低い。個体数が倍になるのに4.5〜14年 [確]。</p>
<p><b>規制。</b>クロマグロのような国の採捕報告はない（要確認）。</p>
<p class="note">島ごとの漁業調整規則や海域公園の規則は要確認。</p>`,
fisherySrc:["gtxBouz","gtxWikiEn","gtxFb"],
food:`
<p><b>身。</b>透明感のある白身。血合いは赤い [確]。</p>
<p><b>加熱。</b>火を通しても硬くなりにくい [確]。</p>
<p><b>旬。</b>秋〜冬。冬に脂が乗る [説]。</p>
<p><b>料理。</b>刺身・塩焼き・兜煮・唐揚げ・沖縄の魚汁 [確]。</p>
<p><b>毒。</b>熱帯の大型はシガテラ毒をもつことがある [確]。</p>
<p><b>症状。</b>冷たい物に触れると痛む。回復に数か月以上も [確]。</p>
<p><b>加熱。</b>毒は熱でも消えない [確]。</p>
<p class="note">大型は食べない。食べてよい大きさの基準は要確認。</p>`,
foodSrc:["gtxBouz","gtxHonda","gtxFb","gtxMhlw","gtxOkinawa"],
stories:[
{h:"海鳥を空中で捕る",b:"セーシェルのファーカー環礁で記録された。",f:"巣立ったアジサシのひなを跳び上がって捕る。",src:["gtxWikiEn","gtxWikiJa"],c:"確"},
{h:"31歳のGT",b:"ハワイで耳石を調べた研究がある。",f:"最高齢は31歳。雌は4.4歳で成熟した。",src:["gtxPard"],c:"確"},
{h:"アザラシの後ろを泳ぐ",b:"ハワイではモンクアザラシに付いて回る。",f:"逃げ出した獲物を横取りする。",src:["gtxWikiEn"],c:"確"},
{h:"夏だけの集会所",b:"北西ハワイの環礁で発信器を付けて追った。",f:"夏の特定の月齢に、産卵場へ集まった。",src:["gtxMeyer"],c:"確"},
{h:"ほぼ真水でも平気",b:"南アフリカの河口で塩分0.5〜38の水に出る。",f:"幼魚は濁った汽水を好む。",src:["gtxWikiEn"],c:"確"},
{h:"名前は「無名」",b:"学名 ignobilis は「無名の」の意味。",f:"世界の釣り人が憧れる魚には不釣り合い。",src:["gtxWikiEn"],c:"確"}],
mysteries:[
"日本近海での産卵場所は知見乏しい",
"本州のメッキがどこで生まれたかは要確認",
"ロウニンアジ自身の低水温の限界は未確認",
"シガテラ毒をもつ大きさの境は要確認",
"放流した大型魚の生存率は知見乏しい"],
mysterySrc:["gtxShimetsu","gtxSude","gtxFb"],
allSrc:["gtxBouz","gtxKasumi","gtxFb","gtxSude","gtxPard","gtxMeyer","gtxDaly","gtxHonda","gtxHack","gtxShimetsu","gtxKaken","gtxMhlw","gtxOkinawa","gtxWikiJa","gtxWikiEn","ggSakanato"]
});
