GROUPS.find(g=>g.id==="other").f.push("マトウダイ科");
DRAW.mato=o=>{const t=o.type||"mato",c="gmt"+(++gid),C={mato:["#7d7a5e","#b3ae92","#e6e1cd"],kaga:["#8f9aa5","#c6cdd4","#eef1f3"]}[t],B=t==="kaga"?"M118,150 C110,96 150,40 230,34 C310,30 400,62 450,110 L470,126 L470,154 L450,170 C400,226 310,252 230,246 C150,240 112,200 118,150 Z":"M112,150 C108,110 140,60 220,48 C300,38 400,60 450,110 L470,126 L470,154 L450,170 C400,222 300,244 220,234 C140,224 108,190 112,150 Z",F=f=>`fill="${f}" fill-opacity=".6" stroke="var(--fish-line)" stroke-width="1"`;
let s=`<defs><linearGradient id="${c}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C[0]}"/><stop offset=".5" stop-color="${C[1]}"/><stop offset="1" stop-color="${C[2]}"/></linearGradient></defs><path ${F(C[1])} d="M466,124 L540,96 C530,126 530,154 540,184 L466,156 Z"/><path ${F(C[1])} d="M330,46 C380,52 420,72 446,104 L440,110 C410,84 370,64 330,56 Z"/><path ${F(C[1])} d="M290,238 C360,232 410,206 446,172 L440,166 C400,198 350,222 290,230 Z"/><path ${F(C[1])} d="M188,222 L168,270 L214,230 Z"/>`;
s+=t==="kaga"?`<path ${F(C[1])} d="M200,40 L206,-2 L226,36 L240,4 L252,34 L270,14 L282,34 Z"/>`:`<path ${F(C[1])} d="M196,52 L184,-4 L214,46 L216,-8 L240,44 L250,0 L268,42 L282,8 L300,42 L314,18 L330,46 Z"/>`;
s+=`<path d="${B}" fill="url(#${c})" stroke="var(--fish-line)" stroke-width="1.2"/>`;
s+=t==="kaga"?`<circle cx="276" cy="140" r="22" fill="#4a5560" opacity=".22"/>`:`<circle cx="270" cy="140" r="29" fill="#e8d27a" opacity=".75"/><circle cx="270" cy="140" r="22" fill="#1d1a18" opacity=".88"/>`;
[[340,58],[370,66],[400,80],[425,96],[300,228],[340,222],[380,208],[415,188]].forEach(p=>{const u=p[1]>150?6:-6;s+=`<path d="M${p[0]-6},${p[1]} L${p[0]},${p[1]+u} L${p[0]+6},${p[1]} Z" fill="var(--fish-line)" opacity=".7"/>`;});
if(t==="kaga")[[180,70],[160,110],[200,200]].forEach(p=>{s+=`<path d="M${p[0]},${p[1]} l8,-8 l8,8 l-8,8 Z" fill="var(--fish-line)" opacity=".5"/>`;});
s+=`<path d="M200,64 C176,120 176,180 200,222" fill="none" stroke="var(--fish-line)" opacity=".6"/><path ${F(C[0])} d="M106,146 L132,122 L142,132 L112,158 Z"/><circle cx="170" cy="106" r="14" fill="var(--eye)" stroke="var(--fish-line)"/><circle cx="169" cy="106" r="7" fill="#13212b"/>`;
(o.marks||[]).forEach(m=>{s+=mark(m);});return `<svg viewBox="${o.vbK||"40 -14 520 296"}" role="img" aria-label="${o.label||"マトウダイのイラスト"}">${s}</svg>`;};
Object.assign(SRC,{
mtoFra:{t:"水産研究・教育機構 令和6（2024）年度資源評価調査報告書（拡大種）マトウダイ 日本海西・東シナ海海域（FRA-SA2025-RE06-07）",u:"https://abchan.fra.go.jp/wpt/wp-content/uploads/2025/03/trends_2024_183.pdf"},
mtoYon02:{t:"Yoneda M, Yamasaki S, Yamamoto K, Horikawa H, Matsuyama M（2002）Age and growth of John Dory, Zeus faber, in the East China Sea．ICES J Mar Sci 59:749-756（資源評価報告書の引用による）",u:"https://abchan.fra.go.jp/wpt/wp-content/uploads/2025/03/trends_2024_183.pdf"},
mtoYon06:{t:"Yoneda M, Yamamoto K, Yamasaki S, Matsuyama M（2006）Growth and maturation variability of female John Dory in the East China Sea in relation to thermal gradients．JMBA UK 86(4):885-892",u:"https://marineinfo.org/doc/publication/116835"},
mtoFb:{t:"FishBase「Zeus faber, John dory」",u:"https://www.fishbase.se/summary/Zeus-faber.html"},
mtoAus:{t:"Fishes of Australia「John Dory, Zeus faber」（Ward et al. 2008 ほか）",u:"https://fishesofaustralia.net.au/home/species/1492"},
mtoAm:{t:"Australian Museum「John Dory, Zeus faber」",u:"https://australian.museum/learn/animals/fishes/john-dory-zeus-faber/"},
mtoBouz:{t:"市場魚貝類図鑑（ぼうずコンニャク）「マトウダイ」",u:"https://www.zukan-bouz.com/syu/%E3%83%9E%E3%83%88%E3%82%A6%E3%83%80%E3%82%A4"},
mtoBouzK:{t:"市場魚貝類図鑑（ぼうずコンニャク）「カガミダイ」",u:"https://www.zukan-bouz.com/syu/%E3%82%AB%E3%82%AC%E3%83%9F%E3%83%80%E3%82%A4"},
mtoHonda:{t:"Honda釣り倶楽部 魚図鑑 マトウダイ",u:"https://www.honda.co.jp/fishing/picture-book/matoudai/"},
mtoDaiwa:{t:"ダイワ 釣り入門「ヒラメ泳がせ釣り」",u:"https://www.daiwa.com/jp/beginner/place/hirame_oyogase"},
mtoScuba:{t:"SCUBA MONSTERS「マトウダイ 西伊豆・大瀬崎の冬の風物詩」（ダイバーの観察記録）",u:"https://scuba-monsters.com/john-dory/"}
});
Object.assign(FIGS,{
"mto-body":()=>figKeysK("マトウダイの体（見分けのポイント）",{kind:"mato",label:"番号付きのマトウダイの図",marks:[[1,270,140,300,268],[2,250,0,120,12],[3,110,150,64,200],[4,400,80,480,30],[5,178,252,110,262]]},
["<b>体の中央の黒い丸</b>：明るい縁取りがある（Fishes of Australia）","<b>背びれのとげが長い</b>：とげは10本、先が糸状（同）","<b>大きく前へ伸びる口</b>（同）","<b>背びれ・しりびれの付け根の骨板</b>：とげ状の板が並ぶ（同）","<b>長い腹びれ</b>（模式図）"],"模式図。体は極めて薄く、正面からは細い板に見える。"),
"mto-compare":()=>figPair("マトウダイとカガミダイ",[["マトウダイ","マトウダイ科 マトウダイ属",{kind:"mato",label:"マトウダイの模式図"},"黒い丸がはっきり。茶色〜灰色。水深30〜400m"],["カガミダイ","マトウダイ科 カガミダイ属",{kind:"mato",type:"kaga",label:"カガミダイの模式図"},"銀色で黒い丸は薄い。鱗がない。主に160〜260m"]],"特徴はぼうずコンニャク・Fishes of Australia。形は模式図。"),
"mto-grow":()=>figLine("年齢と全長（東シナ海）",[{n:"雌",c:"var(--r3)",d:[[0,10.4],[1,15.5],[2,20],[3,24],[4,30.8],[5,36.3],[6,40.7]]},{n:"雄",c:"var(--sea)",d:[[0,12.1],[1,16],[2,19.4],[3,22.5],[4,27.5],[5,31.4],[6,34.4]]}],["1","2","3","4","6","8","10"],"cm","Yoneda ほか（2002）の成長式から計算（資源評価報告書）。横軸は歳。"),
"mto-mat":()=>figBarsH("成熟の大きさ（東シナ海）",[["雄：成魚とみなす大きさ",25,"var(--sea)"],["雌：半数が成熟（4.5歳）",32.4,"var(--r2)"],["雌：全部が成熟（8歳）",34.4,"var(--r3)"]],"cm","水産研究・教育機構 資源評価報告書（2024年度）。全長。"),
"mto-catch":()=>figBarsH("以西底びき網の漁獲量（東シナ海）",[["1996年",147],["2001年",206],["2008年",206],["2013年",122],["2018年",76],["2023年",32,"var(--r3)"]],"t","水産研究・教育機構 資源評価報告書（2024年度）。"),
"mto-season":()=>figGantt("マトウダイの一年",[["産卵期",[[1,6,"var(--r3)"],[11,12,"var(--r3)"]]],["産卵の盛期",[[2,4,"var(--r2)"]]],["船で釣れる",[[3,12]]],["浅場に来る（伊豆）",[[1,4,"var(--sea)"]]],["旬",[[1,2,"var(--ochre)"],[9,12,"var(--ochre)"]]]],"産卵は東シナ海（資源評価報告書）、釣期・旬はHonda、浅場はダイバーの観察記録。")
});
FISH.push({
id:"matoudai",name:"マトウダイ",kana:"まとうだい 的鯛 馬頭鯛 マトウ マトー バトウ カネタタキ マツダイ ウマダイ クルマダイ ヤイトウオ John Dory",
sci:"Zeus faber",author:"Linnaeus, 1758",
en:"John Dory",family:"マトウダイ科 マトウダイ属",
base:"本州中部の沖（船釣り・水深30〜150m）。年齢と資源は東シナ海",
hero:{kind:"mato"},heroCap:"体の中央の黒い丸が「的」",
rating:[1,1,3,3,3,2,2,2,2,2,2,1],spawn:[11,12,1,2,3,4,5,6],
lead:"体の真ん中に弓の的のような黒い丸を持つ平たい魚。泳ぎは遅いが、口を一瞬で前へ伸ばして小魚を吸い込む。ヒラメ泳がせの外道の定番で、ムニエルや刺身で味わえる。",
profileSrc:["mtoBouz","mtoFb","mtoHonda","mtoFra"],
profile:[
["和名","マトウダイ（的鯛・馬頭鯛）[確]"],
["学名","<i>Zeus faber</i> Linnaeus, 1758。旧 <i>Z. japonicus</i> [確]"],
["英名","John Dory。St. Peter's fish とも [確]"],
["分類","マトウダイ科 マトウダイ属 [確]"],
["大きさ","日本では全長30〜40cm。世界最大90cm・8kg [確]"],
["寿命","世界の記録で12歳 [確]"],
["旬","秋〜冬 [確]"],
["主な釣り方","船の泳がせ釣り（ヒラメ・根魚の外道）[確]"]
],
sections:[
{h:"分類と名前",html:`
<p>マトウダイ目マトウダイ科の魚。タイ科ではない [確]。</p>
<p><b>学名。</b>日本の個体は以前 <i>Z. japonicus</i> と呼ばれた [確]。</p>
<p><b>統一。</b>田中茂穂が大西洋と同種とし、<i>Z. faber</i> にまとめた [確]。</p>
<p><b>DNA。</b>欧州と南半球の群れは大きく違う。別種の可能性がある [説]。</p>
<p><b>見直し案。</b>日本・豪州・南アは <i>Z. japonicus</i> とすべきとの提案 [説]。</p>
<p><b>和名。</b>体の斑紋を弓の的に見立てた。馬の顔に似るので馬頭とも [説]。</p>
<p><b>地方名。</b>バトウ（山口・福岡）、カネタタキ（高知）など多数 [確]。</p>
<p class="note">英名 St. Peter's fish は、ペテロが魚を差し出す聖書の話による [確]。</p>`,src:["mtoBouz","mtoAus","mtoAm"]},
{h:"形態と見分け方",html:`
<figure class="fig" data-fig="mto-body"></figure>
<p><b>体形。</b>体は高く、極めて薄い [確]。</p>
<p><b>黒い丸。</b>体の中央に明るい縁取りの黒斑 [確]。</p>
<p><b>背びれ。</b>とげ10本、軟条21〜24本。とげが長い [確]。</p>
<p><b>骨板。</b>背びれとしりびれの付け根に、とげ状の板が並ぶ [確]。</p>
<p><b>口。</b>大きく、前へ大きく伸ばせる [確]。</p>
<p><b>幼魚。</b>若いうちは暗い褐色、成魚は銀色がかる [確]。</p>
<figure class="fig" data-fig="mto-compare"></figure>
<p><b>カガミダイ。</b>銀色で黒い丸が薄い。鱗がない [確]。</p>
<p><b>すむ深さ。</b>カガミダイはより深い160〜260mに多い [確]。</p>`,src:["mtoAus","mtoAm","mtoBouzK"]},
{h:"分布と生息環境",html:`
<p><b>国内。</b>北海道〜九州。日本海・太平洋・瀬戸内海 [確]。</p>
<p><b>世界。</b>東大西洋・地中海・黒海、豪州、南アなど [確]。</p>
<p><b>水深。</b>30〜400m。浅めに多い [確]。</p>
<p><b>東シナ海。</b>水深90〜150mの大陸棚の縁に多い [確]。</p>
<p><b>山口県沖。</b>見島寄りに多く、200m付近ではみられない [確]。</p>
<p><b>暮らし方。</b>海底の近くを単独で泳ぐ [確]。</p>
<p class="note">西伊豆・大瀬崎では1〜4月に成魚が浅場で見られる（ダイバーの記録）[説]。</p>`,src:["mtoBouz","mtoFb","mtoFra","mtoScuba"]},
{h:"生活史",html:`
<p><b>産卵期。</b>東シナ海では11月〜翌6月、盛期2〜4月 [確]。</p>
<p><b>産卵場。</b>主な分布域の大陸棚の縁と推測 [説]。</p>
<p><b>卵。</b>浮く卵を産む [確]。</p>
<p><b>年齢。</b>脊椎骨の輪紋で年齢を調べた [確]。</p>
<figure class="fig" data-fig="mto-grow"></figure>
<p><b>雌雄差。</b>雌の方が大きくなる [確]。</p>
<table><tr><th>年齢</th><th>雌（全長）</th><th>雄（全長）</th></tr><tr><td>1歳</td><td>10cm</td><td>12cm</td></tr><tr><td>3歳</td><td>20cm</td><td>19cm</td></tr><tr><td>5歳</td><td>28cm</td><td>25cm</td></tr><tr><td>10歳</td><td>41cm</td><td>34cm</td></tr></table>
<p class="note">表は成長式からの計算値。東シナ海の値 [確]。</p>
<figure class="fig" data-fig="mto-mat"></figure>
<p><b>北と南。</b>北の群れは太りがよく、早く成熟した [確]。</p>
<p><b>寿命。</b>世界の記録で12歳。日本の最高年齢は要確認 [確]。</p>`,src:["mtoFra","mtoYon02","mtoYon06","mtoFb"]},
{h:"食性と行動",html:`
<p><b>獲物。</b>東シナ海では魚が中心。イカやエビは少し [確]。</p>
<p><b>魚の種類。</b>ヒメスミクイウオ、ホタルジャコ、ニギス、カナガシラ類など [確]。</p>
<p><b>狩り。</b>正面からゆっくり近づき、口を一気に突き出す [確]。</p>
<p><b>薄い体。</b>正面からは細く見え、獲物に気づかれにくい [説]。</p>
<p><b>泳ぎ。</b>速くない。待ち伏せ型の捕食者 [確]。</p>
<figure class="fig" data-fig="mto-season"></figure>
<p class="note">日本沿岸での季節ごとの胃の中身は知見乏しい（要確認）。</p>`,src:["mtoFra","mtoAus","mtoHonda"]}
],
calSrc:["mtoHonda","mtoFra","mtoScuba"],
calendar:{rows:[
["1","産卵期","沖の砂泥底・浅場","中〜大","△","泳がせ"],
["2","産卵の盛期","沖の砂泥底・浅場","中〜大","△","泳がせ"],
["3","産卵の盛期","沖の砂泥底","中〜大","◎","泳がせ"],
["4","産卵の盛期","沖の砂泥底","中〜大","◎","泳がせ"],
["5","産卵期","沖の砂泥底","中","◎","泳がせ"],
["6","産卵期の終わり","沖の砂泥底","中","○","泳がせ"],
["7","成長期","沖の砂泥底","小〜中","○","泳がせ・胴突き"],
["8","成長期","沖の砂泥底","小〜中","○","泳がせ・胴突き"],
["9","成長期","沖の砂泥底","中","○","泳がせ"],
["10","成長期","沖の砂泥底","中","○","泳がせ"],
["11","産卵期の始まり","沖の砂泥底","中〜大","○","泳がせ"],
["12","産卵期","沖の砂泥底","中〜大","△","泳がせ"]],
note:"釣期3〜12月、春が最盛期（Honda）[確]。産卵期は東シナ海の値 [確]。月ごとの評価は経験則 [経]。"},
tactics:[
["船の泳がせ","3〜12月","水深30〜150mの砂泥底・魚礁","日中","底から1m前後","親バリ＋孫バリの2本バリ","活きイワシ・小アジ","前アタリで合わせず、大きく引き込むまで待つ [経]"],
["胴突き・サビキの外道","通年","沖の砂泥底","日中","底近く","胴突き仕掛け","掛かった小魚を食う","小魚ごと丸のみして上がることがある [経]"],
["堤防の泳がせ","冬〜春","深い港口・外海向きの堤防","朝夕","底近く","ウキまたはブッコミの泳がせ","活きアジ","浅場に来る時期だけの狙い。釣れる例は少ない [経]"],
["投げ釣り","—","—","—","—","—","—","沖の砂泥底にすむので、サーフの投げ釣りではほぼ狙えない [説]"]],
tacticsNote:"ヒラメ泳がせの外道の定番（Honda・ダイワ）[確]。ハリスや号数は船宿の指定に従う [経]。",
logic:[
{q:"「マトウダイはタイの仲間」",v:"否定的",c:"s",a:"マトウダイ目で、タイ科とは遠い。",src:["mtoBouz"]},
{q:"「泳がせは早合わせ禁物」",v:"一部あり",c:"s",a:"口を突き出して吸い込む捕食。飲み込みに間がある。",src:["mtoAus","mtoHonda","mtoDaiwa"]},
{q:"「冬は浅場に寄る」",v:"一部あり",c:"s",a:"伊豆では冬〜春に浅場で見られる。産卵期と重なる。",src:["mtoScuba","mtoFra"]},
{q:"「大きいのは雌」",v:"裏付けあり",c:"k",a:"東シナ海で雌の方が大きく育つ。",src:["mtoFra","mtoYon02"]},
{q:"「サーフから釣れる」",v:"否定的",c:"s",a:"主な生息は水深30m以深の沖。",src:["mtoBouz","mtoFra"]}],
fishery:`
<p><b>漁法。</b>底びき網・定置網・釣り [確]。</p>
<p><b>統計。</b>全国の漁獲統計はない [確]。</p>
<figure class="fig" data-fig="mto-catch"></figure>
<p><b>東シナ海。</b>以西底びき網は2001〜08年の約200tから2023年32tへ [確]。</p>
<p><b>山口県。</b>主要港で1999年424t、2023年170t [確]。</p>
<p><b>評価。</b>水準は中位、動向は減少（2024年度）[確]。</p>
<p><b>規制。</b>底びき網に夏の休漁がある。遊漁の規制は要確認 [確]。</p>
<p class="note">IUCNレッドリストは「情報不足」（DD）[確]。</p>`,
fisherySrc:["mtoFra","mtoBouz","mtoFb"],
food:`
<p><b>旬。</b>秋〜冬 [確]。</p>
<p><b>身。</b>白身。肝もおいしい [確]。</p>
<p><b>料理。</b>ムニエル・フライ・刺身・昆布締め・鍋 [確]。</p>
<p><b>産地。</b>日本海側でよく食べ、島根県浜田では刺身が並ぶ [確]。</p>
<p><b>扱い。</b>背びれのとげと骨板が鋭い。手袋を使う [経]。</p>
<p class="note">毒の報告は確認できず（要確認）。</p>`,
foodSrc:["mtoBouz","mtoHonda"],
stories:[
{h:"日本のマトウダイは別種かも",b:"DNAで欧州と南半球の群れは大きく違った。日本は豪州と同じ群れらしい。",f:"昔の学名 Z. japonicus が復活するかもしれない。",src:["mtoAus"],c:"説"},
{h:"雌は8歳でやっと全部成熟",b:"東シナ海の雌は全長32cm・4.5歳で半数、34cm・8歳で全部が成熟する。",f:"小型の雌を放せば、産卵する親が残る。",src:["mtoFra"],c:"確"},
{h:"20年で漁獲が6分の1",b:"以西底びき網の漁獲は2001年206t、2023年32t。",f:"東シナ海の資源は減少と判断された。",src:["mtoFra"],c:"確"},
{h:"北の雌は早く大人になる",b:"東シナ海の北の雌は、南より太りがよく早く成熟した。",f:"水温の差が関係するとされる。",src:["mtoYon06"],c:"確"},
{h:"聖ペテロの魚",b:"英名の一つ St. Peter's fish は、ペテロが魚を差し出す聖書の話から。",f:"豪州では Keparu などの名もある。",src:["mtoAm"],c:"確"},
{h:"深い魚礁のまわりを好む",b:"伊豆の浅場では、ロープやブイ、魚礁の近くに浮く姿が多い。",f:"泳がせは魚礁まわりが有望 [経]。",src:["mtoScuba"],c:"説"}],
mysteries:[
"日本の群れの学名は見直し中 [説]",
"産卵場ははっきりしない",
"本州中部沿岸での年齢と成長は知見乏しい",
"冬に浅場へ来る理由は確かめられていない",
"漁獲が減った原因は不明"],
mysterySrc:["mtoAus","mtoFra","mtoScuba"],
allSrc:["mtoFra","mtoYon02","mtoYon06","mtoFb","mtoAus","mtoAm","mtoBouz","mtoBouzK","mtoHonda","mtoDaiwa","mtoScuba"]
});
