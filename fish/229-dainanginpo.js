GROUPS.find(g=>g.id==="iso").f.push("タウエガジ科");
DRAW.dainan=o=>{const id="gdn"+(++gid),v=o.v,c=v==="beni"?["#7a3b2c","#b0634a","#e6c3a6","#9a5240"]:v==="ginpo"?["#6a5a2c","#a8924e","#ece2bc","#8a7840"]:["#4e3424","#85593a","#d9bb94","#6b4630"];
const hw=x=>x<56?21*Math.sqrt(Math.max(0,(x-10)/46)):x<420?21:21-(x-420)/170*15,top=x=>115-hw(x),bot=x=>115+hw(x)*.95,xs=[];for(let x=10;x<=586;x+=6)xs.push(x);xs.push(588);
const body="M"+xs.map(x=>x+","+top(x).toFixed(1)).join(" L")+" L592,115 L"+xs.slice().reverse().map(x=>x+","+bot(x).toFixed(1)).join(" L")+" Z",F=`fill="${c[3]}" stroke="var(--fish-line)" stroke-width="1" stroke-linejoin="round"`;
const dx=xs.filter(x=>x>=62),ax=xs.filter(x=>x>=300);
let s=`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset=".5" stop-color="${c[1]}"/><stop offset=".7" stop-color="${c[2]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient><clipPath id="${id}c"><path d="${body}"/></clipPath></defs>`;
s+=`<path ${F} d="M${dx.map(x=>x+","+(top(x)-9).toFixed(1)).join(" L")} L598,115 L${dx.slice().reverse().map(x=>x+","+top(x).toFixed(1)).join(" L")} Z"/>`;
s+=`<path ${F} d="M${ax.map(x=>x+","+(bot(x)+8).toFixed(1)).join(" L")} L598,115 L${ax.slice().reverse().map(x=>x+","+bot(x).toFixed(1)).join(" L")} Z"/>`;
for(let x=66;x<560;x+=9)s+=`<line x1="${x}" y1="${top(x).toFixed(1)}" x2="${x+3}" y2="${(top(x)-9).toFixed(1)}" stroke="var(--fish-line)" stroke-width=".7" opacity=".55"/>`;
s+=`<ellipse cx="596" cy="115" rx="9" ry="6" ${F}/><path d="${body}" fill="url(#${id})" stroke="var(--fish-line)" stroke-width="1.3"/><g clip-path="url(#${id}c)">`;
for(let i=0;i<34;i++){const x=60+((i*83)%520),y=100+((i*23)%22);s+=`<ellipse cx="${x}" cy="${y}" rx="${7+(i%3)*3}" ry="${4+(i%2)*2}" fill="${v==="beni"?"#f2d2c0":"#f3e6cc"}" opacity="${v==="ginpo"?.25:.4}"/>`;}
s+=`</g>`;if(v==="beni")s+=`<ellipse cx="150" cy="134" rx="6" ry="3" ${F}/>`;
s+=`<ellipse cx="74" cy="123" rx="11" ry="6" transform="rotate(15 74 123)" ${F}/><path d="M58,104 C55,114 55,124 58,132" fill="none" stroke="var(--fish-line)" stroke-width="1.2"/><path d="M8,117 C14,121 24,122 34,120" fill="none" stroke="var(--fish-line)" stroke-width="1.4"/><circle cx="28" cy="106" r="5" fill="var(--eye)" stroke="var(--fish-line)"/><circle cx="27.5" cy="106" r="2.4" fill="#13212b"/>`;
(o.marks||[]).forEach(m=>{s+=mark(m);});
return `<svg viewBox="${o.vbK||"0 70 604 92"}" role="img" aria-label="${o.label||"ダイナンギンポのイラスト"}">${s}</svg>`;};
Object.assign(SRC,{
dnkBouz:{t:"市場魚貝類図鑑（ぼうずコンニャク）「ダイナンギンポ」",u:"https://www.zukan-bouz.com/syu/%E3%83%80%E3%82%A4%E3%83%8A%E3%83%B3%E3%82%AE%E3%83%B3%E3%83%9D"},
dnkHack:{t:"TSURI HACK「“ギンポ”の釣り方講座！天ぷらが絶品の高級魚を自作の釣り竿でお手軽穴釣り」",u:"https://tsurihack.com/1082"},
dnkTok:{t:"徳屋邦彦・尼岡邦夫（1980）北海道南部沿岸域に出現するギンポ亜目の稚仔魚の分類学的研究．北大水産彙報 31(1):16-49",u:"https://eprints.lib.hokudai.ac.jp/repo/huscap/all/23704/31(1)_P16-49.pdf"},
dnkHwang:{t:"Hwang IJ, Kim SY, Kim HB, Baek HJ（2012）Changes in plasma sex steroid and cortisol levels during annual reproductive cycle of ribbed gunnel, Dictyosoma burgeri. Development & Reproduction 16(4):279-287",u:"https://pmc.ncbi.nlm.nih.gov/articles/PMC4282250/"},
dnkFB:{t:"FishBase「Dictyosoma burgeri」",u:"https://fishbase.se/summary/Dictyosoma-burgeri.html"},
dnkJi:{t:"Ji HS, Kim JK（2012）A new species of prickleback, Dictyosoma tongyeongensis from the South Sea of Korea. Zootaxa 3569:55-66",u:"https://zenodo.org/records/209703"},
dnkShio:{t:"塩垣優（1987）ムシャギンポの生活史．青森県水産増殖センター研究報告 5",u:"https://www.aomori-itc.or.jp/_files/00201469/5_9-20.pdf"},
dnkShio2:{t:"青森県水産増殖センター研究報告「ムツムシャギンポの生活史」（塩垣・道津1972を引用）",u:"https://www.aomori-itc.or.jp/_files/00200998/4_11-20.pdf"}
});
Object.assign(FIGS,{
"dnk-body":()=>figKeysK("ダイナンギンポの体（見分けのポイント）",{kind:"dainan",vbK:"0 40 604 150",label:"番号付きのダイナンギンポの図",marks:[[1,250,87,250,56],[2,150,136,150,172],[3,592,115,560,172],[4,420,141,420,172],[5,28,106,60,56]]},
["<b>背びれは長く、ほぼ全部がとげ</b>。57棘＋11軟条ほど（徳屋・尼岡）","<b>腹びれがない</b>（徳屋・尼岡）","<b>尾びれは小さく</b>、背・尻びれと膜でつながる（徳屋・尼岡）","尻びれは2棘＋43軟条ほど（徳屋・尼岡）","頭は小さく、体はウナギのように細長い"],"模式図。体色は茶褐色に淡いまだら。個体差が大きい。"),
"dnk-compare":()=>figPair("ダイナンギンポと似た魚",[["ダイナンギンポ","タウエガジ科 ダイナンギンポ属",{kind:"dainan",label:"ダイナンギンポの模式図"},"腹びれなし。背びれの条が多い"],["ベニツケギンポ","タウエガジ科 ダイナンギンポ属",{kind:"dainan",v:"beni",label:"ベニツケギンポの模式図"},"小さな腹びれがある"],["ギンポ","ニシキギンポ科 ニシキギンポ属",{kind:"dainan",v:"ginpo",label:"ギンポの模式図"},"江戸前天ぷらの魚。科が違う"]],"違いは徳屋・尼岡（1980）とTSURI HACKによる。ギンポは本図鑑未収録。"),
"dnk-count":()=>figBarsH("ひれと背骨の数（多い側の値）",[["ダイナンギンポ 背びれ",69,"var(--r3)"],["ベニツケギンポ 背びれ",62,"var(--sea)"],["ダイナンギンポ 背骨",72,"var(--r3)"],["ベニツケギンポ 背骨",66,"var(--sea)"]],"","範囲は背びれ62〜69と57〜62、背骨66〜72と61〜66（Yatsu et al. 1978、徳屋・尼岡が引用）。"),
"dnk-gsi":()=>figBarsH("生殖腺指数の山と谷（韓国・釜山）",[["雌 2月（最大）",11.1,"var(--r3)"],["雌 3月",1.05,"var(--r3)"],["雄 1月（最大）",0.46,"var(--sea)"],["雄 4月",0.15,"var(--sea)"]],"","雌は2月から3月に急落。産卵は1〜2月とされた（Hwang ほか 2012）。"),
"dnk-season":()=>figGantt("ダイナンギンポの一年",[["雌の卵巣が育つ",[[11,12],[1,2]]],["産卵期（釜山）",[[1,2,"var(--r3)"]]],["仔魚の採集",[[6,6,"var(--r3)"]]],["よく食う時期",[[4,10,"var(--sea)"]]]],"産卵はHwangほか、仔魚は徳屋・尼岡（北海道七重浜）、釣期はTSURI HACK。")
});
FISH.push({
id:"dainanginpo",name:"ダイナンギンポ",kana:"だいなんぎんぽ 大難銀宝 ナッキー カタナギリ ダイナギ ナガ ギンポ Ribbed gunnel",
sci:"Dictyosoma burgeri",author:"van der Hoeven, 1855",
en:"Ribbed gunnel",family:"タウエガジ科 ダイナンギンポ属",
base:"本州中部太平洋側（相模湾〜伊勢湾）の潮間帯〜浅い岩礁・ゴロタ",
hero:{kind:"dainan"},heroCap:"ウナギのように細長い。腹びれがなく、背びれはとげだらけ",
rating:[1,1,1,2,3,3,3,3,3,3,2,1],spawn:[1,2],
lead:"磯の石の下にひそむ細長い魚。冬に産み、父親が卵を守る。穴釣りの身近な相手。",
profileSrc:["dnkBouz","dnkFB","dnkTok","dnkHwang"],
profile:[
["和名","ダイナンギンポ（大難銀宝）[確]"],
["学名","<i>Dictyosoma burgeri</i> [確]"],
["英名","Ribbed gunnel [確]"],
["分類","タウエガジ科 ダイナンギンポ属 [確]"],
["大きさ","体長30cm前後。最大で標準体長25cmの記録 [確]"],
["寿命","知見乏しい（要確認）"],
["産卵期","1〜2月（韓国・釜山）[確]"],
["主な釣り方","磯・テトラの穴釣り [確]"]
],
sections:[
{h:"分類と名前",html:`
<p>タウエガジ科ダイナンギンポ属。英名はRibbed gunnel [確]。</p>
<p><b>別の扱い。</b>ダイナンギンポ科とする図鑑もある [確]。</p>
<p><b>記載。</b>1855年、ファン・デル・ホーフェンによる [確]。</p>
<p><b>漢字。</b>大難銀宝。由来は不明 [確]。</p>
<p><b>地方名。</b>島根東部でナッキー・カタナギリ・ダイナギ [確]。</p>
<p><b>島根西部。</b>ナガと呼ぶ [確]。</p>
<p><b>同属。</b>ベニツケギンポ。2012年に韓国で新種も記載 [確]。</p>
<p class="note">「ギンポ」と呼ばれるが、ギンポとは科が違う [確]。</p>`,src:["dnkBouz","dnkFB","dnkJi"]},
{h:"形態と見分け方",html:`
<figure class="fig" data-fig="dnk-body"></figure>
<p><b>体形。</b>ウナギのように細長い [確]。</p>
<p><b>背びれ。</b>頭の後ろから尾まで続く。とげが57本前後 [確]。</p>
<p><b>腹びれ。</b>ない [確]。</p>
<p><b>尾。</b>小さく、背・尻びれと膜でつながる [確]。</p>
<p><b>背骨。</b>66〜72個。仔魚でも数えられる [確]。</p>
<figure class="fig" data-fig="dnk-compare"></figure>
<p><b>ベニツケギンポ。</b>腹びれがあり、背骨が少ない [確]。</p>
<figure class="fig" data-fig="dnk-count"></figure>
<p><b>ギンポ。</b>ニシキギンポ科。尾びれの形で見分ける [経]。</p>
<p class="note">体色は茶褐色が多いが、個体差が大きい [経]。</p>`,src:["dnkTok","dnkHack"]},
{h:"分布と生息環境",html:`
<p><b>太平洋側。</b>北海道〜伊勢湾 [確]。</p>
<p><b>日本海側。</b>北海道〜長崎。大阪湾・瀬戸内海にも [確]。</p>
<p><b>国外。</b>朝鮮半島全沿岸・済州島・渤海・山東 [確]。</p>
<p><b>場所。</b>潮間帯〜潮下帯の岩礁にすむ [確]。</p>
<p><b>隠れ家。</b>海藻や石の間から頭だけ出す [確]。</p>
<p><b>若魚。</b>潮間帯まで入ってくる [確]。</p>
<p class="note">好む水温や水深の範囲は知見乏しい（要確認）。</p>`,src:["dnkBouz","dnkFB","dnkShio"]},
{h:"生活史",html:`
<figure class="fig" data-fig="dnk-season"></figure>
<p><b>産卵期。</b>韓国・釜山で1〜2月とされた [確]。</p>
<p><b>卵巣。</b>11月から育ち、2月が最大 [確]。</p>
<figure class="fig" data-fig="dnk-gsi"></figure>
<p><b>産み方。</b>巣をつくる魚。卵は岩に付く [確]。</p>
<p><b>卵。</b>付着突起があり、表面はなめらか [確]。</p>
<p><b>卵の番。</b>産卵後は雄が卵を守る [確]。</p>
<p><b>仔魚。</b>6月、北海道七重浜の集魚灯で体長9.4mm [確]。</p>
<p><b>稚魚。</b>体長18.7mm。ひれの数は仔魚と同じ [確]。</p>
<p><b>成長。</b>年齢と体長の関係は知見乏しい（要確認）。</p>
<p class="note">増える力は低いと推定（倍増に4.5〜14年）[説]。</p>`,src:["dnkHwang","dnkShio2","dnkTok","dnkFB"]},
{h:"食性と行動",html:`
<p><b>栄養段階。</b>2.5と推定。小動物や海藻を食べる位置 [説]。</p>
<p><b>詳しい食性。</b>胃の中身の調査は知見乏しい（要確認）。</p>
<p><b>釣りエサ。</b>魚の切り身によく食いつく [経]。</p>
<p><b>暮らし。</b>回遊せず、同じ磯にとどまる [経]。</p>
<p><b>逃げ足。</b>石の隙間へ素早く逃げ込む [確]。</p>
<p class="note">春〜秋によくエサを食べる [経]。</p>`,src:["dnkFB","dnkHack","dnkBouz"]}
],
calSrc:["dnkHwang","dnkHack"],
calendar:{rows:[
["1","産卵期","磯の石の下","中","△","穴釣り"],
["2","産卵期","磯の石の下","中","△","穴釣り"],
["3","回復","磯・テトラ","中","△","穴釣り"],
["4","摂餌","磯・テトラ","中","○","穴釣り・割り箸の置き竿"],
["5","摂餌","磯・テトラ","中","◎","穴釣り・割り箸の置き竿"],
["6","摂餌","磯・テトラ","中","◎","穴釣り・割り箸の置き竿"],
["7","摂餌","磯・テトラ","中","◎","穴釣り・割り箸の置き竿"],
["8","摂餌","磯・テトラ","中","◎","穴釣り・割り箸の置き竿"],
["9","摂餌","磯・テトラ","中","◎","穴釣り・割り箸の置き竿"],
["10","摂餌","磯・テトラ","中","◎","穴釣り・割り箸の置き竿"],
["11","卵巣が育つ","磯の石の下","中","○","穴釣り"],
["12","卵巣が育つ","磯の石の下","中","△","穴釣り"]],
note:"回遊せず年中いる [経]。春〜秋がよく食う [経]。産卵期は釜山の値 [確]。日本の産卵期は要確認。"},
tactics:[
["穴釣り（ブラクリ）","春〜秋","堤防のテトラ・ゴロタ浜","干潮前後の日中","岩の隙間の底","短い穴釣り竿・ナイロン2〜4号・ブラクリ（要確認）","サバ・イカの切り身","根元の暗い穴を探る [経]"],
["割り箸の置き竿","春〜秋","磯の浮き石の下","干潮前後","石の下の空洞","ナイロン2〜4号を10m・針1.5cm前後・ガン玉3B","生魚の切り身3cm","10本差して10分待つ [経]"],
["タイドプールの観察","春〜秋","潮だまり","大潮の干潮","海藻と石の陰","手網・マリングローブ・磯靴","—","石は必ず元に戻す [経]"],
["チョイ投げ","—","岩礁帯の際","—","—","—","—","実績は知見乏しい。要確認 [経]"],
["投げ釣り","—","本州中部の砂浜","—","—","—","—","砂浜にはおらず対象外 [経]"]],
tacticsNote:"干潮を過ぎたら早めに戻る [経]。濡れた石とテトラは滑る。専用の靴を履く [経]。毒のあるハオコゼが混じるので素手で触らない [経]。磯の貝・ウニ・海藻は漁業権の対象。採ると違反になる（地域ごとに要確認）。",
logic:[
{q:"「ダイナンギンポは食べない魚」",v:"一部否定",c:"s",a:"図鑑は食用としない模様とする。釣り人は天ぷらで美味とする。",src:["dnkBouz","dnkHack"]},
{q:"「ギンポとダイナンギンポは同じ」",v:"否定的",c:"s",a:"ギンポはニシキギンポ科。科から違う別の魚。",src:["dnkHack","dnkFB"]},
{q:"「冬に産み、親が卵を守る」",v:"支持",c:"s",a:"釜山では1〜2月に産卵。産卵後は雄が卵を守る。",src:["dnkHwang"]},
{q:"「干潮前後が釣りやすい」",v:"経験則として支持",c:"k",a:"浮き石の下を狙いやすくなる。理由の研究は知見乏しい。",src:["dnkHack"]}],
fishery:`
<p><b>漁業。</b>主な漁業の対象ではない [説]。</p>
<p><b>統計。</b>漁獲量の統計は見当たらない（知見乏しい）。</p>
<p><b>研究用。</b>釜山ではかご網で採集された [確]。</p>
<p><b>資源評価。</b>国・県の評価対象ではない [説]。</p>
<p><b>保全。</b>IUCNのレッドリストは未評価 [確]。</p>
<p class="note">磯の採捕のルールは都府県・漁協に要確認。</p>`,
fisherySrc:["dnkFB","dnkHwang"],
food:`
<p><b>市場。</b>ほぼ流通しない [説]。</p>
<p><b>図鑑の評価。</b>食用としない模様、とされる [確]。</p>
<p><b>釣り人の評価。</b>天ぷらや刺身で美味とされる [経]。</p>
<p><b>下ごしらえ。</b>ぬめりを洗い、水気をふいてさばく [経]。</p>
<p><b>骨。</b>小骨は少ない。中骨は素揚げにできる [経]。</p>
<p class="note">背びれのとげが手に刺さらないよう注意 [経]。</p>`,
foodSrc:["dnkBouz","dnkHack"],
stories:[
{h:"卵を守るのは父親",b:"ダイナンギンポは巣をつくる魚。",f:"産卵後、雄が岩に付いた卵を守る。",src:["dnkHwang"],c:"確"},
{h:"腹びれがない",b:"同属のベニツケギンポにはある。",f:"稚魚でも見分けの決め手になる。",src:["dnkTok"],c:"確"},
{h:"夏の灯りに仔魚",b:"6月、函館近くの集魚灯で仔魚が採れた。",f:"体長は1cmに満たなかった。",src:["dnkTok"],c:"確"},
{h:"2012年の新種",b:"韓国の南岸で同属の新種が記載された。",f:"身近な磯の魚にも、まだ分類の謎がある。",src:["dnkJi"],c:"確"},
{h:"名前は大難",b:"漢字は大難銀宝。",f:"なぜこう呼ぶのかは分かっていない。",src:["dnkBouz"],c:"確"},
{h:"知っていたら学者級",b:"磯にいくらでもいる魚。",f:"なのに図鑑の知名度は最低ランク。",src:["dnkBouz"],c:"確"}],
mysteries:[
"日本の各地での産卵期は要確認",
"雄が卵を守る日数とふ化までの日数は要確認",
"年齢・成長・寿命は知見乏しい",
"詳しい食性は知見乏しい",
"韓国の新種との分布の重なりは不明"],
mysterySrc:["dnkHwang","dnkJi"],
allSrc:["dnkBouz","dnkHack","dnkTok","dnkHwang","dnkFB","dnkJi","dnkShio","dnkShio2"]
});
