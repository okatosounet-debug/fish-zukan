DRAW.fugu=o=>{const sp=o.sp||"kusa",id="gfg"+(++gid),C={kusa:["#4f5a2e","#7b8448","#e6d47a"],komon:["#6e5332","#9a7a52","#f1ece0"],shosai:["#7d5f38","#a88a5e","#f1ece0"]}[sp],F=`fill="${C[1]}" stroke="var(--fish-line)" stroke-width="1" stroke-linejoin="round"`;
let s=`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C[0]}"/><stop offset=".48" stop-color="${C[1]}"/><stop offset=".57" stop-color="${C[2]}"/><stop offset=".66" stop-color="#fbfaf5"/><stop offset="1" stop-color="#fbfaf5"/></linearGradient></defs>
<path ${F} d="M318,108 C340,100 368,96 384,98 L384,150 C368,152 340,148 318,138 Z"/><path ${F} d="M258,80 C268,56 290,50 302,58 L292,94 Z"/><path ${F} d="M258,168 C268,190 290,196 302,188 L292,154 Z"/>
<path d="M40,122 C42,90 80,62 150,58 C220,56 280,82 322,108 L322,138 C280,162 220,186 150,186 C80,184 42,156 40,122 Z" fill="url(#${id})" stroke="var(--fish-line)" stroke-width="1.3"/>`;
if(sp==="kusa"){for(let i=0;i<46;i++){const x=70+((i*53)%240),y=70+((i*29)%46);if(y<132-(x-70)*.06&&y>58+Math.abs(x-170)*.14)s+=`<circle cx="${x}" cy="${y}" r="${2.2+(i%3)*.6}" fill="#fff" opacity=".9"/>`;}s+=`<ellipse cx="206" cy="120" rx="20" ry="15" fill="#15150c"/><ellipse cx="284" cy="96" rx="13" ry="9" fill="#15150c"/>`;}
if(sp==="komon"){for(let i=0;i<40;i++){const x=72+((i*97)%240),y=66+((i*13)%54);if(y<134-(x-70)*.06&&y>58+Math.abs(x-170)*.14)s+=`<circle cx="${x}" cy="${y}" r="3.6" fill="#f1e6c8" stroke="#4a3620" stroke-width=".8"/>`;}}
if(sp==="shosai"){[[110,82,26,12],[170,74,30,13],[236,90,26,11],[150,112,22,9],[220,124,20,8],[280,112,14,7]].forEach(e=>{s+=`<ellipse cx="${e[0]}" cy="${e[1]}" rx="${e[2]}" ry="${e[3]}" fill="#3e2c16" opacity=".55"/>`;});}
s+=`<path ${F} d="M150,120 C160,104 178,104 184,116 C178,130 162,134 150,126 Z"/><path d="M40,116 C33,118 33,128 40,130" fill="#f6f1e0" stroke="var(--fish-line)" stroke-width="1.2"/><circle cx="104" cy="92" r="12" fill="${sp==="kusa"?"#c4362c":"#e2c766"}" stroke="var(--fish-line)" stroke-width="1.1"/><circle cx="104" cy="92" r="6" fill="#13212b"/><circle cx="101" cy="89" r="1.7" fill="#fff"/>`;
(o.marks||[]).forEach(m=>{s+=mark(m);});return `<svg viewBox="${o.vbK||"20 30 380 180"}" role="img" aria-label="${o.label||"フグのイラスト"}">${s}</svg>`;};
Object.assign(SRC,{
kfMatsu:{t:"Matsuura K（2017）Taxonomic and nomenclatural comments on two puffers of the genus Takifugu with description of a new species, Takifugu flavipterus, from Japan．Bull Natl Mus Nat Sci Ser A 43(1):71-80",u:"https://web.kahaku.go.jp/research/publication/zoology/download/43_1/BNMNS_A43-1_71.pdf"},
kfMhlw:{t:"厚生労働省 自然毒のリスクプロファイル：魚類：フグ毒（日本沿岸でみられるフグ科魚類）",u:"https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/shokuhin/syokuchu/poison/animal_01.html"},
kfMhlw2:{t:"厚生労働省 自然毒のリスクプロファイル：フグ毒",u:"https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/shokuhin/syokuchu/poison/animal_det_01.html"},
kfBouz:{t:"市場魚貝類図鑑（ぼうずコンニャク）「クサフグ」",u:"https://www.zukan-bouz.com/syu/%E3%82%AF%E3%82%B5%E3%83%95%E3%82%B0"},
kfHonda:{t:"Honda釣り倶楽部 魚図鑑 クサフグ",u:"https://www.honda.co.jp/fishing/picture-book/kusafugu/"},
kfChen:{t:"Chen J, Katada Y, et al., Yoshimura T（2022）浜辺の一斉産卵を同期させるフェロモン PGE2．Current Biology（名古屋大学ITbM発表）",u:"https://www.itbm.nagoya-u.ac.jp/en/research/2022/10/post-48.php"},
kfNoguchi:{t:"Noguchi Y, Suzuki T, et al., Abe H（2022）クサフグは無毒のTTX類縁体5,6,11-trideoxyTTXのにおいに誘引される．Scientific Reports 12（ScienceDaily紹介）",u:"https://www.sciencedaily.com/releases/2022/11/221109124303.htm"},
kfInaha:{t:"稲橋京史郎・糸井史朗・浅川修一ほか（2024）トラフグ属ふ化仔魚の表皮にTTXを持つ細胞．Marine Biotechnology（長崎大学ほか発表）",u:"https://www.nagasaki-u.ac.jp/ja/guidance/kouhou/press/pdf/634file1_20241021140830.pdf"},
kfAndo:{t:"安東宏徳 科研費17K19385 研究成果報告書（クサフグの半月周期産卵と月周時計）",u:"https://kaken.nii.ac.jp/file/KAKENHI-PROJECT-17K19385/17K19385seika.pdf"}
});
Object.assign(FIGS,{
"kf-body":()=>figKeysK("クサフグの体（見分けのポイント）",{kind:"fugu",label:"番号付きのクサフグの図",marks:[[1,150,78,160,46],[2,206,120,236,192],[3,284,96,300,46],[4,104,92,64,50],[5,80,140,60,190],[6,382,124,372,192]]},
["<b>白い点</b>：背中に白い小点が多い（厚労省）","<b>胸びれ後ろの黒い紋</b>：白い縁どりはない（厚労省）","<b>背びれの付け根の黒い紋</b>（Matsuura 2017）","<b>赤い目</b>：虹彩が赤い（Matsuura 2017）","<b>腹側の淡い黄色の帯</b>：あごから尾まで（Matsuura 2017）","<b>尾びれ</b>：後ろの縁がまっすぐ（ぼうずコンニャク）"],"模式図。体の色は個体で違う。"),
"kf-compare":()=>figPair("クサフグと似た小型のフグ",[["クサフグ","フグ科 トラフグ属",{kind:"fugu",label:"クサフグの模式図"},"白い小点。胸びれ後ろに黒紋。背と腹に小さなとげ"],["コモンフグ","フグ科 トラフグ属",{kind:"fugu",sp:"komon",label:"コモンフグの模式図"},"褐色に丸い小紋。背と腹に小さなとげ"],["ショウサイフグ","フグ科 トラフグ属",{kind:"fugu",sp:"shosai",label:"ショウサイフグの模式図"},"茶色に濃い模様。とげがない"]],"特徴は厚労省。形は模式図。"),
"kf-size":()=>figBarsH("大きさのくらべ（全長）",[["クサフグ（ふつう）",15,"var(--sea)"],["クサフグ（最大）",25,"var(--r2)"],["コモンフグ",25,"var(--ochre)"],["ショウサイフグ",35,"var(--r3)"]],"cm","クサフグ（ふつう）・コモンフグ・ショウサイフグは厚労省、最大はHonda。"),
"kf-season":()=>figGantt("クサフグの一年",[["産卵（渚）",[[5,7,"var(--r2)"]]],["旬",[[1,2,"var(--sea)"],[10,12,"var(--sea)"]]],["よく掛かる",[[5,10]]]],"産卵と旬はぼうずコンニャク。掛かる時期は経験則。"),
"kf-life":()=>figLifeG("クサフグの一生",[["産卵","渚の砂利","5〜7月","大潮のころ、満潮前に群れで産む"],["卵","砂利のすき間","要確認","ふ化までの日数は要確認"],["仔魚","沿岸","時期不明","ふ化した時から皮膚に毒の細胞"],["成魚","内湾・河口","15cm前後","砂に潜る。汽水にも入る"]])
});
FISH.push({
id:"kusafugu",name:"クサフグ",kana:"くさふぐ 草河豚 ジンブク スナフグ チイチイフグ クグ ハマフグ アカメフグ",
sci:"Takifugu alboplumbeus",author:"(Richardson, 1845)",
en:"Grass puffer",family:"フグ科 トラフグ属",
base:"本州中部の太平洋側の内湾・砂浜・河口（三浦半島・東京湾周辺など）",
hero:{kind:"fugu"},heroCap:"投げ釣りの外道の王様",
rating:[0,0,1,1,2,3,3,3,3,2,1,0],spawn:[5,6,7],
lead:"内湾や河口にすむ小型のフグ。投げ釣りで仕掛けをかじる外道の代表。初夏の大潮に、群れで波打ち際に押し寄せて産卵する。皮や内臓に強い毒がある。",
profileSrc:["kfMatsu","kfMhlw","kfBouz","kfHonda"],
profile:[
["和名","クサフグ（草河豚）[確]"],
["学名","<i>Takifugu alboplumbeus</i> (Richardson, 1845) [確]"],
["英名","Grass puffer [確]"],
["分類","フグ目 フグ科 トラフグ属 [確]"],
["大きさ","全長15cm前後。最大25cmほど [確]"],
["毒","肝臓・卵巣は猛毒。食用は筋肉のみ [確]"],
["産卵期","5〜7月 [確]"],
["主な釣り方","狙う人は少ない。投げ釣りの外道 [確]"]
],
sections:[
{h:"分類と名前",html:`
<p>フグ目フグ科トラフグ属 [確]。</p>
<p><b>学名が変わった。</b>以前は <i>T. niphobles</i>。2017年、古い名前 <i>alboplumbeus</i> が正しいとされた [確]。</p>
<p><b>名前の由来。</b>草色のフグの意味。三崎・江ノ島の呼び名 [確]。</p>
<p><b>地方名。</b>ジンブク・スナフグ・チイチイフグ・アカメなど [確]。</p>
<p class="note">徳島の「クグ」は、釣ると音を出すことから [確]。</p>`,src:["kfMatsu","kfBouz"]},
{h:"形態と見分け方",html:`
<figure class="fig" data-fig="kf-body"></figure>
<p><b>色。</b>背は深い緑、腹は白 [確]。</p>
<p><b>とげ。</b>背と腹に小さなとげ。胸びれの前はとげがない [確]。</p>
<p><b>他にない模様。</b>この色の組み合わせは他のトラフグ属にない [確]。</p>
<figure class="fig" data-fig="kf-compare"></figure>
<p><b>ショウサイフグ。</b>とげがなく、35cmになる [確]。</p>
<figure class="fig" data-fig="kf-size"></figure>
<p class="note">フグ類は見分けが難しい。素人の判断で食べるのは危険 [確]。</p>`,src:["kfMhlw","kfMatsu","kfBouz","kfHonda","kfMhlw2"]},
{h:"分布と生息環境",html:`
<p><b>国内。</b>北海道南西岸〜九州。太平洋側は青森県から [確]。</p>
<p><b>海外。</b>朝鮮半島・中国沿岸・台湾などでまれ [確]。</p>
<p><b>すみか。</b>水深50mより浅い内湾 [確]。</p>
<p><b>底。</b>磯の周り、砂礫底、藻場、汽水域 [確]。</p>
<p class="note">川の上流まで入るかは要確認。河口域までは確か [確]。</p>`,src:["kfBouz","kfHonda","kfMhlw"]},
{h:"生活史",html:`
<p><b>産卵期。</b>5〜7月 [確]。</p>
<p><b>場所。</b>淡水がしみ出す岸近くの砂利 [確]。</p>
<p><b>時刻。</b>満潮の2〜3時間前から満潮まで [確]。</p>
<p><b>月の満ち欠け。</b>新月と満月の大潮に合わせる [確]。</p>
<p><b>地域差。</b>瀬戸内海は大潮の1〜4日前。三浦半島は大潮の後の数日 [確]。</p>
<figure class="fig" data-fig="kf-life"></figure>
<p><b>赤ちゃんも毒。</b>ふ化仔魚の皮膚に毒を持つ細胞が散らばる [確]。</p>
<p class="note">寿命や成長の速さは知見乏しい（要確認）。</p>`,src:["kfBouz","kfChen","kfInaha"]},
{h:"食性と行動",html:`
<p><b>歯。</b>鋭い歯で仕掛けを噛み切る [確]。</p>
<p><b>砂に潜る。</b>砂に潜る習性がある [確]。</p>
<p><b>においに寄る。</b>無毒のフグ毒の仲間のにおいに集まる [確]。</p>
<p>毒を持つエサ探しや、産卵の誘いに役立つ可能性 [説]。</p>
<figure class="fig" data-fig="kf-season"></figure>
<p class="note">何を主に食べるかの定量調査は確認できず（要確認）。</p>`,src:["kfBouz","kfHonda","kfNoguchi"]}
],
calSrc:["kfBouz","kfHonda"],
calendar:{rows:[
["1","低水温","やや沖","小〜中","×","—"],
["2","低水温","やや沖","小〜中","×","—"],
["3","水温上昇","内湾","小〜中","△","投げ"],
["4","水温上昇","内湾","小〜中","△","投げ"],
["5","産卵期","砂浜・河口","中","○","投げ・ちょい投げ"],
["6","産卵期","砂浜・河口","中","◎","投げ・ちょい投げ"],
["7","産卵期","砂浜・河口","中","◎","投げ・堤防"],
["8","活発","砂浜・堤防","小〜中","◎","投げ・堤防"],
["9","活発","砂浜・堤防","小〜中","◎","投げ・堤防"],
["10","旬の始まり","内湾","小〜中","○","投げ"],
["11","旬","内湾","小〜中","△","投げ"],
["12","旬・低水温","やや沖","小〜中","×","—"]],
note:"産卵と旬はぼうずコンニャク [確]。ほぼ一年中釣れる（Honda）[確]。月ごとの評価は経験則 [経]。"},
tactics:[
["投げ釣り（キス狙いの外道）","5〜10月","砂浜・サーフ","朝夕","底","投げ竿＋天秤＋キス針","ジャリメ・イシゴカイ","エサがすぐ消えたらフグを疑う [経]"],
["ちょい投げ","5〜10月","港内・河口","日中","底","短い竿＋小型天秤","イシゴカイ","群れなら場所を移る [経]"],
["堤防のサビキ・ウキ","6〜9月","堤防","日中","中層〜底","サビキ・ウキ仕掛け","アミエビ","ハリスを噛まれたら交換 [経]"],
["穴釣り","通年","テトラ","日中","底","ブラクリ","オキアミ","根魚の外道 [経]"]],
tacticsNote:"狙う人はほぼいない（Honda）[確]。歯で糸を切られる [確]。トゲと歯に注意し、素手で触らない [経]。持ち帰りは避ける [経]。",
logic:[
{q:"「クサフグは満月と新月に産卵する」",v:"裏付けあり",c:"k",a:"大潮に合わせて群れで渚に来る。半月周期の産卵。",src:["kfChen","kfBouz"]},
{q:"「フグは全部食べられない」",v:"一部あり",c:"s",a:"国は筋肉だけを食用と認める。ただし素人の調理は禁止。",src:["kfMhlw","kfMhlw2"]},
{q:"「フグがいるとエサが持たない」",v:"一部あり",c:"s",a:"鋭い歯で仕掛けを噛む代表的な外道。数の調査はない。",src:["kfBouz","kfHonda"]},
{q:"「フグは砂に潜っている」",v:"裏付けあり",c:"k",a:"砂に潜る習性がある。",src:["kfHonda"]},
{q:"「フグが釣れる日は他が釣れない」",v:"経験則のみ",c:"e",a:"釣り人の言い伝え。裏付けは確認できず。",src:["kfHonda"]}],
fishery:`
<p><b>獲り方。</b>主に定置網 [確]。</p>
<p><b>市場。</b>入荷は確認されていない [確]。</p>
<p><b>消費。</b>瀬戸内海などで細々と食べる [確]。</p>
<p class="note">漁獲統計や資源評価は確認できず（要確認）。</p>`,
fisherySrc:["kfBouz"],
food:`
<p><b>食用部位。</b>国が認めるのは筋肉だけ [確]。</p>
<p><b>毒の強さ。</b>肝臓・卵巣は猛毒。皮・腸は強毒。精巣は弱毒 [確]。</p>
<p><b>素人は禁止。</b>有毒部位の除去は認められた人と施設だけ [確]。</p>
<p><b>中毒。</b>国内で年10件ほど。死者が出ることもある [確]。</p>
<p><b>味。</b>旬は秋〜冬。身は白くしまる [確]。</p>
<p class="note">釣ったクサフグは自分で捌かない。逃がすか処分する [経]。</p>`,
foodSrc:["kfMhlw","kfMhlw2","kfBouz","kfHonda"],
stories:[
{h:"渚の一斉産卵",b:"初夏の大潮、何千匹もが波打ち際に集まり、身をくねらせて産卵する。",f:"打ち上がりそうな浅さで産む珍しい魚。",src:["kfChen","kfBouz"],c:"確"},
{h:"合図はフェロモン",b:"産卵中の魚が出すPGE2が、群れの産卵をそろえる。",f:"2022年、名古屋大学などが発表。",src:["kfChen"],c:"確"},
{h:"無毒のにおいに寄る",b:"鼻は猛毒のTTXでなく、無毒の仲間TDTに反応した。",f:"水槽でTDTの側に集まった。",src:["kfNoguchi"],c:"確"},
{h:"生まれた時から毒",b:"ふ化したばかりの仔魚の皮膚に、毒を持つ細胞が散らばる。",f:"これまで知られていない細胞の可能性。",src:["kfInaha"],c:"確"},
{h:"脳の中の月の暦",b:"脳の約7,000の遺伝子が、新月と満月の夜に強まったり弱まったりした。",f:"月に合わせる仕組みの研究が進む。",src:["kfAndo"],c:"確"},
{h:"172年前の名前に戻った",b:"1845年の名前と1901年の名前が同じ種だった。",f:"先に付いた名前が優先される。",src:["kfMatsu"],c:"確"}],
mysteries:[
"卵がふ化するまでの日数は要確認",
"寿命と成長の速さは知見乏しい",
"何を主に食べているかの定量調査は未確認",
"月の周期を感じる仕組みは研究途中 [確]",
"漁獲量や資源の状態は要確認"],
mysterySrc:["kfAndo","kfBouz"],
allSrc:["kfMatsu","kfMhlw","kfMhlw2","kfBouz","kfHonda","kfChen","kfNoguchi","kfInaha","kfAndo"]
});
