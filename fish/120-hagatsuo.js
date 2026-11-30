DRAW.haga=o=>{const c="ghg"+(++gid),F=`fill="var(--fin)" stroke="var(--fish-line)" stroke-width="1" stroke-linejoin="round"`,B="M24,120 C50,94 130,74 250,72 C370,72 462,96 516,114 L516,128 C462,146 370,168 250,168 C130,168 50,148 24,124 Z";
let s=`<defs><linearGradient id="${c}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#25425c"/><stop offset=".42" stop-color="#5d7d96"/><stop offset=".56" stop-color="#d3dade"/><stop offset="1" stop-color="var(--belly)"/></linearGradient><clipPath id="${c}c"><path d="${B}"/></clipPath></defs><path ${F} d="M128,80 L140,52 L170,50 L210,58 L250,66 L290,70 L300,73 Z"/><path ${F} d="M306,73 L318,56 L334,58 L344,74 Z"/><path ${F} d="M320,166 L332,182 L348,180 L354,164 Z"/>`;
for(let i=0;i<7;i++){const x=356+i*21,yt=76+i*6,yb=164-i*6;s+=`<path ${F} d="M${x},${yt+1} L${x+6},${yt-8} L${x+12},${yt+2} Z"/><path ${F} d="M${x},${yb-1} L${x+6},${yb+8} L${x+12},${yb-2} Z"/>`;}
s+=`<path ${F} d="M512,114 C536,98 560,74 592,46 C582,86 572,108 566,121 C572,134 582,156 592,196 C560,168 536,144 512,128 Z"/><path d="${B}" fill="url(#${c})" stroke="var(--fish-line)" stroke-width="1.3"/><g clip-path="url(#${c}c)">`;
for(let k=0;k<7;k++){const y=78+k*7;s+=`<path d="M${110+k*8},${y+10} L520,${y-4+k*3}" stroke="#0f2238" stroke-width="2.4" opacity=".7"/>`;}
s+=`</g><path ${F} d="M112,118 C138,108 162,108 178,116 C160,124 136,128 114,126 Z"/><path d="M92,88 C80,106 80,138 94,156" fill="none" stroke="var(--fish-line)" stroke-width="1.2" opacity=".65"/><path d="M24,122 L76,128" stroke="var(--fish-line)" stroke-width="1.4"/>`;
for(let x=32;x<72;x+=8)s+=`<path d="M${x},${121+(x-24)/9} l3,-5 l3,5" fill="#fff" stroke="var(--fish-line)" stroke-width=".6"/>`;
s+=`<circle cx="58" cy="108" r="10" fill="var(--eye)" stroke="var(--fish-line)" stroke-width="1.1"/><circle cx="57" cy="108" r="5" fill="#13212b"/><circle cx="55" cy="106" r="1.5" fill="#fff"/>`;
(o.marks||[]).forEach(m=>{s+=mark(m);});return `<svg viewBox="${o.vbK||"10 30 594 176"}" role="img" aria-label="${o.label||"ハガツオのイラスト"}">${s}</svg>`;};
Object.assign(SRC,{
hgtBouz:{t:"市場魚貝類図鑑（ぼうずコンニャク）「ハガツオ」",u:"https://www.zukan-bouz.com/syu/%E3%83%8F%E3%82%AC%E3%83%84%E3%82%AA"},
hgtHonda:{t:"Honda釣り倶楽部 魚図鑑 ハガツオ",u:"https://www.honda.co.jp/fishing/picture-book/hagatsuo/"},
hgtFb:{t:"FishBase「Sarda orientalis, Striped bonito」（Collette & Nauen 1983 ほか）",u:"https://www.fishbase.se/summary/Sarda-orientalis.html"},
hgtKochi:{t:"高知県水産試験場 成果報告「ハガツオ」（土佐清水の立縄漁獲量・季節変動）",u:"https://www.pref.kochi.lg.jp/doc/seikahoukokusyo-aohon28/file_contents/hagatsuo.pdf"},
hgtYama:{t:"山下慶太郎「ハガツオの活魚輸送試験・資源生態調査」高知県水産試験場 事業報告（2016〜2018年の調査）",u:"https://www.pref.kochi.lg.jp/doc/2018122100216/file_contents/file_20181221522297_1.pdf"},
hgtHarada:{t:"原田輝雄・村田修・宮下盛（1974）ハガツオの人工ふ化と仔稚魚の飼育．近畿大学農学部紀要 7:1-4",u:"https://kindai.repo.nii.ac.jp/records/5154"},
hgtKaji:{t:"Kaji T, Kodama M, Arai H, Tagawa M, Tanaka M（2002）Precocious development of the digestive system in relation to early appearance of piscivory in striped bonito Sarda orientalis larvae．Fisheries Science 68(6):1212-1218",u:"https://www.jstage.jst.go.jp/article/fishsci1994/68/6/68_6_1212/_article/-char/en"},
hgtTake:{t:"竹内健・清水弘文・荒井寛（1998）人工採苗ハガツオの相対成長及び尾骨の形成．西海区水産研究所研究報告 76:11-18",u:"https://fra.repo.nii.ac.jp/records/2008136"},
hgtWiki:{t:"ウィキペディア「ハガツオ」（FishBase・各種図鑑を引用）",u:"https://ja.wikipedia.org/wiki/%E3%83%8F%E3%82%AC%E3%83%84%E3%82%AA"}
});
Object.assign(FIGS,{
"hgt-body":()=>figKeysK("ハガツオの体（見分けのポイント）",{kind:"haga",vbK:"10 6 594 206",label:"番号付きのハガツオの図",marks:[[1,300,84,330,20],[2,180,56,150,20],[3,50,126,40,200],[4,240,140,250,200],[5,400,124,420,200]]},
["<b>背の黒い縦縞</b>：細く斜めに並ぶ（ぼうずコンニャク）","<b>背びれが続く</b>：第1・第2背びれが接近（Honda）","<b>鋭い円錐形の歯</b>：「歯鰹」の名の由来（ぼうずコンニャク）","<b>腹に縞がない</b>：カツオは腹に縞（模式図）","<b>全身に小さな鱗</b>：カツオのような無鱗域がない（Honda）"],"模式図。釣った直後は白い横帯が10数本浮く（Honda）。"),
"hgt-compare":()=>figPair("ハガツオと似たサバ科",[["ハガツオ","サバ科 ハガツオ属",{kind:"haga",label:"ハガツオの模式図"},"背に斜めの縦縞。腹は無地。歯が鋭い"],["カツオ","サバ科 カツオ属",{kind:"katsuo",label:"カツオの模式図"},"腹に黒い縦縞。背は無地。鱗は胸のまわりだけ"],["スマ","サバ科 スマ属",{kind:"katsuo",suma:true,label:"スマの模式図"},"背にうねる模様。胸びれの下に黒い点"]],"特徴はぼうずコンニャク・Honda・ウィキペディア。形は模式図。"),
"hgt-grow":()=>figLine("ふ化後の成長（飼育・全長）",[{n:"ハガツオ",c:"var(--sea)",d:[[0,4.2],[1,14],[2,74],[3,106],[4,219],[5,290]]}],["0日","10日","20日","30日","42日","99日"],"mm","原田ほか（1974）近畿大学。良い条件での値。横軸の間隔は等しくない。"),
"hgt-size":()=>figBarsH("ハガツオの大きさ",[["よく見る大きさ（全長）",55,"var(--sea)"],["半数が成熟（FishBase）",47.8,"var(--r2)"],["高知の漁獲（尾叉長の上限）",75,"var(--r3)"],["最大（尾叉長）",102,"var(--r3)"]],"cm","FishBase・山下（高知県水産試験場）。高知の漁獲は45〜75cm。"),
"hgt-catch":()=>figBarsH("土佐清水の立縄漁の水揚げ",[["2001年（最多）",423,"var(--r3)"],["2009〜10年",10,"var(--r2)"],["2015年",72,"var(--sea)"]],"t","高知県水産試験場の成果報告。2009〜10年は「10トン余り」。"),
"hgt-temp":()=>figThermo("卵がかえった水温（飼育）",[[20,"下限。約50時間でふ化"],[24,"上限"]],"原田ほか（1974）。野外の値ではない。"),
"hgt-season":()=>figGantt("ハガツオの一年",[["生殖腺が発達（高知）",[[3,7,"var(--r2)"]]],["産卵期（土佐湾の推定）",[[4,6,"var(--r3)"]]],["立縄で多い（高知）",[[4,6,"var(--sea)"]]],["岸に寄る（南日本）",[[7,11]]],["旬",[[1,5,"var(--ochre)"],[10,12,"var(--ochre)"]]]],"高知県水産試験場・山下、釣期はHonda、旬はぼうずコンニャク。"),
"hgt-life":()=>figLifeG("ハガツオの一生",[["卵","沿岸の表層","春〜初夏","直径1.3〜1.45mmの浮く卵"],["仔魚","表層","ふ化〜約2週","4日目から他の魚の仔魚を食べる"],["稚魚","表層","1か月で約10cm","共食いが激しい"],["成魚","沿岸の表層の群れ","45〜75cm","カツオやマグロ類と群れることも"]])
});
FISH.push({
id:"hagatsuo",name:"ハガツオ",kana:"はがつお 歯鰹 キツネガツオ キツネ ホウサン トウサン スジガツオ シマガツオ スジマンダラ ヤマイヌ サバガツオ ナエ Striped bonito",
sci:"Sarda orientalis",author:"(Temminck & Schlegel, 1844)",
en:"Striped bonito",family:"サバ科 ハガツオ属",
base:"本州中部〜南日本の沿岸（船・磯・堤防）。資源と季節は高知県土佐湾",
hero:{kind:"haga"},heroCap:"背の斜めの縦縞と鋭い歯",
rating:[1,1,1,2,2,2,2,3,3,3,2,1],spawn:[4,5,6],
lead:"カツオに似るが、背に縦縞、口に鋭い歯を持つ。関西では歯の鋭さからキツネと呼ぶ。生まれて4日目から他の魚の子を食べ、1か月で10cmに育つ。鮮度がよければサバ科でも屈指の味だ。",
profileSrc:["hgtBouz","hgtFb","hgtHonda","hgtYama"],
profile:[
["和名","ハガツオ（歯鰹）[確]"],
["学名","<i>Sarda orientalis</i> [確]"],
["英名","Striped bonito [確]"],
["分類","サバ科 ハガツオ属 [確]"],
["大きさ","ふつう55cm以下。最大102cm・10.7kg [確]"],
["寿命","知見乏しい（要確認）"],
["旬","秋〜晩春。年中味が落ちにくい [確]"],
["主な釣り方","ジギング・泳がせ・岸からのルアー [確]"]
],
sections:[
{h:"分類と名前",html:`
<p>サバ科ハガツオ属の魚 [確]。</p>
<p><b>国内。</b>この属で日本にいるのは本種だけ [確]。</p>
<p><b>カツオとの距離。</b>属が違い、カツオにはあまり近くない [確]。</p>
<p><b>和名。</b>サバ科では歯が鋭く目立つので「歯鰹」[確]。</p>
<p><b>キツネ。</b>関西では犬歯状の歯からキツネと呼ぶ [確]。</p>
<p><b>ホウサン。</b>関東の呼び名。縦縞の織物「唐桟」が語源か [説]。</p>
<p><b>種小名。</b>orientalis＝東洋の [確]。</p>
<p class="note">田中茂穂は標準和名を「キツネガツオ」とした [確]。</p>`,src:["hgtBouz"]},
{h:"形態と見分け方",html:`
<figure class="fig" data-fig="hgt-body"></figure>
<p><b>体形。</b>紡錘形で、やや細長く少し平たい [確]。</p>
<p><b>縞。</b>背の上半分に細い黒の縦縞 [確]。</p>
<p><b>若い魚。</b>縞がとぎれとぎれになる [確]。</p>
<p><b>鱗。</b>全身が小さな鱗で覆われる [確]。</p>
<p><b>歯。</b>両あごに円錐形の鋭い歯 [確]。</p>
<p><b>背びれ。</b>とげ17〜19本。第2背びれと接近 [確]。</p>
<figure class="fig" data-fig="hgt-compare"></figure>
<p><b>カツオ。</b>縞は腹にあり、背は無地 [確]。</p>
<p><b>身の色。</b>カツオより淡いベージュ。血合いも淡い [確]。</p>
<p class="note">釣った直後は白い横帯が10数本浮く [確]。</p>`,src:["hgtBouz","hgtHonda","hgtFb","hgtWiki"]},
{h:"分布と生息環境",html:`
<p><b>国内。</b>北海道〜九州南岸、琉球列島 [確]。</p>
<p><b>多い所。</b>東北以南の沿岸表層 [確]。</p>
<p><b>世界。</b>インド・太平洋と東太平洋。分布にすき間が多い [確]。</p>
<p><b>水深。</b>1〜167m の記録 [確]。</p>
<p><b>群れ。</b>沿岸の表層を群れで回遊する [確]。</p>
<p><b>混群。</b>カツオやマグロ類と群れることがある [確]。</p>
<p class="note">東北・北海道では晩夏〜初秋に限られる [確]。</p>`,src:["hgtBouz","hgtKochi","hgtFb","hgtHonda"]},
{h:"生活史",html:`
<p><b>産卵期。</b>4〜8月（ぼうずコンニャク）[確]。</p>
<p><b>土佐湾。</b>生殖腺は3〜7月に発達。産卵は4〜6月ごろか [説]。</p>
<p><b>卵。</b>直径1.32〜1.45mm、ばらばらに浮く [確]。</p>
<figure class="fig" data-fig="hgt-temp"></figure>
<p><b>ふ化。</b>全長約4.2mm [確]。</p>
<p><b>魚食。</b>4日目から胃の中身はほぼ他の魚の仔魚 [確]。</p>
<p><b>消化管。</b>3日目に早くも大人型の胃ができ始める [確]。</p>
<figure class="fig" data-fig="hgt-grow"></figure>
<p><b>速さ。</b>30日で106mm、42日で219mm（飼育）[確]。</p>
<p><b>骨格。</b>尾の骨は全長28mmでそろい、54mmでほぼ骨化 [確]。</p>
<figure class="fig" data-fig="hgt-life"></figure>
<figure class="fig" data-fig="hgt-size"></figure>
<p><b>成熟。</b>半数成熟は47.8cm（FishBase）[確]。</p>
<p class="note">日本の野外での年齢と寿命は知見乏しい（要確認）。</p>`,src:["hgtBouz","hgtKochi","hgtYama","hgtHarada","hgtKaji","hgtTake","hgtFb"]},
{h:"食性と行動",html:`
<p><b>獲物。</b>イワシ類などの小魚、イカ、エビ・カニ類 [確]。</p>
<p><b>栄養段階。</b>4.2。魚食性が強い [確]。</p>
<p><b>仔魚。</b>プランクトンを食べるのは約1日だけ [確]。</p>
<p><b>共食い。</b>飼育では仔稚魚の共食いが激しい [確]。</p>
<p><b>大きさの移り変わり。</b>高知では9月の45〜50cmが翌3月に50〜60cmへ [確]。</p>
<figure class="fig" data-fig="hgt-season"></figure>
<p class="note">日本沿岸の成魚の胃の中身は知見乏しい（要確認）。</p>`,src:["hgtFb","hgtKochi","hgtHarada","hgtYama"]}
],
calSrc:["hgtHonda","hgtKochi","hgtYama","hgtBouz"],
calendar:{rows:[
["1","越冬","沖・定置網","中","△","ジギング"],
["2","越冬","沖・定置網","中","△","ジギング"],
["3","生殖腺が発達","沿岸","中〜大","△","ジギング・泳がせ"],
["4","産卵期","沿岸","大","○","ジギング・泳がせ"],
["5","産卵期・立縄の盛期","沿岸","大","○","ジギング・泳がせ"],
["6","産卵期","沿岸","大","○","ジギング・泳がせ"],
["7","抱卵","沿岸・岸近く","大","◎","ジギング・ショア"],
["8","岸に寄る","岸近く","中〜大","◎","ショア・トップ"],
["9","岸に寄る","岸近く","中","◎","ショア・トップ"],
["10","岸に寄る","岸近く","中","○","ショア・ジギング"],
["11","沖へ","沖","中","△","ジギング"],
["12","定置網で多い","沖・定置網","中","△","ジギング"]],
note:"岸の釣期は南日本で夏〜秋（Honda）[確]。季節の漁獲は高知の値 [確]。月ごとの評価は経験則 [経]。"},
tactics:[
["船のジギング","通年（春〜秋に多い）","沖の潮通しのよい所","朝夕","表層〜中層","PE3号前後＋リーダー30〜60lb","メタルジグ100〜200g","群れの層を探す [確]"],
["船の泳がせ","春〜秋","沖の根・青物の群れ","日中","中層","泳がせ仕掛け","活き小魚","青物狙いの外道で掛かる [確]"],
["磯・堤防のルアー","夏〜秋","外洋に面した磯・堤防","朝夕","表層","強めのシーバスタックル","ミノー・メタルジグ・ポッパー","飛距離が出るルアーが有利 [確]"],
["サーフのショアジギング","夏〜秋","外洋に面したサーフ","朝夕","表層〜中層","ショアジギングタックル","メタルジグ","群れが寄った時だけ。餌の投げ釣りでは狙いにくい [経]"]],
tacticsNote:"釣り方と道具はHonda [確]。歯が鋭いのでリーダーは太めにし、口に指を入れない [経]。",
logic:[
{q:"「ハガツオはカツオの仲間」",v:"一部あり",c:"s",a:"同じサバ科だが属が違う。近縁ではない。",src:["hgtBouz"]},
{q:"「歯が鋭いのでリーダーを太く」",v:"一部あり",c:"s",a:"円錐形の鋭い歯がある。切れる率の研究は未確認。",src:["hgtBouz","hgtHonda"]},
{q:"「春が一番釣れる」",v:"一部あり",c:"s",a:"高知の立縄は5月中心。岸では夏〜秋。",src:["hgtKochi","hgtHonda"]},
{q:"「小魚の群れにつく」",v:"裏付けあり",c:"k",a:"主な餌はイワシ類などの小魚。仔魚から魚食。",src:["hgtFb","hgtKaji"]},
{q:"「すぐ傷むので刺身は無理」",v:"否定的",c:"s",a:"鮮度落ちは早いが、締めれば刺身で最上級。",src:["hgtHonda","hgtWiki"]}],
fishery:`
<p><b>漁法。</b>立縄・一本釣り・巻き網・定置網 [確]。</p>
<p><b>混獲。</b>サバ・カツオ・マグロと一緒に揚がることが多い [確]。</p>
<p><b>高知。</b>県の水揚げは年100t前後。単価は高い [確]。</p>
<p><b>足摺岬。</b>周辺の立縄が県の約4割。主な混獲はゴマサバ [確]。</p>
<figure class="fig" data-fig="hgt-catch"></figure>
<p><b>増減。</b>2001年423tから2009〜10年は10t余りへ [確]。</p>
<p><b>回復。</b>2015年は72t。1隻あたり量は増加 [確]。</p>
<p><b>評価。</b>IUCNは「低懸念」（LC）[確]。</p>
<p class="note">国の資源評価や遊漁の規制は確認できず（要確認）。</p>`,
fisherySrc:["hgtWiki","hgtYama","hgtKochi","hgtFb"],
food:`
<p><b>旬。</b>秋〜晩春。年中味が落ちにくい [確]。</p>
<p><b>味。</b>カツオとサワラの中間。酸味が少なく甘い [確]。</p>
<p><b>料理。</b>刺身・たたき・焼霜造り・なめろう [確]。</p>
<p><b>真子。</b>卵巣も美味で、真子だけで売られる [確]。</p>
<p><b>郷土。</b>五島の「生節」、静岡の「塩かつお」[確]。</p>
<p><b>注意。</b>鮮度が落ちやすい。すぐ締めて冷やす [確]。</p>
<p class="note">サバ科なのでヒスタミン中毒に注意（要確認）。</p>`,
foodSrc:["hgtBouz","hgtHonda","hgtWiki"],
stories:[
{h:"生まれて4日で魚を食べる",b:"仔魚は4日目から、胃の中身がほぼ他の魚の仔魚になる。",f:"3日目に大人型の胃ができ始める。",src:["hgtKaji"],c:"確"},
{h:"1か月で10cm",b:"飼育ではふ化時4.2mmが30日で106mm、42日で219mmに。",f:"プランクトンを食べるのは約1日だけ。",src:["hgtHarada","hgtKochi"],c:"確"},
{h:"キツネと呼ばれる魚",b:"関西では鋭い歯からキツネと呼ぶ。",f:"田中茂穂は和名をキツネガツオとした。",src:["hgtBouz"],c:"確"},
{h:"水揚げが約40分の1に",b:"土佐清水の立縄は2001年423t、2009〜10年は10t余り。",f:"2015年は72tまで回復。",src:["hgtKochi"],c:"確"},
{h:"活かして運ぶ試み",b:"高知で活魚輸送を試し、23尾中11尾が港まで生きた。",f:"水槽を冷やさない船の方が生き残った。",src:["hgtYama"],c:"確"},
{h:"鰹節の原料にも",b:"モルディブでは荒節に加工される。",f:"スリランカ料理の味付けに使われる。",src:["hgtWiki","hgtBouz"],c:"確"}],
mysteries:[
"日本近海の年齢と寿命は知見乏しい",
"産卵場ははっきりしない",
"2000年代の漁獲急減の原因は不明",
"群れの回遊経路は未解明",
"成魚の季節ごとの餌は要確認"],
mysterySrc:["hgtYama","hgtKochi","hgtFb"],
allSrc:["hgtBouz","hgtHonda","hgtFb","hgtKochi","hgtYama","hgtHarada","hgtKaji","hgtTake","hgtWiki"]
});
