GROUPS.find(g=>g.id==="other").f.push("ゴンズイ科");
DRAW.gonzui=o=>{const id="ggz"+(++gid),F=`fill="#6b5640" stroke="var(--fish-line)" stroke-width="1" stroke-linejoin="round"`,body="M20,118 C22,96 60,84 120,84 C200,84 280,96 400,108 C480,114 540,118 590,120 C540,122 480,128 400,134 C280,146 200,156 120,156 C60,156 22,142 20,118 Z",B=`fill="none" stroke="var(--fish-line)" stroke-width="2" stroke-linecap="round"`;let s=`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#33281e"/><stop offset=".55" stop-color="#5a4632"/><stop offset="1" stop-color="#d4c6ae"/></linearGradient><clipPath id="${id}c"><path d="${body}"/></clipPath></defs><path ${F} d="M250,96 C340,76 470,92 598,120 L590,120 C480,112 380,104 250,100 Z"/><path ${F} d="M230,150 C330,170 470,148 598,120 L590,120 C480,128 360,140 230,146 Z"/><path ${F} d="M140,86 L148,52 L166,58 L178,87 Z"/><path d="M142,86 L148,50" stroke="#2a211a" stroke-width="2.4"/><path ${F} d="M98,146 L136,178 L124,148 Z"/><path d="M100,146 L136,180" stroke="#2a211a" stroke-width="2.4"/><path ${F} d="M210,154 L222,172 L236,153 Z"/><path d="${body}" fill="url(#${id})" stroke="var(--fish-line)" stroke-width="1.3"/><g clip-path="url(#${id}c)" fill="none" stroke="#f0d35a" stroke-linecap="round"><path d="M36,106 C120,96 300,104 560,118" stroke-width="5"/><path d="M40,128 C140,132 300,128 540,122" stroke-width="4.5"/></g><path d="M22,124 C34,130 46,130 56,126" fill="none" stroke="var(--fish-line)" stroke-width="1.5"/><path ${B} d="M30,106 C20,92 24,80 38,72"/><path ${B} d="M22,118 C12,120 6,132 10,148"/><path ${B} d="M30,130 C30,146 38,158 50,168"/><path ${B} d="M42,132 C48,150 60,160 76,168"/><circle cx="62" cy="104" r="5" fill="var(--eye)" stroke="var(--fish-line)" stroke-width="1"/><circle cx="61" cy="104" r="2.4" fill="#13212b"/>`;(o.marks||[]).forEach(m=>{s+=mark(m);});return `<svg viewBox="${o.vbK||"0 30 600 170"}" role="img" aria-label="${o.label||"ゴンズイのイラスト"}">${s}</svg>`;};
Object.assign(SRC,{
gnzYK:{t:"Yoshino, T. & Kishimoto, H.（2008）Plotosus japonicus, a new eeltail catfish (Siluriformes: Plotosidae) from Japan. Bull. Natl. Mus. Nat. Sci., Ser. A, Suppl. 2:1-11",u:"https://web.kahaku.go.jp/research/publication/zoology_s/download/s02/2-01.pdf"},
gnzCap:{t:"Caprio, J. et al.（2014）Marine teleost locates live prey through pH sensing. Science 344(6188):1154-1156",u:"https://pubmed.ncbi.nlm.nih.gov/24904164/"},
gnzSd:{t:"ScienceDaily「Biologists discover unique way catfish locate prey」（2014年6月、ルイジアナ州立大学の発表）",u:"https://www.sciencedaily.com/releases/2014/06/140605183613.htm"},
gnzMats:{t:"Matsumura, K., Matsunaga, S. & Fusetani, N.（2007）Phosphatidylcholine profile-mediated group recognition in catfish. J. Exp. Biol. 210:1992-1999",u:"https://doi.org/10.1242/jeb.02777"},
gnzHeo:{t:"Heo, S.-I. et al.（2007）Reproductive cycle of the striped eel catfish Plotosus lineatus. Korean J. Fish. Aquat. Sci. 40(3):141-146",u:"https://koreascience.kr/article/JAKO200734514827772.page"},
gnzBouz:{t:"市場魚貝類図鑑（ぼうずコンニャク）「ゴンズイ」",u:"https://www.zukan-bouz.com/syu/%E3%82%B4%E3%83%B3%E3%82%BA%E3%82%A4"},
gnzHonda:{t:"Honda釣り倶楽部 釣魚図鑑「ゴンズイ」",u:"https://www.honda.co.jp/fishing/picture-book/gonzui/"},
gnzEnv:{t:"環境省 せとうちネット「危険な生き物：ゴンズイ」",u:"https://www.env.go.jp/water/heisa/heisa_net/setouchiNet/seto/g1/g1chapter1/kikennaikimono/gonzui.html"},
gnzHack:{t:"TSURI HACK「毒針に要注意！海に生息するナマズ“ゴンズイ”の魅力に迫る！」",u:"https://tsurihack.com/726"},
gnzFb:{t:"FishBase「Plotosus japonicus」",u:"https://www.fishbase.se/summary/63757"},
gnzWikiJa:{t:"Wikipedia（日本語）「ゴンズイ」",u:"https://ja.wikipedia.org/wiki/%E3%82%B4%E3%83%B3%E3%82%BA%E3%82%A4"}
});
Object.assign(FIGS,{
"gnz-body":()=>figKeysK("ゴンズイの体（見分けのポイント）",{kind:"gonzui",vbK:"0 26 600 186",label:"番号付きのゴンズイの図",marks:[[1,30,140,40,196],[2,220,104,240,42],[3,148,54,110,42],[4,118,166,160,196],[5,520,104,550,42]]},
["<b>口の周りにひげが4対</b>（市場魚貝類図鑑）","<b>黄色い縦じまが2〜3本</b>。2本は頭まで届く（吉野・岸本2008）","<b>第1背びれの棘に毒</b>（環境省）","<b>胸びれの棘にも毒</b>。うろこはなく、体はぬめる（市場魚貝類図鑑）","<b>第2背びれ・尾びれ・しりびれが1つにつながる</b>（吉野・岸本2008）"],"模式図。しまは若い魚ほど鮮やか（Wikipedia）。"),
"gnz-compare":()=>figPair("ゴンズイとミナミゴンズイ",[["ゴンズイ","ゴンズイ科 ゴンズイ属",{kind:"gonzui",label:"ゴンズイの模式図"},"本州〜西表島。本州で普通。鰓耙21〜26本"],["ミナミゴンズイ","ゴンズイ科 ゴンズイ属",{kind:"gonzui",label:"ミナミゴンズイの模式図"},"琉球列島〜インド洋。九州ではとてもまれ。鰓耙27〜31本"]],"色や形では区別できない。数で見分ける（吉野・岸本2008）。"),
"gnz-count":()=>figBarsH("ひれの条数の平均（2種の違い）",[["ゴンズイ：しりびれ",65.5,"var(--sea)"],["ミナミゴンズイ：しりびれ",73.4,"var(--ochre)"],["ゴンズイ：尾の上側の前縁",80.5,"var(--sea)"],["ミナミゴンズイ：尾の上側の前縁",98.5,"var(--ochre)"]],"本","吉野・岸本（2008）。範囲は重なるので、1尾では決めきれないこともある。"),
"gnz-size":()=>figBarsH("ゴンズイの大きさ",[["ミナミゴンズイ標本の最大（体長）",30.2,"var(--r1)"],["釣りでの最大（全長・目安）",25,"var(--ochre)"],["調べた標本の最大（体長）",21.8,"var(--sea)"],["模式標本（体長・下田）",18.3,"var(--sea)"],["全部が成熟（全長・済州島）",15,"var(--r2)"]],"cm","標本は吉野・岸本（2008）、最大はTSURI HACK、成熟はHeoほか（2007）。済州島の魚がどちらの種かは要確認。"),
"gnz-season":()=>figGantt("ゴンズイの一年（本州中部）",[["産卵",[[5,7,"var(--r2)"]]],["産卵の山（済州島）",[[6,7,"var(--r3)"]]],["よく釣れる",[[6,10,"var(--sea)"]]],["旬",[[3,8]]]],"産卵と旬は市場魚貝類図鑑、釣期はHonda、済州島はHeoほか（2007）。"),
"gnz-life":()=>figLifeG("ゴンズイの一生",[["卵","浅い岩礁の産卵床","雌1尾で数百〜千粒あまり","円形の浅い産卵床（Honda）"],["稚魚","岩礁・藻場・港","しまが鮮やか","生まれてすぐ密な群れ（ゴンズイ玉）"],["若魚","港・岩礁の浅場","—","大きさのそろった群れで動く"],["成魚","沿岸の岩礁・砂泥底","体長18cm前後","夜に出て、ひげで餌を探す"]])
});
FISH.push({
id:"gonzui",name:"ゴンズイ",kana:"ごんずい 権瑞 ゴンズイ玉 ウルベ ゴンズリ カラコ ギンギョ グチノイオ Japanese eeltail catfish Barbel eel",
sci:"Plotosus japonicus",author:"Yoshino & Kishimoto, 2008",
en:"Japanese eeltail catfish",family:"ゴンズイ科 ゴンズイ属",
base:"本州中部の太平洋岸の港・岩礁（房総〜紀伊）。数字は学名の記載論文と海外の研究が中心",
hero:{kind:"gonzui"},heroCap:"4対のひげ、黄色い縦じま、毒のある背びれ・胸びれの棘",
rating:[0,0,0,1,2,3,3,3,3,2,1,0],spawn:[5,7],
lead:"海にすむナマズの仲間。夜の堤防でよく釣れるが、背びれと胸びれの棘に毒がある。ひげで海水のわずかな酸性を感じ、砂に隠れたゴカイを見つける。",
profileSrc:["gnzBouz","gnzYK","gnzFb","gnzHonda"],
profile:[
["和名","ゴンズイ [確]"],
["学名","<i>Plotosus japonicus</i> [確]"],
["英名","Japanese eeltail catfish、Barbel eel [確]"],
["分類","ナマズ目 ゴンズイ科 ゴンズイ属 [確]"],
["大きさ","体長18cm前後。最大25cmほど [確]"],
["寿命","知見乏しい"],
["産卵期","5〜7月 [確]"],
["主な釣り方","夜の胴付き・ちょい投げ（外道が多い）[確]"]
],
sections:[
{h:"分類と名前",html:`
<p>ナマズ目ゴンズイ科。海にすむナマズの仲間 [確]。</p>
<p><b>新種。</b>2008年、吉野・岸本が日本の魚を新種とした [確]。</p>
<p><b>それまで。</b>インド洋にも広くいる<i>P. lineatus</i>と同種とされた [確]。</p>
<p><b>模式標本。</b>伊豆・下田の体長18.3cmの魚 [確]。</p>
<p><b>名前。</b>三崎の呼び名。「牛頭魚」から転じたとの説 [説]。</p>
<p><b>鳴き声説。</b>釣ると出す音が名前の由来とする説もある [説]。</p>
<p><b>地方名。</b>伊豆でウルベ、伊豆大島でゴンズリ、敦賀でカラコ [確]。</p>
<p class="note">2008年より前の日本の文献の<i>P. lineatus</i>は、多くが本種 [説]。</p>`,src:["gnzYK","gnzBouz","gnzWikiJa"]},
{h:"形態と見分け方",html:`
<figure class="fig" data-fig="gnz-body"></figure>
<p><b>体。</b>細長く、後ろが平たい。尾はとがる [確]。</p>
<p><b>色。</b>こげ茶色に黄白色の縦じま [確]。</p>
<p><b>ひげ。</b>4対。鼻と上あごのひげは目より後ろに届く [確]。</p>
<p><b>うろこ。</b>なく、ぬめりで覆われる [確]。</p>
<p><b>棘。</b>第1背びれと胸びれに鋭い棘 [確]。</p>
<p><b>ひれ。</b>後ろのひれが1枚につながり、ウナギのよう [確]。</p>
<figure class="fig" data-fig="gnz-compare"></figure>
<figure class="fig" data-fig="gnz-count"></figure>
<p class="note">ミナミゴンズイとはしま模様も同じ。鰓耙の数で分ける [確]。</p>`,src:["gnzBouz","gnzYK","gnzFb","gnzWikiJa"]},
{h:"分布と生息環境",html:`
<p><b>範囲。</b>日本の固有種。本州〜西表島 [確]。</p>
<p><b>太平洋側。</b>房総半島〜九州南岸に多い [確]。</p>
<p><b>日本海側。</b>能登半島以南で少ない [確]。</p>
<p><b>北の記録。</b>新潟・山形でも周年見られるという [経]。</p>
<p><b>すみか。</b>浅い岩礁・港・砂泥底 [確]。</p>
<p><b>昼。</b>ゴロタ石や消波ブロックのすき間に隠れる [確]。</p>
<p class="note">琉球列島ではミナミゴンズイと一緒にすむ [確]。</p>`,src:["gnzYK","gnzBouz","gnzHonda","gnzHack","gnzFb"]},
{h:"生活史",html:`
<p><b>産卵期。</b>5〜7月 [確]。</p>
<p><b>産卵床。</b>円形の浅いくぼみを作る [確]。</p>
<p><b>済州島。</b>6〜7月に産卵。雌の生殖腺は6月が山 [確]。</p>
<p><b>卵の数。</b>済州島で1尾525〜1,176粒。少なめ [確]。</p>
<p><b>成熟。</b>済州島では全長15cmを超えるとすべて成熟 [確]。</p>
<figure class="fig" data-fig="gnz-size"></figure>
<p><b>群れ。</b>生まれてすぐ密な群れを作る [確]。</p>
<p><b>成長。</b>日本で年齢と成長を調べた資料は確認できず（要確認）。</p>
<figure class="fig" data-fig="gnz-life"></figure>
<p class="note">済州島の研究は<i>P. lineatus</i>の名。どちらの種かは要確認。</p>`,src:["gnzBouz","gnzHonda","gnzHeo","gnzMats"]},
{h:"食性と行動",html:`
<p><b>食べ物。</b>ゴカイ類などの底の小動物 [確]。</p>
<p><b>腐肉。</b>死んだ魚なども食べるとされる [経]。</p>
<p><b>センサー。</b>ひげで海水のpHの低下を感じる [確]。</p>
<p><b>感度。</b>ふつうの海水pH8.1〜8.2で最も敏感 [確]。</p>
<p><b>時間。</b>夜行性。夜に群れで動く [確]。</p>
<p><b>ゴンズイ玉。</b>大きさのそろった魚が球のように集まる [確]。</p>
<p><b>音。</b>棘の付け根をこすって「ググッ」と鳴く [確]。</p>
<figure class="fig" data-fig="gnz-season"></figure>
<p class="note">栄養段階は3.5と推定 [説]。</p>`,src:["gnzCap","gnzSd","gnzBouz","gnzHack","gnzFb"]}
],
calSrc:["gnzHonda","gnzBouz","gnzHack"],
calendar:{rows:[
["1","深みで越冬","沖の岩礁","中型","×","—"],
["2","深みで越冬","沖の岩礁","中型","×","—"],
["3","動き始め","港・岩礁","中型","×","—"],
["4","浅場へ","港・岩礁","中型","△","胴付き"],
["5","産卵の始まり","港・岩礁","中型","○","胴付き・ちょい投げ"],
["6","産卵","港・岩礁","中型","◎","胴付き・ちょい投げ"],
["7","産卵","港・岩礁","中型","◎","胴付き・ちょい投げ"],
["8","活発","港・砂地","小〜中型","◎","胴付き・ちょい投げ"],
["9","活発","港・砂地","小〜中型","◎","胴付き・ちょい投げ"],
["10","活発","港","中型","○","胴付き・ちょい投げ"],
["11","深みへ","港の奥","中型","△","胴付き"],
["12","深みへ","沖","中型","×","—"]],
note:"よく釣れるのは初夏〜秋（Honda）[確]。冬の居場所と○△は経験則 [経]。"},
tactics:[
["胴付き（岸壁際）","初夏〜秋","岸壁沿い・消波ブロックのすき間","夜","底","幹糸4号・ハリス3号・針5号","アオイソメ・オキアミ・サンマ切り身","岸壁沿いが一番釣れる [経]"],
["ちょい投げ","初夏〜秋","港の奥・川の流れ込み","夜","底","キス用の天秤仕掛け","アオイソメ・イカの短冊","潮通しの悪い内湾がよい [経]"],
["投げ釣り（砂浜）","初夏〜秋","砂浜・港の砂泥底","夜","底","投げ竿・天秤","アオイソメ","夜の投げ釣りでよく掛かる [確]"],
["外道として","初夏〜秋","堤防","夜","底","アナゴ・メバル等の仕掛け","—","夜の堤防の外道の常連 [確]"],
["ウキ釣り","—","—","—","—","—","—","底の魚なので向かない [経]"]],
tacticsNote:"釣ったら素手で触らない [確]。フィッシュグリップとペンチで外す。無理なら糸を切る [確]。持ち帰るならひれを根元から切る [経]。切った棘や死んだ魚を堤防に捨てない。死んでも毒は残る [確]。刺されたら棘を抜き、45〜50℃ほどのお湯で温める [経]。やけどに注意 [経]。痛みは15分〜1時間で山になる [経]。痛みが続けば病院へ。棘が残ることがある [確]。意識が乱れたらすぐ救急車 [経]。",
logic:[
{q:"「死んだゴンズイでも刺される」",v:"裏付けあり",c:"k",a:"死後もしばらく毒腺が生きている。",src:["gnzEnv","gnzHonda"]},
{q:"「刺されたらお湯で温める」",v:"一部あり",c:"s",a:"毒はタンパク質で熱に弱い。環境省も推奨。効果を比べた研究は未確認。",src:["gnzEnv","gnzWikiJa"]},
{q:"「夜の魚」",v:"裏付けあり",c:"k",a:"夜行性。昼は石のすき間に隠れる。",src:["gnzBouz","gnzHonda"]},
{q:"「ひげで餌を探す」",v:"裏付けあり",c:"k",a:"ひげがゴカイの呼吸によるpHの低下を感じる。",src:["gnzCap","gnzSd"]},
{q:"「ゴンズイ玉は誰とでも群れる」",v:"否定的",c:"s",a:"群れごとに違う体表のにおい成分で仲間を見分ける。",src:["gnzMats"]},
{q:"「撒き餌の後が狙い目」",v:"経験則のみ",c:"e",a:"釣り人の報告はある。研究は未確認。",src:["gnzHack"]}],
fishery:`
<p><b>漁。</b>カゴ漁・定置網 [確]。</p>
<p><b>産地。</b>神奈川・千葉 [確]。</p>
<p><b>流通。</b>入荷はまれ。食べ方が知られず安い [確]。</p>
<p><b>資源評価。</b>国の資源評価の対象とは確認できず（要確認）。</p>
<p><b>世界。</b>IUCNレッドリストは未評価 [確]。</p>
<p><b>強さ。</b>回復力は高い。15か月未満で倍になると推定 [説]。</p>
<p><b>弱さ。</b>漁獲への弱さは「低い」[説]。</p>
<p><b>遊漁の規制。</b>本種だけの尾数・体長制限は確認できず（要確認）。</p>
<p class="note">漁港内の釣りは立入禁止の場所がある。県の漁業調整規則と現地の掲示を確認（要確認）。</p>`,
fisherySrc:["gnzBouz","gnzFb"],
food:`
<p><b>身。</b>上品な白身。味は深い [確]。</p>
<p><b>旬。</b>春〜夏 [確]。</p>
<p><b>風味。</b>焼くと皮にウナギのような風味 [確]。</p>
<p><b>肝。</b>おいしいとされる [確]。</p>
<p><b>料理。</b>蒲焼き・唐揚げ・天ぷら・みそ汁・煮つけ [確]。</p>
<p><b>房総。</b>みそ汁の具にする [確]。</p>
<p><b>下処理。</b>さばく前に必ず棘を取る [確]。</p>
<p class="note">さばく時が一番危ない。夏は内臓が傷みやすく、よく冷やす [経]。</p>`,
foodSrc:["gnzBouz","gnzHonda","gnzHack"],
stories:[
{h:"ひげはpHメーター",b:"ゴカイは呼吸で周りの海水を少し酸性にする。",f:"ゴンズイはひげでそれを感じ、隠れた獲物を探す。",src:["gnzCap","gnzSd"],c:"確"},
{h:"30年がかりの発見",b:"米国の研究者が1984年にこの魚を調べ始めた。",f:"2005〜2013年に6回来日し、2014年にScienceで発表。",src:["gnzSd"],c:"確"},
{h:"群れの「におい名札」",b:"体表のリン脂質の組成が群れごとに違う。",f:"知らない群れのにおいには反応しなかった。",src:["gnzMats"],c:"確"},
{h:"2008年まで正体不明",b:"日本のゴンズイは南の種と同じとされていた。",f:"数を調べると別種で、日本固有の新種だった。",src:["gnzYK"],c:"確"},
{h:"死んでも刺す",b:"死んだ後もしばらく毒腺が生きている。",f:"堤防に捨てられた魚で刺される人もいる。",src:["gnzEnv","gnzHonda"],c:"確"},
{h:"焼くとウナギ",b:"ナマズの仲間だが海の魚。",f:"焼くと皮にウナギのような風味が出る。",src:["gnzBouz"],c:"確"}],
mysteries:[
"日本での年齢と成長は知見乏しい",
"産卵床での卵の守り方など繁殖の詳細は要確認",
"海外の研究がどちらの種を調べたのかは要確認",
"日本海側で北に広がっているかは要確認",
"毒の成分と効く仕組みは知見乏しい"],
mysterySrc:["gnzYK","gnzHeo","gnzHack"],
allSrc:["gnzYK","gnzCap","gnzSd","gnzMats","gnzHeo","gnzBouz","gnzHonda","gnzEnv","gnzHack","gnzFb","gnzWikiJa"]
});
