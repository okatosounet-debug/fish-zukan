GROUPS.find(g=>g.id==="iso").f.push("テンジクダイ科");
DRAW.nenbu=o=>{const t=o.type||"nen",c="gnb"+(++gid),C={nen:["#d8643c","#ee9a6a","#f8e2d2"],kuro:["#b9774f","#d9a27c","#f4e4d4"],ten:["#a98a66","#cdb28e","#f1e6d6"]}[t],B="M40,118 C46,84 92,64 170,62 C270,58 370,82 430,104 L452,108 L452,128 L430,132 C370,154 270,172 170,170 C92,168 46,150 40,122 Z",F=f=>`fill="${f}" fill-opacity=".62" stroke="var(--fish-line)" stroke-width="1"`;
let s=`<defs><linearGradient id="${c}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C[0]}"/><stop offset=".55" stop-color="${C[1]}"/><stop offset="1" stop-color="${C[2]}"/></linearGradient><clipPath id="${c}c"><path d="${B}"/></clipPath></defs><path ${F(C[1])} d="M146,66 L178,28 L236,60 Z"/><path ${F(C[1])} d="M268,64 L290,38 L382,80 L392,92 Z"/><path ${F(C[1])} d="M280,168 L300,194 L382,148 L392,138 Z"/><path ${F(C[1])} d="M448,110 L548,62 C534,96 534,140 548,174 L448,126 Z"/><path ${F(C[1])} d="M150,166 L136,194 L176,170 Z"/>`;
if(t==="nen")s+=`<path d="M166,41 L178,28 L196,38 Z" fill="#1d1a18" opacity=".85"/>`;
s+=`<path d="${B}" fill="url(#${c})" stroke="var(--fish-line)" stroke-width="1.2"/><g clip-path="url(#${c}c)">`;
if(t==="nen")s+=`<path d="M36,104 C70,104 110,108 150,112" stroke="#1d1a18" stroke-width="11" fill="none" opacity=".8"/><path d="M100,86 C180,80 300,80 384,88" stroke="#1d1a18" stroke-width="4" fill="none" opacity=".8"/>`;
if(t==="ten")for(let x=150;x<440;x+=30)s+=`<path d="M${x},50 L${x-6},180" stroke="#6b4e34" stroke-width="7" opacity=".45"/>`;
s+=`</g>`;if(t!=="ten")s+=`<circle cx="438" cy="118" r="8" fill="#1d1a18" opacity=".85"/>`;
if(t==="kuro")s+=`<circle cx="118" cy="88" r="4.5" fill="#1d1a18"/><circle cx="124" cy="104" r="4.5" fill="#1d1a18"/><circle cx="150" cy="70" r="5" fill="#1d1a18"/><path d="M38,124 L52,130" stroke="#1d1a18" stroke-width="5"/>`;
s+=`<path ${F(C[1])} d="M144,122 C164,110 192,112 202,120 C192,130 164,134 144,126 Z"/><path d="M134,72 C120,100 120,140 134,164" fill="none" stroke="var(--fish-line)" opacity=".6"/><path d="M40,116 L60,120" stroke="var(--fish-line)" stroke-width="1.6"/><circle cx="86" cy="100" r="15" fill="var(--eye)" stroke="var(--fish-line)"/><circle cx="85" cy="100" r="7.5" fill="#13212b"/>`;
(o.marks||[]).forEach(m=>{s+=mark(m);});return `<svg viewBox="${o.vbK||"20 16 560 196"}" role="img" aria-label="${o.label||"ネンブツダイのイラスト"}">${s}</svg>`;};
Object.assign(SRC,{
nbtFb:{t:"FishBase「Ostorhinchus semilineatus, Half-lined cardinal」（Masuda et al. 1984 ほか）",u:"https://www.fishbase.se/summary/Ostorhinchus-semilineatus"},
nbtAus:{t:"Fishes of Australia「Ostorhinchus semilineatus」（Kuiter & Kozawa 2019 ほか）",u:"https://fishesofaustralia.net.au/home/species/1606"},
nbtBouz:{t:"市場魚貝類図鑑（ぼうずコンニャク）「ネンブツダイ」",u:"https://www.zukan-bouz.com/syu/%E3%83%8D%E3%83%B3%E3%83%96%E3%83%84%E3%83%80%E3%82%A4"},
nbtBouzK:{t:"市場魚貝類図鑑（ぼうずコンニャク）「クロホシイシモチ」",u:"https://www.zukan-bouz.com/syu/%E3%82%AF%E3%83%AD%E3%83%9B%E3%82%B7%E3%82%A4%E3%82%B7%E3%83%A2%E3%83%81"},
nbtBouzT:{t:"市場魚貝類図鑑（ぼうずコンニャク）「テンジクダイ」",u:"https://www.zukan-bouz.com/syu/%E3%83%86%E3%83%B3%E3%82%B8%E3%82%AF%E3%83%80%E3%82%A4"},
nbtHonda:{t:"Honda釣り倶楽部 魚図鑑 ネンブツダイ",u:"https://www.honda.co.jp/fishing/picture-book/nenbutsudai/"},
nbtToba:{t:"鳥羽水族館 生きもの図鑑「ネンブツダイ」",u:"https://aquarium.co.jp/picturebook/apogon-semilineatus.html"},
nbtTokai:{t:"東海大学海洋科学博物館だより「海の金魚？『ネンブツダイ』」（エコチル 2023）",u:"https://www.ecochil.net/article/24472/"},
nbtSudo:{t:"Sudo H, Azeta M（1992）Selective predation on mature male Byblis japonicus by the barface cardinalfish, Apogon semilineatus．Marine Biology 114:211-217",u:"https://link.springer.com/article/10.1007/BF00349521"},
nbtKuwa:{t:"Kuwamura T（1983）Spawning behavior and timing of fertilization in the mouthbrooding cardinalfish Apogon notatus．魚類学雑誌30(1):61-71",u:"https://www.jstage.jst.go.jp/article/jji1950/30/1/30_1_61/_article/-char/en"},
nbtOkuda:{t:"Okuda N, Tayasu I, Yanagisawa Y（1998）Determinate growth in a paternal mouthbrooding fish whose reproductive success is limited by buccal capacity．Evolutionary Ecology 12:681-699",u:"https://link.springer.com/article/10.1023/A:1006533531952"},
nbtKume98:{t:"Kume G, Yamaguchi A, Taniuchi T（1998）Age and growth of the cardinalfish Apogon lineatus in Tokyo Bay．Fisheries Science 64(6):921-923",u:"https://www.jstage.jst.go.jp/article/fishsci1994/64/6/64_6_921/_article/-char/en"},
nbtKume00:{t:"Kume G, Yamaguchi A, Taniuchi T（2000）Filial cannibalism in the paternal mouthbrooding cardinalfish Apogon lineatus．Environmental Biology of Fishes 58:233-236",u:"https://link.springer.com/article/10.1023/A:1007670410804"},
nbtKume03:{t:"Kume G, Yamaguchi A, Aoki I（2003）Variation in life history parameters of the cardinalfish Apogon lineatus．Fisheries Science 69(2):249-259",u:"https://www.jstage.jst.go.jp/article/fishsci1994/69/2/69_2_249/_article/-char/en"}
});
Object.assign(FIGS,{
"nbt-body":()=>figKeysK("ネンブツダイの体（見分けのポイント）",{kind:"nenbu",label:"番号付きのネンブツダイの図",marks:[[1,62,106,50,200],[2,250,82,250,30],[3,182,38,120,30],[4,438,118,470,200],[5,86,100,150,200]]},
["<b>太い黒帯</b>：吻から目を通りえらぶたへ（Fishes of Australia）","<b>細い黒帯</b>：目の後ろ上から第2背びれの後ろへ（同）","<b>第1背びれの先が黒い</b>（同）","<b>尾の付け根の黒い丸</b>：瞳ほどの大きさ（同）","<b>大きな目と口</b>：夜に動く魚の目（模式図）"],"模式図。体はうす赤く、腹は銀白色。"),
"nbt-compare":()=>figPair("ネンブツダイと似た小魚",[["ネンブツダイ","テンジクダイ科 スジイシモチ属",{kind:"nenbu",label:"ネンブツダイの模式図"},"黒帯2本。頭や背に黒点はない"],["クロホシイシモチ","テンジクダイ科 スジイシモチ属",{kind:"nenbu",type:"kuro",label:"クロホシイシモチの模式図"},"目の後ろに黒点2つ。下あごの先が黒い"],["テンジクダイ","テンジクダイ科 テンジクダイ属",{kind:"nenbu",type:"ten",label:"テンジクダイの模式図"},"褐色の横じまが並ぶ。砂泥底"]],"特徴はぼうずコンニャク・Fishes of Australia。形は模式図。"),
"nbt-size":()=>figBarsH("ネンブツダイの大きさ",[["よく見る大きさ（全長）",8,"var(--sea)"],["最大（全長）",12,"var(--r3)"]],"cm","FishBase（Masuda et al. 1984）。最大体重25g。"),
"nbt-age":()=>figBarsH("テンジクダイ科の最高年齢（参考・近縁種）",[["テンジクダイ（大阪湾）",2,"var(--r2)"],["テンジクダイ（東京湾）",3,"var(--r2)"],["テンジクダイ（新潟沖）",5,"var(--sea)"],["オオスジイシモチ（温帯域）",7,"var(--r3)"]],"歳","Kume ほか（2003）・Okuda ほか（1998）。ネンブツダイ自身の年齢査定は確認できず。"),
"nbt-season":()=>figGantt("ネンブツダイの一年",[["ペアで繁殖",[[7,9,"var(--r2)"]]],["産卵期（別資料）",[[7,8,"var(--r3)"]]],["よく釣れる",[[4,11]]],["旬（地元利用）",[[3,8,"var(--ochre)"]]]],"繁殖はFishBase、産卵期と旬はぼうずコンニャク、釣期はHonda。"),
"nbt-life":()=>figLifeG("ネンブツダイの一生",[["ペア","岩礁・港","7〜9月","雌雄で行動圏を持つ。なわばりは守らない"],["口内保育","雄の口の中","約1週間","雄は卵を口に入れ、何も食べない"],["仔魚","水中","ふ化後","雄の口から出る。その後は知見乏しい"],["成魚","岩礁の上の群れ","全長8〜12cm","昼は群れ、夜に砂地で餌をとる"]])
});
FISH.push({
id:"nenbutsudai",name:"ネンブツダイ",kana:"ねんぶつだい 念仏鯛 キンギョ 赤じゃこ アカジャコ ネブト メブト イシワリ ハリメ スミヤキ トシゴロ",
sci:"Ostorhinchus semilineatus",author:"(Temminck & Schlegel, 1843)",
en:"Half-lined cardinal",family:"テンジクダイ科 スジイシモチ属",
base:"本州中部の沿岸（堤防・港・岩礁）。食性の研究は長崎県志々伎湾",
hero:{kind:"nenbu"},heroCap:"黒帯2本と尾の付け根の黒い丸",
rating:[0,0,0,1,2,3,3,3,3,2,1,0],spawn:[7,8],
lead:"堤防で群れる赤い小魚。「タイ」と付くがタイではない。雄が卵を口に含んで守り、その間は何も食べない。釣り人には餌取りとして嫌われるが、四国では煮干しにしてだしをとる。",
profileSrc:["nbtFb","nbtBouz","nbtHonda","nbtTokai"],
profile:[
["和名","ネンブツダイ（念仏鯛）[確]"],
["学名","<i>Ostorhinchus semilineatus</i>。旧 <i>Apogon semilineatus</i> [確]"],
["英名","Half-lined cardinal など [確]"],
["分類","テンジクダイ科 スジイシモチ属 [確]"],
["大きさ","全長8cm前後。最大12cm・25g [確]"],
["寿命","知見乏しい（要確認）"],
["旬","春〜夏 [確]"],
["主な釣り方","ウキ釣り・サビキの外道 [確]"]
],
sections:[
{h:"分類と名前",html:`
<p>テンジクダイ科の小魚。タイ科ではない [確]。</p>
<p><b>学名。</b>以前は <i>Apogon</i> 属。今は <i>Ostorhinchus</i> 属 [確]。</p>
<p><b>種小名。</b>semi＝半分、lineatus＝線。体の半ばまでの黒帯から [説]。</p>
<p><b>名前の由来。</b>口に卵を含む姿を、念仏を唱える姿に見立てた [説]。</p>
<p><b>別の説。</b>群れのざわめきを念仏講に見立てた（新釈魚名考）[説]。</p>
<p><b>地方名。</b>キンギョ（小田原・下関）、ネブト（和歌山）など多数 [確]。</p>
<p class="note">体の赤さから「海の金魚」とも呼ばれる [確]。</p>`,src:["nbtBouz","nbtAus","nbtTokai"]},
{h:"形態と見分け方",html:`
<figure class="fig" data-fig="nbt-body"></figure>
<p><b>体色。</b>うす赤く、腹は銀白色 [確]。</p>
<p><b>黒帯。</b>太い帯が吻から目を通りえらぶたへ [確]。</p>
<p><b>上の帯。</b>細い帯が第2背びれの後ろまで伸びる [確]。</p>
<p><b>黒い丸。</b>尾の付け根に瞳ほどの黒点 [確]。</p>
<p><b>ひれ。</b>背びれ7＋1・9、しりびれ2・8 [確]。</p>
<figure class="fig" data-fig="nbt-compare"></figure>
<p><b>クロホシイシモチ。</b>目の後ろに黒点が2つ。下あごの先が黒い [確]。</p>
<p><b>テンジクダイ。</b>褐色の横じま。内湾の砂泥底に多い [確]。</p>
<figure class="fig" data-fig="nbt-size"></figure>
<p class="note">新鮮なものは金色と赤が強く、目が澄む [確]。</p>`,src:["nbtAus","nbtBouz","nbtBouzK","nbtBouzT","nbtFb"]},
{h:"分布と生息環境",html:`
<p><b>国内。</b>山形〜九州南岸（日本海側）、千葉〜九州南岸（太平洋側）[確]。</p>
<p><b>そのほか。</b>青森・宮城・茨城、瀬戸内海でも記録 [確]。</p>
<p><b>多い所。</b>本州中部より南。南日本に多い [確]。</p>
<p><b>すみか。</b>水深3〜100mの岩礁の上で群れる [確]。</p>
<p><b>港。</b>漁港や堤防にも多い [確]。</p>
<p class="note">海外の記録は別種の可能性がある（Kuiter & Kozawa 2019）[説]。</p>`,src:["nbtToba","nbtBouz","nbtFb","nbtAus","nbtTokai"]},
{h:"生活史",html:`
<p><b>ペア。</b>雌雄で行動圏を持つ。なわばりは守らない [確]。</p>
<p><b>繁殖期。</b>日本では7〜9月にペアが見られる [確]。</p>
<p><b>口内保育。</b>雄が卵を口に含み、ふ化まで約1週間守る [確]。</p>
<p><b>絶食。</b>保育中の雄は何も食べない [確]。</p>
<figure class="fig" data-fig="nbt-life"></figure>
<p><b>近縁種の例。</b>クロホシイシモチは昼に産卵する [確]。</p>
<p><b>受精。</b>同種では卵は雄の口の中で数分以内に受精した [確]。</p>
<figure class="fig" data-fig="nbt-age"></figure>
<p><b>寿命。</b>近縁種は2〜7歳。本種は知見乏しい [説]。</p>
<p class="note">ネンブツダイ自身の成熟や年齢の研究は確認できず（要確認）。</p>`,src:["nbtFb","nbtTokai","nbtKuwa","nbtKume03","nbtOkuda"]},
{h:"食性と行動",html:`
<p><b>夜行性。</b>昼は岩礁で群れ、夜に砂地で餌をとる [確]。</p>
<p><b>獲物。</b>志々伎湾では夜、ヨコエビの成熟した雄ばかりを食べた [確]。</p>
<p><b>理由。</b>夜に海底近くへ浮く、大きめの獲物だったから [説]。</p>
<p><b>口。</b>口が大きく、餌をすぐ吸い込む [確]。</p>
<figure class="fig" data-fig="nbt-season"></figure>
<p class="note">季節ごとの胃の中身の調査は知見乏しい（要確認）。</p>`,src:["nbtAus","nbtSudo","nbtBouz","nbtHonda"]}
],
calSrc:["nbtHonda","nbtFb","nbtBouz"],
calendar:{rows:[
["1","低水温","やや深場","小〜中","×","—"],
["2","低水温","やや深場","小〜中","×","—"],
["3","水温上昇前","やや深場","小〜中","×","—"],
["4","群れが寄る","堤防・港","小〜中","△","ウキ釣り"],
["5","群れが寄る","堤防・港","小〜中","○","ウキ釣り・サビキ"],
["6","群れが多い","堤防・岩礁","小〜中","◎","ウキ釣り・サビキ"],
["7","繁殖期","堤防・岩礁","中","◎","サビキ・ウキ釣り"],
["8","繁殖期","堤防・岩礁","中","◎","サビキ・ウキ釣り"],
["9","繁殖期の終わり","堤防・岩礁","中","◎","サビキ・ウキ釣り"],
["10","群れが多い","堤防・港","小〜中","○","ウキ釣り・投げ釣り"],
["11","群れが減る","堤防・港","小〜中","△","ウキ釣り"],
["12","低水温","やや深場","小〜中","×","—"]],
note:"釣期は春〜晩秋（Honda）[確]。繁殖はFishBase [確]。月ごとの評価は経験則 [経]。"},
tactics:[
["サビキ釣り","5〜10月","堤防・港の際","夕方〜夜","中層〜底","小さめのサビキ","アミエビのまき餌","暖かい地域で多く掛かる [確]"],
["ウキ釣り","4〜11月","堤防・磯の際","日中〜夜","中層","小さいハリのウキ仕掛け","オキアミ","口が大きくハリを飲む [確]"],
["チョイ投げ（外道）","6〜10月","岩礁まじりの砂地","夕方〜夜","底","小型天秤＋キス仕掛け","イソメ","夜に砂地へ出て掛かる [説]"],
["避けたいとき","6〜9月","群れの外","日中","群れより下","大きめのハリ","硬めの餌・練り餌","群れの層を外す [経]"]],
tacticsNote:"クロダイやメジナ狙いでは先に餌を取る（ぼうずコンニャク・Honda）[確]。ハリを飲むので外す道具を持つ [経]。",
logic:[
{q:"「ネンブツダイはタイの仲間」",v:"否定的",c:"s",a:"テンジクダイ科で、タイ科ではない。",src:["nbtTokai","nbtBouz"]},
{q:"「夜になるとよく釣れる」",v:"一部あり",c:"s",a:"夜に砂地で餌をとる。夜は群れがばらける。",src:["nbtAus","nbtSudo"]},
{q:"「卵をくわえた雄は釣れない」",v:"一部あり",c:"s",a:"保育中の雄は食べない。釣れにくさを測った研究は未確認。",src:["nbtTokai"]},
{q:"「食べてもまずい」",v:"否定的",c:"s",a:"骨がやわらかく、唐揚げや煮干しで評価が高い。",src:["nbtBouz","nbtHonda"]},
{q:"「餌取りは群れの下で避けられる」",v:"経験則のみ",c:"e",a:"釣り人の工夫。効果を測った研究は未確認。",src:["nbtHonda"]}],
fishery:`
<p><b>獲り方。</b>本州以南の定置網で大量に入る [確]。</p>
<p><b>扱い。</b>多くは小魚と一緒に捨てられる [確]。</p>
<p><b>利用。</b>和歌山・雑賀崎や四国の一部で使う [確]。</p>
<p><b>市場。</b>ほとんど流通しない [確]。</p>
<p><b>評価。</b>IUCNレッドリストは「情報不足」（DD）[確]。</p>
<p class="note">漁獲統計や資源評価は確認できず（要確認）。</p>`,
fisherySrc:["nbtBouz","nbtFb","nbtAus"],
food:`
<p><b>旬。</b>春〜夏 [確]。</p>
<p><b>身。</b>白身で、骨がやわらかい [確]。</p>
<p><b>料理。</b>唐揚げ・たたき揚げ・味噌汁・なめろう [確]。</p>
<p><b>煮干し。</b>四国では「赤じゃこ」にしてだしをとる [確]。</p>
<p><b>手間。</b>小さく、うろこと内臓の処理が手間 [確]。</p>
<p class="note">毒の報告は確認できず（要確認）。</p>`,
foodSrc:["nbtBouz","nbtHonda"],
stories:[
{h:"子育て中は絶食",b:"雄は卵を口に含み、約1週間、何も食べずに守る。",f:"口を動かして新しい海水を送る。",src:["nbtTokai"],c:"確"},
{h:"ヨコエビの雄ばかり食べる",b:"志々伎湾では夜、ヨコエビの成熟した雄だけを食べていた。",f:"雄は数が少ないのに、選ばれていた。",src:["nbtSudo"],c:"確"},
{h:"琥珀色のだし",b:"四国では煮干し「赤じゃこ」にする。",f:"昆布と合わせたそうめんのだしが名物。",src:["nbtBouz"],c:"確"},
{h:"日本だけの魚かも",b:"海外の記録は別種かもしれず、日本固有種とする見方がある。",f:"Kuiter & Kozawa（2019）の見解。",src:["nbtAus"],c:"説"},
{h:"抱えた卵を食べる親",b:"近縁のテンジクダイの雄は、抱えた卵の平均3割を食べていた。",f:"東京湾の25尾の全てで胃に卵。",src:["nbtKume00"],c:"確"},
{h:"口の大きさで子の数が決まる",b:"近縁のオオスジイシモチは、雄の口の大きさで卵の数が決まる。",f:"3歳でほぼ成長が止まる。",src:["nbtOkuda"],c:"確"}],
mysteries:[
"本種の寿命・成熟の大きさは知見乏しい",
"仔魚がどこで育ち、港へ戻るかは未解明",
"海外の記録が本当に同じ種かは見直し中 [説]",
"保育中の雄が卵を食べるかは要確認",
"名前の由来は説が分かれる [説]"],
mysterySrc:["nbtAus","nbtFb","nbtBouz","nbtKume00"],
allSrc:["nbtFb","nbtAus","nbtBouz","nbtBouzK","nbtBouzT","nbtHonda","nbtToba","nbtTokai","nbtSudo","nbtKuwa","nbtOkuda","nbtKume98","nbtKume03","nbtKume00"]
});
