DRAW.okieso=o=>{const c="gok"+(++gid),F=`fill="#e9c46a" fill-opacity=".6" stroke="var(--fish-line)" stroke-width="1"`,B="M34,112 C38,94 62,86 110,86 C220,84 360,94 470,108 L470,128 C360,142 220,152 110,150 C62,150 38,140 34,124 Z";
let s=`<defs><linearGradient id="${c}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a6a4c"/><stop offset=".55" stop-color="#c9b48a"/><stop offset="1" stop-color="#f4efe4"/></linearGradient></defs><path ${F} d="M468,110 L556,72 L538,118 L556,164 L468,126 Z"/><path ${F} d="M196,86 L214,48 L236,52 L252,89 Z"/><path ${F} d="M392,100 C398,90 410,90 416,103 Z"/><path ${F} d="M330,144 L346,170 L404,160 L410,138 Z"/><path ${F} d="M168,148 L184,178 L216,150 Z"/><path d="${B}" fill="url(#${c})" stroke="var(--fish-line)" stroke-width="1.2"/>`;
[[100,232,98,470,112,"#f2c14e"],[96,232,110,470,118,"#8fd3e8"],[98,232,122,470,124,"#f2c14e"],[104,232,134,470,128,"#8fd3e8"]].forEach(([x,y1,a,x2,b,k])=>{s+=`<path d="M${x},${a} C200,${a-2} 360,${(a+b)/2} ${x2},${b}" fill="none" stroke="${k}" stroke-width="2.4" opacity=".85"/>`;});
s+=[150,230,310,390].map(x=>`<path d="M${x},90 l-8,52" stroke="#4a3d2a" stroke-width="7" opacity=".18"/>`).join("");
s+=`<path d="M34,118 L84,126" stroke="var(--fish-line)" stroke-width="1.6"/><path d="M86,94 C78,110 78,132 88,146" fill="none" stroke="var(--fish-line)" opacity=".6"/><path ${F} d="M100,118 C120,112 146,114 158,124 C142,128 118,127 100,124 Z"/><circle cx="56" cy="102" r="13" fill="var(--eye)" stroke="var(--fish-line)"/><circle cx="55" cy="102" r="6.5" fill="#13212b"/><circle cx="52" cy="99" r="1.8" fill="#fff"/>`;
(o.marks||[]).forEach(m=>{s+=mark(m);});return `<svg viewBox="${o.vbK||"10 30 580 170"}" role="img" aria-label="${o.label||"オキエソのイラスト"}">${s}</svg>`;};
Object.assign(SRC,{
okeBouz:{t:"市場魚貝類図鑑（ぼうずコンニャク）「オキエソ」",u:"https://www.zukan-bouz.com/syu/%E3%82%AA%E3%82%AD%E3%82%A8%E3%82%BD"},
okeYok:{t:"Yokota M, Fukuo Y, Watanabe S（2014）Age and growth of the snake fish Trachinocephalus myops in Tateyama Bay, East Japan, using otolith ring marks．Asian Fisheries Science：127-136",u:"https://agris.fao.org/search/en/records/647473912d3f560f80ab8a62"},
okePol:{t:"Polanco F.A., Acero P.A., Betancur-R. R.（2016）No longer a circumtropical species: revision of the lizardfishes in the Trachinocephalus myops species complex．J Fish Biol 89(2):1302-1323（FishBase文献ページ）",u:"https://www.fishbase.se/references/FBRefSummary.php?ID=110386"},
okeFb:{t:"FishBase「Trachinocephalus trachinus」",u:"https://fishbase.se/summary/69559"},
okeYang:{t:"Yang J-L, Chen L-H, Hu T-J（2013）Maturity and spawning of painted lizardfish, Trachinocephalus myops, in the southeastern China Sea．J Appl Ichthyol 29(5):1050-1055",u:"https://bvbvf1.bib-bvb.de/vufind/PrimoRecord/cdi_proquest_miscellaneous_1468348792"},
okeTake:{t:"Takeuchi N ほか（2007）Diets of 45 fish species from 17 families at Kuchierabu-jima Island．広島大学生物圏科学研究科紀要46:5-13",u:"https://ir.lib.hiroshima-u.ac.jp/30183/files/12019"},
okeWja:{t:"ウィキペディア「オキエソ」（岡村収監修『日本の海水魚』ほかを引用）",u:"https://ja.wikipedia.org/wiki/%E3%82%AA%E3%82%AD%E3%82%A8%E3%82%BD"},
okeShima:{t:"シマノ「エソの特徴と釣り方」",u:"https://fish.shimano.com/ja-JP/content/beginners/fish/eso/index.html"}
});
Object.assign(FIGS,{
"oke-body":()=>figKeysK("オキエソの体（見分けのポイント）",{kind:"okieso",label:"番号付きのオキエソの図",marks:[[1,40,114,24,180],[2,56,102,70,44],[3,300,110,300,40],[4,370,150,380,194],[5,404,97,430,48]]},
["<b>吻がとても短い</b>。頭が丸く寸詰まり（ぼうずコンニャク）","<b>大きな目が頭の前寄り</b>（同）","<b>黄色と水色の縦の線</b>。黄色は片側3〜4本（Wikipedia日本語版）","<b>尻びれの付け根が長い</b>（同）","<b>小さな脂びれ</b>。エソ科の特徴 [確]"],"模式図。ぼんやりした暗い横帯が出る個体もいる。"),
"oke-compare":()=>figPair("オキエソとワニエソ",[["オキエソ","エソ科 オキエソ属",{kind:"okieso",label:"オキエソの模式図"},"吻が短く頭が丸い。黄と水色の縦線。30cm前後"],["ワニエソ","エソ科 マエソ属",{kind:"eso",label:"ワニエソの模式図"},"吻が長い。縦線なし。60cmを超える"]],"属が違う。形は特徴を強調した模式図。"),
"oke-grow":()=>figLine("年齢と尾叉長（館山湾）",[{n:"雌",c:"var(--r3)",d:[[0,14.3],[1,20.4],[2,25.2],[3,29],[4,31.9],[5,34.2],[6,36],[7,37.4]]},{n:"雄",c:"var(--sea)",d:[[0,13.1],[1,18.3],[2,22.4],[3,25.6],[4,28.2],[5,30.2],[6,31.8],[7,33.1]]}],["1","2","3","4","5","6","7","8"],"cm","Yokota ほか（2014）の成長式から計算。横軸は歳。11歳の個体もいた。"),
"oke-spawn":()=>figGantt("産卵期と釣期",[["館山湾（産卵）",[[8,9,"var(--r3)"]]],["相模湾（子持ち）",[[9,10,"var(--r2)"]]],["中国南東（産卵）",[[2,4,"var(--ochre)"],[8,10,"var(--ochre)"]]],["キス釣りで掛かる",[[5,10,"var(--sea)"]]]],"Yokota ほか（2014）、ぼうずコンニャク、Yang ほか（2013）。釣期は経験則。"),
"oke-food":()=>figBarsH("胃の中身（口永良部島・21尾）",[["甲殻類",71,"var(--ochre)"],["魚類",48,"var(--sea)"],["エビ類",29,"var(--ochre)"],["アミ類",24,"var(--ochre)"],["キビナゴ",10,"var(--sea)"],["多毛類",5,"var(--r2)"]],"%","出現頻度。Takeuchi ほか（2007）。体長11.5〜23cm。")
});
FISH.push({
id:"okieso",name:"オキエソ",kana:"おきえそ 沖鱛 沖狗母魚 エソ イソエソ イソギス シマエソ アマエソ ソラムキ カネタタキ ミズヨソ ゴウナエソ Indo-Pacific blunt-nose lizardfish",
sci:"Trachinocephalus trachinus",author:"(Temminck & Schlegel, 1846)",
en:"Indo-Pacific blunt-nose lizardfish",family:"エソ科 オキエソ属",
base:"本州中部の海（相模湾・房総・駿河湾のサーフと浅い砂地）。成長は館山湾",
hero:{kind:"okieso"},heroCap:"丸い頭と黄・水色の縦線",
rating:[0,0,0,1,2,3,3,3,3,2,1,0],spawn:[8,9,10],
lead:"「沖」と付くのに、エソで一番浅い砂地にすむ。昼は砂に潜って目だけ出す。キスの投げ釣りで、掛かったキスをくわえて上がる。",
profileSrc:["okeBouz","okeFb","okePol","okeYok"],
profile:[
["和名","オキエソ（沖鱛）[確]"],
["学名","<i>Trachinocephalus trachinus</i>。旧 <i>T. myops</i> [確]"],
["英名","Indo-Pacific blunt-nose lizardfish [確]"],
["分類","ヒメ目 エソ科 オキエソ属 [確]"],
["大きさ","ふつう20〜30cm。最大約40cm [確]"],
["寿命","館山湾で11歳の記録 [確]"],
["産卵期","夏〜秋（館山湾で8〜9月）[確]"],
["主な釣り方","キス・マゴチ狙いの投げ釣りの外道 [確]"]
],
sections:[
{h:"分類と名前",html:`
<p>ヒメ目エソ科オキエソ属 [確]。</p>
<p><b>記載。</b>1846年、テミンクとシュレーゲル [確]。</p>
<p><b>元の標本。</b>シーボルトが日本から持ち帰った [確]。</p>
<p><b>学名の復活。</b>長く世界共通の <i>T. myops</i> とされた [確]。</p>
<p><b>2016年の見直し。</b>鱗の数などの違いで分けられた [確]。</p>
<p><b>今の学名。</b>インド・太平洋の群れは <i>T. trachinus</i> [確]。</p>
<p><b>大西洋。</b><i>T. myops</i> は大西洋の種として残る [説]。</p>
<p><b>和名。</b>江ノ島の呼び名。「沖でとれるエソ」の意 [確]。</p>
<p><b>地方名。</b>イソギス（三崎）、カネタタキ（明石）など [確]。</p>
<p class="note">千葉のトラギスは地方名。標準和名のトラギスは別の魚 [確]。</p>`,src:["okeBouz","okePol","okeFb","okeWja"]},
{h:"形態と見分け方",html:`
<figure class="fig" data-fig="oke-body"></figure>
<p><b>体。</b>円筒形。マエソ類より太く短い [確]。</p>
<p><b>頭。</b>吻が極端に短く、目が前にある [確]。</p>
<p><b>口。</b>大きく、細かく鋭い歯が並ぶ [確]。</p>
<p><b>色。</b>黄色と水色の縦線が交互に走る [確]。</p>
<p><b>腹びれ。</b>外側が短く、内側が長い [確]。</p>
<p><b>鰭の数。</b>背びれ11〜14、尻びれ13〜18軟条 [確]。</p>
<figure class="fig" data-fig="oke-compare"></figure>
<p><b>ワニエソ・マエソとの違い。</b>頭の丸さと縦線ですぐ分かる [経]。</p>
<p class="note">皮は厚く丈夫。鱗は細かく取りやすい [確]。</p>`,src:["okeBouz","okeWja","okeFb"]},
{h:"分布と生息環境",html:`
<p><b>日本。</b>岩手〜九州の太平洋側、新潟〜九州の日本海側 [確]。</p>
<p><b>ほか。</b>瀬戸内海、小笠原、沖縄 [確]。</p>
<p><b>海外。</b>紅海・東アフリカ〜ハワイ [確]。</p>
<p><b>すみか。</b>浅い砂地。エソ類で最も浅い [確]。</p>
<p><b>水深。</b>100m以浅、とくに20m前後に多い [確]。</p>
<p><b>記録の幅。</b>3〜388m。ふつうは40〜183m（世界）[確]。</p>
<p><b>汽水。</b>河口にも入る [確]。</p>
<p class="note">稚魚は岸近くの藻場でも見られる [確]。</p>`,src:["okeBouz","okeWja","okeFb"]},
{h:"生活史",html:`
<figure class="fig" data-fig="oke-spawn"></figure>
<p><b>産卵期（館山湾）。</b>8〜9月 [確]。</p>
<p><b>相模湾。</b>9〜10月に白子・真子を持つ [確]。</p>
<p><b>中国南東の海。</b>2〜4月と8〜10月の2回 [確]。</p>
<p><b>卵。</b>直径1.1〜1.2mm。ばらばらに浮く [確]。</p>
<p><b>成熟。</b>尾叉長18cm前後で半数が成熟（中国南東）[確]。</p>
<figure class="fig" data-fig="oke-grow"></figure>
<p><b>成長。</b>2歳で約20cm、5歳で約30cm（館山湾）[確]。</p>
<p><b>雌雄差。</b>雌のほうが大きくなる [確]。</p>
<p><b>年輪。</b>耳石の不透明帯が年1回、6月ごろできる [確]。</p>
<p><b>寿命。</b>2〜11歳の個体が採れた [確]。</p>
<p class="note">本州中部の成熟サイズは要確認。</p>`,src:["okeYok","okeYang","okeBouz","okeWja"]},
{h:"食性と行動",html:`
<figure class="fig" data-fig="oke-food"></figure>
<p><b>エサ。</b>小魚と、エビ・アミなどの甲殻類 [確]。</p>
<p><b>待ち伏せ。</b>砂に潜り、目だけ出して待つ [確]。</p>
<p><b>逃げ方。</b>驚くと少し泳ぎ、すぐまた潜る [確]。</p>
<p><b>昼と夜。</b>昼は砂で休み、夜は底近くを泳ぐ [説]。</p>
<p><b>地方名の訳。</b>ソラムキ（白浜）は上を向く姿から？ 要確認。</p>
<p class="note">本州中部での食性の調査は知見乏しい。</p>`,src:["okeFb","okeTake","okeWja","okeBouz"]}
],
calSrc:["okeBouz","okeYok","okeShima"],
calendar:{rows:[
["1","冬","深め","—","×","岸ではほぼ釣れない"],
["2","冬","深め","—","×","同上"],
["3","初春","深め","—","×","同上"],
["4","春","砂地","15〜25cm","△","水温上昇で浅場へ"],
["5","初夏","サーフ","15〜25cm","○","キス釣りに混じる"],
["6","初夏","サーフ","15〜30cm","◎","キスの盛期と重なる"],
["7","夏","サーフ","15〜30cm","◎","夜も掛かる"],
["8","夏","サーフ","20〜30cm","◎","産卵期（館山湾）"],
["9","秋","サーフ","20〜35cm","◎","子持ちが多い（相模湾）"],
["10","秋","サーフ","20〜35cm","○","子持ちの煮つけ向き"],
["11","晩秋","やや深め","15〜30cm","△","減る"],
["12","冬","深め","—","×","ほぼ釣れない"]],
note:"産卵期は館山湾と相模湾の記録 [確]。各月の評価と居場所は本州中部の経験則 [経]。冬の居場所は知見乏しい。"},
tactics:[
["投げ釣り（キス仕掛け）","5〜10月","遠浅のサーフ・堤防の砂地","日中・朝夕","底","投げ竿27〜30号・PE0.8〜1.5号・天秤25〜30号・キス針7〜9号","イシゴカイ・アオイソメ","狙わずとも掛かる。キスを丸のみする [確]"],
["投げ泳がせ","6〜10月","サーフ・河口","朝夕・夜","底","投げ竿・道糸3〜5号・孫バリ仕掛け","小アジ・キス","マゴチ仕掛けの流用でよい [確]"],
["ルアー","6〜10月","サーフ","朝夕","底〜1m上","ヒラメ用タックル","ワーム・ミノー・メタルジグ","底から1〜2m上をただ巻き [確]"],
["船の小物釣り","6〜10月","水深10〜30mの砂地","日中","底","船竿・オモリ15〜30号","アオイソメ・エビ","キス・メゴチ船の外道 [経]"],
["夜の投げ","7〜9月","サーフ・港内","夜","底","投げ竿","アオイソメ","夜に動くとされる [説]"]],
tacticsNote:"歯が鋭い。口に指を入れず、プライヤーで外す [経]。キスを食われたら、近くにまだいる [経]。漁業権や採捕の地域の決まりは要確認。",
logic:[
{q:"「オキエソは沖の魚」",v:"否定的",c:"s",a:"エソ類で一番浅い砂地にすむ。名は江ノ島の呼び名。",src:["okeBouz"]},
{q:"「エソは全部、かまぼこ向き」",v:"一部あり",c:"s",a:"練り製品にするとの記述と、向かないとの記述がある。",src:["okeWja","okeBouz"]},
{q:"「世界中の海に同じ種がいる」",v:"否定的",c:"s",a:"2016年に分けられた。日本のものは <i>T. trachinus</i>。",src:["okePol","okeFb"]},
{q:"「大きいのは長生きの雌」",v:"一部あり",c:"s",a:"雌が大きく育つ。30cm超は雌で4歳以上が目安。",src:["okeYok"]},
{q:"「キスを食べに寄ってくる」",v:"要確認",c:"e",a:"掛かったキスを襲うのは確か。キス目当てに寄るかは不明。",src:["okeBouz","okeTake"]}],
fishery:`
<p><b>獲り方。</b>底びき網・刺し網・定置網に混じる [確]。</p>
<p><b>量。</b>少なく、漁業の対象ではない [確]。</p>
<p><b>市場。</b>ごくまれに出回るが、値はつかない [確]。</p>
<p><b>館山湾。</b>練り製品の原料になりうると論文 [確]。</p>
<p><b>資源評価。</b>国の評価対象ではない [確]。</p>
<p class="note">釣りの採捕制限は特にない。地域の決まりは要確認。</p>`,
fisherySrc:["okeBouz","okeYok","okeWja"],
food:`
<p><b>身。</b>白身で、加熱しても硬くなりにくい [確]。</p>
<p><b>難点。</b>小骨がとても多い [確]。</p>
<p><b>唐揚げ。</b>二度揚げで骨ごと食べられる [確]。</p>
<p><b>煮つけ。</b>9〜10月の子持ちがうまい（相模湾）[確]。</p>
<p><b>すり身。</b>骨ごとたたいて、つみれにする [経]。</p>
<p><b>選び方。</b>張りがあり、色あせていないもの [確]。</p>
<p class="note">釣ったらすぐ締めて冷やす [経]。旬は夏とする推測がある [説]。</p>`,
foodSrc:["okeBouz"],
stories:[
{h:"沖なのに一番浅い",b:"名は江ノ島の「沖でとれるエソ」。",f:"実際はエソ類で最も浅場。イソエソの名が合うとの説も。",src:["okeBouz"],c:"確"},
{h:"キスをくわえて上がる",b:"キス釣りの常連の外道。",f:"掛かったシロギスをくわえたまま上がることがある。",src:["okeBouz"],c:"確"},
{h:"世界種から日本の種へ",b:"200年以上、世界に1種とされた。",f:"2016年、日本産を元にした学名が復活した。",src:["okePol","okeFb"],c:"確"},
{h:"11歳の小さな魚",b:"館山湾で2〜11歳が採れた。",f:"30cm前後の魚としては長生き。",src:["okeYok"],c:"確"},
{h:"年2回の産卵",b:"中国南東の海では2〜4月と8〜10月。",f:"館山湾では8〜9月の1回。海域で違う。",src:["okeYang","okeYok"],c:"確"},
{h:"小さなキビナゴも食べる",b:"口永良部島の21尾の胃を調べた。",f:"半分近くから魚、7割から甲殻類が出た。",src:["okeTake"],c:"確"}],
mysteries:[
"本州中部の冬の居場所は知見乏しい",
"産卵の回数が海域で違う理由は要確認",
"卵から稚魚までの育ち方は知見乏しい",
"日本の個体がすべて <i>T. trachinus</i> かは要確認",
"本州中部の食性の季節変化は知見乏しい"],
mysterySrc:["okeYok","okeYang","okePol"],
allSrc:["okeBouz","okeYok","okePol","okeFb","okeYang","okeTake","okeWja","okeShima"]
});
