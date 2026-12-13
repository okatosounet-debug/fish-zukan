DRAW.yomegochi=o=>{const D="#2e2a26",M=o.male!==false,s=DRAW.nezumi(Object.assign({},o,{male:true,tobi:true,marks:[],vbK:o.vbK||"20 6 500 186",label:o.label||"ヨメゴチのイラスト"}));let a=`<path d="M380,126 C420,124 470,128 512,136 C470,142 420,146 380,144 Z" fill="var(--karei-fin)" stroke="var(--fish-line)" stroke-width="1" stroke-linejoin="round"/><path d="M400,131 L500,136 M400,139 L490,137" stroke="${D}" stroke-width="1" opacity=".5"/>`;
if(M)a+=`<path d="M146,54 C154,30 172,16 200,12" fill="none" stroke="var(--fish-line)" stroke-width="2" stroke-linecap="round"/><path d="M158,52 C166,34 184,24 212,22" fill="none" stroke="var(--fish-line)" stroke-width="1.6" stroke-linecap="round"/>`;
a+=`<ellipse cx="160" cy="90" rx="6" ry="8" fill="${D}"/><ellipse cx="160" cy="90" rx="8.5" ry="10.5" fill="none" stroke="#f3ead8" stroke-width="1.6"/>`;
[[200,138],[240,140],[280,138]].forEach(p=>{a+=`<ellipse cx="${p[0]}" cy="${p[1]}" rx="7" ry="4" fill="${D}" opacity=".75"/>`;});
(o.marks||[]).forEach(k=>{a+=mark(k);});return s.replace("</svg>",a+"</svg>");};
Object.assign(SRC,{
ymgBouz:{t:"市場魚貝類図鑑（ぼうずコンニャク）「ヨメゴチ」",u:"https://www.zukan-bouz.com/syu/%E3%83%A8%E3%83%A1%E3%82%B4%E3%83%81"},
ymgFB:{t:"FishBase「Callionymus japonicus（Japanese longtail dragonet）」",u:"https://www.fishbase.se/summary/Calliurichthys-japonicus.html"},
ymgFao:{t:"Fricke R「Callionymidae」．FAO Species Identification Guide for Fishery Purposes: The living marine resources of the Western Central Pacific（Callionymus japonicus の項）",u:"https://www.fao.org/docrep/pdf/009/y0870e/y0870e22.pdf"},
ymgDiet:{t:"Gonzales BJ, Taniguchi N, Okamura O, Machida Y（1996）Diet and feeding behavior of two dragonets Calliurichthys japonicus and Repomucenus huguenini in Tosa Bay．Fisheries Science 62(6):902-908",u:"https://doi.org/10.2331/fishsci.62.902"},
ymgWen:{t:"Wikipedia英語版「Callionymus japonicus」（IUCN 2022 ほか）",u:"https://en.wikipedia.org/wiki/Callionymus_japonicus"}
});
Object.assign(FIGS,{
"ymg-body":()=>figKeysK("ヨメゴチの雄（見分けのポイント）",{kind:"yomegochi",vbK:"10 -14 516 226",label:"番号付きのヨメゴチの図",marks:[[1,122,114,110,24],[2,480,136,486,190],[3,200,12,250,8],[4,160,90,212,72],[5,240,140,250,200]]},
["<b>えらぶたの棘が長く、上縁に前向きの小さな鋸歯が5〜8本</b>（FAO）","<b>尾びれの中央の軟条が極端に長い</b>（FAO・ぼうず）","<b>雄は第1背びれの第1・第2棘が糸状に伸びる</b>。雌は伸びない（FAO）","<b>第1背びれの第3膜に目玉模様の黒斑</b>（FAO）","<b>体側に黒斑が一列</b>。しりびれの外側は黒い帯（FAO）"],"雄の模式図。目の後ろの骨の盛り上がり、尾柄で左右の側線がつながる点も特徴（ぼうず）。"),
"ymg-compare":()=>figPair("ヨメゴチと、「メゴチ」と呼ばれる仲間",[["ヨメゴチ","ネズッポ科 ヨメゴチ属",{kind:"yomegochi",label:"ヨメゴチ雄の模式図"},"大型で尾が極端に長い。水深20〜200mの砂泥"],["ネズミゴチ","ネズッポ科 ネズッポ属",{kind:"nezumi",male:true,label:"ネズミゴチ雄の模式図"},"小型。内湾の浅い砂地に多い"],["ヌメリゴチ","ネズッポ科 ネズッポ属",{kind:"numeri",label:"ヌメリゴチ雄の模式図"},"雄の第1背びれの後縁が黒い。尾は長くない"]],"ヨメゴチは FAO・ぼうずコンニャク、ほか2種はぼうずコンニャクの各項による。形は模式図。"),
"ymg-size":()=>figBarsH("大きさと成熟の目安（cm）",[["FAO：最大全長（尾を含む）",44,"var(--ochre)"],["FAO：ふつうの全長",35,"var(--ochre)"],["ぼうず：体長",22,"var(--sea)"],["FishBase：最大体長",20,"var(--sea)"],["土佐湾：雄の成熟（体長）",17.7,"var(--r3)"],["土佐湾：雌の成熟（体長）",12.5,"var(--r2)"]],"cm","全長は尾の先まで、体長は尾を含まない。成熟は Gonzales ほか（1997）。"),
"ymg-depth":()=>figBarsH("すむ水深と産卵の水深（m）",[["土佐湾：主な産卵場（浅）",90,"var(--r2)"],["土佐湾：主な産卵場（深）",120,"var(--r2)"],["FAO：深い側",150,"var(--r3)"],["ぼうず：深い側",200,"var(--r3)"],["FishBase：深い側",208,"var(--r3)"]],"m","浅い側はぼうず20m、FAO25m、FishBase5m。盛期の7月は産卵が湾の浅い側へ広がる（土佐湾）。"),
"ymg-season":()=>figGantt("ヨメゴチの一年（土佐湾）",[["繁殖が活発（夏）",[[6,8,"var(--r2)"]]],["産卵の盛期",[[7,7,"var(--r3)"]]],["浅い側へ広がる",[[7,7,"var(--ochre)"]]]],"Gonzales ほか（1997）の要旨による。夏の範囲（6〜8月）は目安で要確認。盛期の45〜120m層の水温は17.4〜21.6℃。"),
"ymg-temp":()=>figThermo("産卵盛期の水温（土佐湾・45〜120m）",[[17.4,"7月の下限"],[21.6,"7月の上限"]],"塩分は34.6〜35.0。本州中部での水温の好みは知見乏しい。")
});
FISH.push({
id:"yomegochi",name:"ヨメゴチ",kana:"よめごち 嫁鯒 ヨメゴチ ネズッポ メゴチ 老鼠 Japanese longtail dragonet Longtailed dragonet Calliurichthys japonicus Callionymus japonicus Callionymus longicaudatus",
sci:"Calliurichthys japonicus",author:"(Houttuyn, 1782)",
en:"Japanese longtail dragonet",family:"ネズッポ科 ヨメゴチ属",
base:"本州中部では外房〜相模湾・遠州灘・伊勢湾口の水深20m以深の砂泥底。産地の中心は愛知・和歌山",
hero:{kind:"yomegochi"},heroCap:"尾が極端に長いネズッポの仲間。雄は背びれの棘も糸のように伸びる",
rating:[1,1,1,2,2,2,3,3,2,2,1,1],spawn:[6,7,8],
lead:"「メゴチ」の仲間でいちばんの大物。尾が長く、やや深い砂泥にすむ。ぬめりが少なく、透明感のある白身。",
profileSrc:["ymgBouz","ymgFB","ymgFao","ymgWen"],
profile:[
["和名","ヨメゴチ（嫁鯒）[確]"],
["学名","<i>Calliurichthys japonicus</i> [確]。<i>Callionymus japonicus</i> とする扱いも [確]"],
["英名","Japanese longtail dragonet [確]"],
["分類","ネズッポ科 ヨメゴチ属 [確]"],
["大きさ","体長22cm前後 [確]。尾を含む全長は最大44cm [確]"],
["寿命","知見乏しい"],
["産卵期","夏。土佐湾の盛期は7月 [確]"],
["すみか","水深20〜200mの砂泥底 [確]"],
["主な釣り方","船のキス釣り・遠投の投げ釣りの外道 [経]"],
["食味","美味（ぼうず評価3/5）[説]"]
],
sections:[
{h:"分類と名前",html:`
<p>ネズッポ科ヨメゴチ属 [確]。</p>
<p><b>記載。</b>1782年、オランダの博物学者ホッタインによる [確]。</p>
<p><b>属。</b>ネズッポ属（Callionymus）に含める資料もある [確]。</p>
<p><b>目。</b>スズキ目とする本と、ヨウジウオ目とする資料がある [確]。</p>
<p><b>別名の学名。</b>1845年の <i>longicaudatus</i>（長い尾）など [確]。</p>
<p><b>和名。</b>漢字は嫁鯒。由来は不明 [確]。</p>
<p><b>外国名。</b>台湾では「老鼠」[確]。</p>
<p class="note">「メゴチ」はネズッポ科数種の混称。コチ科のメゴチとは別 [確]。</p>`,src:["ymgBouz","ymgWen","nmgBouz"]},
{h:"形態と見分け方",html:`
<figure class="fig" data-fig="ymg-body"></figure>
<p><b>尾。</b>中央の軟条が極端に長い [確]。</p>
<p><b>雄の背びれ。</b>第1背びれの第1・第2棘が糸状 [確]。</p>
<p><b>えらぶたの棘。</b>長く、上縁に前向きの小さな鋸歯 [確]。</p>
<p><b>頭。</b>目の後ろに骨の盛り上がり [確]。</p>
<p><b>側線。</b>尾柄で左右がつながる [確]。</p>
<p><b>鰭。</b>第1背びれ4棘、第2背びれ9軟条、しりびれ8軟条 [確]。</p>
<p><b>色。</b>背は暗褐色。体側に黒斑が一列 [確]。</p>
<p><b>目玉模様。</b>第1背びれの第3膜に黒い眼状斑 [確]。</p>
<figure class="fig" data-fig="ymg-compare"></figure>
<p><b>見分けの近道。</b>長い尾と大きさで分かる [説]。</p>
<p class="note">尾は傷みやすい。切れた個体は背びれと棘で見る [経]。</p>`,src:["ymgFao","ymgBouz","ymgFB"]},
{h:"分布と生息環境",html:`
<p><b>太平洋側。</b>千葉県外房〜九州南岸 [確]。</p>
<p><b>日本海側。</b>新潟県柏崎〜九州南岸、東シナ海 [確]。</p>
<p><b>瀬戸内海。</b>少ない [確]。</p>
<p><b>海外。</b>朝鮮半島南岸、台湾、広東省、豪州北西岸など [確]。</p>
<p><b>場所。</b>砂泥の海底 [確]。</p>
<figure class="fig" data-fig="ymg-depth"></figure>
<p><b>水深。</b>20〜200m（ぼうず）、25〜150m（FAO）[確]。</p>
<p><b>仲間との比較。</b>ネズッポ類ではやや深場の種 [確]。</p>
<p class="note">豪州・ニューギニアの集団は別種かもしれない [説]。</p>`,src:["ymgBouz","ymgFao","ymgFB"]},
{h:"生活史",html:`
<figure class="fig" data-fig="ymg-season"></figure>
<p><b>産卵。</b>年1回の産卵期。夏に活発 [確]。</p>
<p><b>盛期。</b>土佐湾では7月 [確]。</p>
<p><b>場所。</b>主に水深90〜120m [確]。</p>
<p><b>盛期の動き。</b>産卵が湾の浅い側へ広がる [確]。</p>
<figure class="fig" data-fig="ymg-temp"></figure>
<p><b>成熟。</b>雌は体長12.5cm、雄は17.7cm [確]。</p>
<figure class="fig" data-fig="ymg-size"></figure>
<p><b>回復力。</b>中程度。倍増に1.4〜4.4年と推定 [説]。</p>
<p class="note">年齢と成長、寿命は知見乏しい。</p>`,src:["nzTosa","ymgFB"]},
{h:"食性と行動",html:`
<p><b>主食。</b>ゴカイ類、ヨコエビ類、巻貝 [確]。</p>
<p><b>ほか。</b>クモヒトデ、二枚貝、クーマ類 [確]。</p>
<p><b>選り好み。</b>巻貝を積極的に選んで食べる [確]。</p>
<p><b>食べ方。</b>同じ湾の小型種よりも雑多に食べる [確]。</p>
<p><b>理由の説。</b>体の大きさと、深さによる見え方の差 [説]。</p>
<p><b>栄養段階。</b>3.4と推定 [説]。</p>
<p class="note">調査は土佐湾の1992〜1993年。本州中部の知見は乏しい。</p>`,src:["ymgDiet","ymgFB"]}
],
calSrc:["nzTosa","nzHonda"],
calendar:{rows:[
["1","冬","沖の砂泥（深め）","中〜大","△","底びき網で獲れる"],
["2","冬","沖の砂泥（深め）","中〜大","△","底びき網で獲れる"],
["3","—","沖の砂泥","中〜大","△","船のキス釣りの外道"],
["4","—","沖の砂泥","中〜大","○","船のキス・投げ釣り"],
["5","—","沖の砂泥","中〜大","○","船のキス・投げ釣り"],
["6","繁殖が活発に（説）","沖の砂泥","中〜大","○","船のキス・投げ釣り"],
["7","産卵の盛期（土佐湾）","浅い側へ広がる","大","◎","船のキス・遠投"],
["8","夏の繁殖期（説）","沖の砂泥","中〜大","◎","船のキス・遠投"],
["9","—","沖の砂泥","中〜大","○","船のキス・投げ釣り"],
["10","—","沖の砂泥","中〜大","○","船のキス・投げ釣り"],
["11","—","沖の砂泥","中〜大","△","船の外道"],
["12","冬","沖の砂泥（深め）","中〜大","△","底びき網で獲れる"]],
note:"産卵期は土佐湾の研究 [確]。釣れやすさは経験則 [経]。狙う人は少なく、多くはキス釣りの外道 [経]。"},
tactics:[
["遠投の投げ釣り（サーフ）","初夏〜秋（要確認）","遠浅でなく、沖が深く落ちる砂浜。遠州灘・外房など（要確認）","日中","底","投げ竿4m前後・オモリ25〜30号・PE1〜1.5号＋力糸・ハリス1.5〜2号・キス針8〜10号 [経]","アオイソメ・ジャリメ","水深20m以深にいるので、遠投で深みを探る [説]"],
["船のキス釣り","春〜秋","水深20〜40mの砂泥（要確認）","日中","底","キス竿・PE0.8〜1号・片天秤＋オモリ15号前後（船宿に要確認）","イソメ類","深めのポイントで混じりやすい [経]"],
["誘い方","—","—","—","底","仕掛けを底から離さず、ゆっくり引きずる [経]","—","底の小さな生き物を食べる [確]"],
["取り込みと扱い","—","—","—","—","魚つかみかタオルで持つ [経]","—","えらぶたの棘が鋭い。素手で握らない [経]"]],
tacticsNote:"えらぶたの棘で手を切りやすい [経]。サーフでは高波と離岸流に注意 [経]。船では救命胴衣を着る [経]。採捕の規則は都県ごとに要確認。",
logic:[
{q:"「メゴチは浅い砂浜の魚」",v:"一部あり",c:"s",a:"ヨメゴチは水深20〜200m。産卵の中心も90〜120mで、盛期だけ浅い側へ広がる。",src:["ymgBouz","nzTosa"]},
{q:"「メゴチ類の餌はゴカイだけ」",v:"否定的",c:"s",a:"ゴカイ類が多いが、巻貝・ヨコエビ・クモヒトデも食べ、巻貝は積極的に選ぶ。",src:["ymgDiet"]},
{q:"「夏がメゴチの季節」",v:"一部支持",c:"s",a:"土佐湾では7月が産卵の盛期で、浅い側にも出てくる。釣果の統計は知見乏しい。",src:["nzTosa"]},
{q:"「メゴチはぬめりが強く、さばきにくい」",v:"否定的",c:"e",a:"ヨメゴチは大型でぬめりが少なく、扱いやすいとされる。",src:["ymgBouz"]},
{q:"「雌雄は同じ大きさで大人になる」",v:"否定的",c:"s",a:"土佐湾では雌12.5cm、雄17.7cmで成熟。雄の方がずっと大きくなってから。",src:["nzTosa"]}],
fishery:`
<p><b>漁法。</b>底びき網で混獲される [確]。</p>
<p><b>産地。</b>愛知県と和歌山県が中心 [確]。</p>
<p><b>流通。</b>漁獲が少なく、ほぼ産地周辺で売買 [確]。</p>
<p><b>値段。</b>安い [確]。</p>
<p><b>海外。</b>タイ・フィリピンでエビ底びき網の混獲。鮮魚で売られる [確]。</p>
<p><b>弱さ。</b>漁獲への弱さは中程度（100点中36）[説]。</p>
<p><b>評価。</b>IUCN は低懸念（2022年）[確]。</p>
<p class="note">国の資源評価の対象外とみられる（要確認）。漁獲量の統計は知見乏しい。</p>`,
fisherySrc:["ymgBouz","ymgFao","ymgFB","ymgWen"],
food:`
<p><b>身。</b>透明感のある白身 [確]。</p>
<p><b>骨。</b>柔らかく、小骨が少ない [確]。</p>
<p><b>扱い。</b>大型でぬめりが少ない [確]。</p>
<p><b>注意。</b>加熱しすぎると硬く締まる [確]。</p>
<p><b>料理。</b>唐揚げ、天ぷら、煮つけ、一夜干し [確]。</p>
<p><b>生食。</b>鮮度がよければ刺身も [確]。</p>
<p><b>旬。</b>不明 [確]。</p>
<p class="note">釣ったら氷で冷やす。棘に注意してさばく [経]。</p>`,
foodSrc:["ymgBouz"],
stories:[
{h:"雄は大きくなるまで大人にならない",b:"土佐湾で成熟の大きさを調べた。",f:"雌は体長12.5cm、雄は17.7cm。雄は5cmも大きくなってから。",src:["nzTosa"],c:"確"},
{h:"巻貝を選んで食べる",b:"ゴカイやヨコエビも食べる。",f:"中でも巻貝を積極的に選んでいた。同じ湾の小型種とは好みが違う。",src:["ymgDiet"],c:"確"},
{h:"体の倍の長さまで",b:"最大全長は44cm（FAO）。",f:"体長は約20cm（FishBase）。差の多くは長い尾びれ。",src:["ymgFao","ymgFB"],c:"説"},
{h:"「長い尾」の学名は後回し",b:"1845年に <i>longicaudatus</i> とも名付けられた。",f:"先に1782年の名があり、そちらが使われる。",src:["ymgWen"],c:"確"},
{h:"産卵は深場、盛期だけ浅場へ",b:"主な産卵場は水深90〜120m。",f:"7月の盛期には湾の浅い側まで広がる。",src:["nzTosa"],c:"確"},
{h:"海の向こうは別種かも",b:"分布は日本から豪州まで。",f:"豪州とニューギニアの集団は別種の可能性がある。",src:["ymgFao"],c:"説"}],
mysteries:[
"和名「嫁」の由来は不明",
"年齢と成長、寿命は知見乏しい",
"雄の糸状の背びれと長い尾の役割は要確認",
"本州中部での産卵期と産卵場は知見乏しい",
"豪州・ニューギニアの集団が別種かは要確認",
"日本での漁獲量の統計は知見乏しい"],
mysterySrc:["ymgBouz","ymgFB","ymgFao","nzTosa"],
allSrc:["ymgBouz","ymgFB","ymgFao","ymgDiet","ymgWen","nzTosa","nzHonda","nmgBouz"]
});
