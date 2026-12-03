DRAW.kamatsuka=o=>{const id="kmt"+(++gid),sp=o.sp||"",F=`fill="#d8c8a4" fill-opacity=".85" stroke="var(--fish-line)" stroke-width="1" stroke-linejoin="round"`,B="M14,128 C30,112 70,98 140,92 C250,84 390,96 500,114 L500,134 C400,146 280,156 170,156 C100,156 50,148 20,136 C12,133 11,130 14,128 Z",bo=sp==="sunago"?.25:sp==="nagare"?.8:.55,dn=sp==="sunago"?60:sp==="nagare"?10:24;let s=`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7d6a4a"/><stop offset=".5" stop-color="#cdbf9e"/><stop offset=".75" stop-color="var(--belly)"/><stop offset="1" stop-color="var(--belly)"/></linearGradient><clipPath id="${id}c"><path d="${B}"/></clipPath></defs><path ${F} d="M196,90 L214,42 L232,38 L250,46 L272,88 Z"/><path ${F} d="M246,156 L262,180 L282,154 Z"/><path ${F} d="M372,150 L380,180 C390,178 402,176 414,178 L418,144 Z"/><path ${F} d="M496,114 C522,98 552,76 590,60 C580,92 570,110 564,124 C570,136 580,152 590,184 C552,168 522,148 496,134 Z"/><path d="${B}" fill="url(#${id})" stroke="var(--fish-line)" stroke-width="1.3"/><g clip-path="url(#${id}c)">`;[150,230,310,390,460].forEach(x=>{s+=`<ellipse cx="${x}" cy="92" rx="18" ry="12" fill="#3a2e20" opacity="${bo}"/>`;});for(let i=0;i<8;i++)s+=`<ellipse cx="${140+i*48}" cy="${121-i*.6}" rx="10" ry="6" fill="#3a2e20" opacity="${bo}"/>`;for(let i=0;i<dn;i++){const x=120+(i*53)%370,y=100+(i*17)%36;s+=`<circle cx="${x}" cy="${y}" r="1.8" fill="#2b2418" opacity=".7"/>`;}s+=`</g>`;[[220,58],[236,50],[244,66],[530,104],[548,92],[540,144],[560,156],[396,164]].forEach(p=>{s+=`<circle cx="${p[0]}" cy="${p[1]}" r="2" fill="#2b2418" opacity=".7"/>`;});s+=`<path ${F} d="M120,148 C150,152 180,160 204,172 C176,172 146,166 122,156 Z"/><path d="M118,96 C106,114 108,138 120,152" fill="none" stroke="var(--fish-line)" stroke-width="1.1" opacity=".7"/><path d="M124,112 C240,110 390,116 498,123" fill="none" stroke="var(--fish-line)" stroke-width=".8" opacity=".5"/><path d="M20,136 C28,142 38,144 46,142" fill="none" stroke="var(--fish-line)" stroke-width="1.5"/><path d="M44,143 Q48,154 58,158" fill="none" stroke="var(--fish-line)" stroke-width="1.5" stroke-linecap="round"/><ellipse cx="292" cy="154" rx="3" ry="2" fill="var(--fish-line)"/><circle cx="92" cy="104" r="8" fill="var(--eye)" stroke="var(--fish-line)" stroke-width="1.1"/><circle cx="91" cy="104" r="4" fill="#13212b"/><circle cx="89" cy="102" r="1.3" fill="#fff"/>`;(o.marks||[]).forEach(m=>{s+=mark(m);});return `<svg viewBox="${o.vbK||"6 30 592 160"}" role="img" aria-label="${o.label||"カマツカのイラスト"}">${s}</svg>`;};
Object.assign(SRC,{
kmtTomi:{t:"Tominaga, K. & Kawase, S.（2019）Two new species of Pseudogobio pike gudgeon from Japan, and redescription of P. esocinus. Ichthyological Research 66(4):488-508（日本語要旨）",u:"https://www.fish-isj.jp/publication/research_j/IR66-4.pdf"},
kmtKawa:{t:"川口晃志郞・藤井琉穂（2025）奈良県大和川水系から得られたナガレカマツカの標本に基づく記録．Ichthy, Natural History of Fishes of Japan 61:1-5",u:"https://www.museum.kagoshima-u.ac.jp/ichthy/INHFJ_2025_061_001.pdf"},
kmtMabu:{t:"馬渕浩司・西田一也（2023）琵琶湖・北湖の北岸の礫浜で検出されたカマツカの産着卵．魚類学雑誌70(2):199-204",u:"https://www.jstage.jst.go.jp/article/jji/advpub/0/advpub_23-001/_article/-char/ja"},
kmtTash:{t:"田代喬・勝野ちほ・辻本哲郎（2008）砂河川に生息する底生魚カマツカの河床環境劣化抑制機能の評価．河川技術論文集14:355-360",u:"https://www.jstage.jst.go.jp/article/river/14/0/14_355/_article/-char/ja"},
kmtHonda:{t:"Honda釣り倶楽部 釣魚図鑑「カマツカ」",u:"https://www.honda.co.jp/fishing/picture-book/kamatsuka/"},
kmtBouz:{t:"市場魚貝類図鑑（ぼうずコンニャク）「カマツカ」",u:"https://www.zukan-bouz.com/syu/%E3%82%AB%E3%83%9E%E3%83%84%E3%82%AB"},
kmtNagano:{t:"長野県水産試験場「信州の魚たち カマツカ」",u:"https://www.pref.nagano.lg.jp/suisan/joho/sakanatachi/kamatsuka.html"},
kmtIbk:{t:"茨城県水産試験場 内水面支場 資料「カマツカ」（029）",u:"https://www.pref.ibaraki.jp/nourinsuisan/naisuishi/gyogancho/documents/029_kamatsuka.pdf"},
kmtKana:{t:"神奈川県「淡水魚類図鑑 カマツカ」",u:"https://www.pref.kanagawa.jp/docs/a4y/images/kamatuka.html"},
kmtMie:{t:"三重県水産研究所「カマツカ」",u:"https://www.pref.mie.lg.jp/suigi/hp/16196017510.htm"},
kmtTokyo:{t:"東京都 本土部レッドデータブック2023 淡水魚類「スナゴカマツカ」",u:"https://www.kankyo.metro.tokyo.lg.jp/documents/d/kankyo/red_data_book-400100a20230424184941875-files-16_0913_07"},
kmtMlit:{t:"国土交通省 関東地方整備局 資料「カマツカ類 Pseudogobio esocinus complex」（利根川）",u:"https://www.ktr.mlit.go.jp/ktr_content/content/000941086.pdf"},
kmtWiki:{t:"Wikipedia（日本語）「カマツカ (魚)」",u:"https://ja.wikipedia.org/wiki/%E3%82%AB%E3%83%9E%E3%83%84%E3%82%AB_(%E9%AD%9A)"}
});
Object.assign(FIGS,{
"kmt-body":()=>figKeysK("カマツカの体（見分けのポイント）",{kind:"kamatsuka",vbK:"6 6 592 216",label:"番号付きのカマツカの図",marks:[[1,18,130,30,200],[2,56,156,90,200],[3,92,104,110,24],[4,292,154,300,200],[5,310,94,330,24]]},
["<b>吻が長くとがる</b>。面長の顔（長野県）","<b>口は下向きで、ひげは1対</b>（茨城県）","<b>目は頭の高い位置</b>にある（Honda）","<b>肛門がとても前にある</b>。日本のコイ科で最も前（Honda）","<b>背から体側に暗色の斑紋</b>。小黒点も散る（Kawaguchi & Fujii 2025）"],"模式図。斑紋の出方は種と個体で違う。"),
"kmt-compare":()=>figPair("日本のカマツカ類3種",[["カマツカ","コイ科 カマツカ属",{kind:"kamatsuka",label:"カマツカの模式図"},"胸びれ軟条は最頻14。肛門〜しりびれの鱗は最頻14。西日本に自然分布"],["ナガレカマツカ","コイ科 カマツカ属",{kind:"kamatsuka",sp:"nagare",label:"ナガレカマツカの模式図"},"はっきりした暗色斑。小黒点は不明瞭。静岡〜山口の太平洋側"],["スナゴカマツカ","コイ科 カマツカ属",{kind:"kamatsuka",sp:"sunago",label:"スナゴカマツカの模式図"},"暗色斑は不明瞭。はっきりした小黒点が多い。新潟・静岡以東"]],"Tominaga & Kawase（2019）、Kawaguchi & Fujii（2025）、Wikipedia。新2種は胸びれ軟条が最頻13。外見だけの区別は難しい。"),
"kmt-grow":()=>figLine("カマツカの成長（全長の目安）",[{n:"全長",c:"var(--sea)",d:[[0,7],[1,10],[2,15]]}],["1歳","2歳","3歳"],"cm","Honda釣魚図鑑（満1歳6〜8cm、2歳約10cm、3歳約15cm）。1歳は中央値。地域差は知見乏しい。"),
"kmt-size":()=>figBarsH("カマツカ類の大きさ",[["カマツカの大型（体長）",22,"var(--ochre)"],["カマツカの最大（全長）",20,"var(--ochre)"],["新2種の最大（体長）",15,"var(--sea)"],["大和川のナガレ標本（体長）",9.7,"var(--sea)"],["成熟の目安（2〜3歳）",10,"var(--r2)"]],"cm","市場魚貝類図鑑、Honda、Tominaga & Kawase（2019）、Kawaguchi & Fujii（2025）。成熟はHondaの年齢と成長の目安から。"),
"kmt-season":()=>figGantt("カマツカの一年（本州中部の川）",[["産卵（Honda）",[[5,6,"var(--r3)"]]],["産卵（利根川資料）",[[5,8,"var(--r2)"]]],["よく釣れる",[[3,12,"var(--sea)"]]],["旬",[[4,6,"var(--ochre)"]]]],"Honda、国交省関東地整の資料、市場魚貝類図鑑。"),
"kmt-life":()=>figLifeG("カマツカの一生",[["卵","浅く流れのゆるい砂礫底","径1.0〜1.5mm","夜に産む。沈んで石に付く"],["仔稚魚","川底","約15mmでひげと鱗","浮いて流される時期がない"],["若魚","中流の砂底","1歳で6〜8cm","砂ごと虫を吸って食べる"],["成魚","中流・湖岸の砂底","2〜3歳で成熟、〜20cm","驚くと砂に潜る"]])
});
FISH.push({
id:"kamatsuka",name:"カマツカ",kana:"かまつか 鎌柄 スナホリ スナムグリ スナモグリ スナクヂ ダンギボ カワギス カワキス ネガマ カナクジリ ムギワラエッシュウ ナガレカマツカ スナゴカマツカ pike gudgeon",group:"kawa",
sci:"Pseudogobio esocinus",author:"(Temminck & Schlegel, 1846)",
en:"Pike gudgeon",family:"コイ科 カマツカ属",
base:"本州中部の川の中流と湖岸の砂底（関東の在来種はスナゴカマツカ。数字は各県の資料が中心）",
hero:{kind:"kamatsuka"},heroCap:"とがった吻と下向きの口、砂に溶ける斑紋",
rating:[0,0,2,2,3,3,3,3,3,2,2,1],spawn:[5,6],
lead:"川底の砂を口で吸い、えらから砂だけ吐き出して虫を食べる。驚くと砂に潜って目だけ出す。2019年に3種に分けられた。",
profileSrc:["kmtHonda","kmtBouz","kmtTomi","kmtIbk"],
profile:[
["和名","カマツカ（鎌柄）[確]"],
["学名","<i>Pseudogobio esocinus</i> [確]"],
["英名","Pike gudgeon [確]"],
["分類","コイ科 カマツカ亜科 カマツカ属 [確]"],
["大きさ","全長15〜20cm。体長22cm前後まで [確]"],
["寿命","3歳以上。最高年齢は知見乏しい"],
["産卵期","5〜6月 [確]"],
["主な釣り方","ミャク釣り・ライトなブッコミ釣り [確]"]
],
sections:[
{h:"分類と名前",html:`
<p>コイ科カマツカ亜科の淡水魚 [確]。</p>
<p><b>3種に。</b>2019年、カマツカ・ナガレカマツカ・スナゴカマツカに分かれた [確]。</p>
<p><b>名前。</b>鎌の柄のような形で、触ると硬いことから [説]。</p>
<p><b>別説。</b>煮ると鎌の柄のように身が締まるから [説]。</p>
<p><b>地方名。</b>100以上。スナホリ・スナムグリ・カワギスなど [確]。</p>
<p><b>タイプ標本。</b>シーボルトが持ち帰った魚 [確]。</p>
<p class="note">ツチフキと呼ぶ地域もあるが、ツチフキは別の魚 [確]。</p>`,src:["kmtTomi","kmtBouz","kmtHonda","kmtMie","kmtWiki"]},
{h:"形態と見分け方",html:`
<figure class="fig" data-fig="kmt-body"></figure>
<p><b>体。</b>細長く、断面は丸に近い [確]。</p>
<p><b>頭。</b>吻は長くとがり、目は高い位置 [確]。</p>
<p><b>口。</b>吻の下に開き、ひげは1対 [確]。</p>
<p><b>肛門。</b>腹びれのすぐ後ろ。尾の部分が長く見える [確]。</p>
<p><b>模様。</b>体とひれに褐色の斑紋と小点 [確]。</p>
<figure class="fig" data-fig="kmt-compare"></figure>
<p><b>違い。</b>新2種はひげが長く、最大でも体長15cm以下 [確]。</p>
<p class="note">似たツチフキ・ゼゼラより吻が長い [確]。</p>`,src:["kmtNagano","kmtIbk","kmtHonda","kmtBouz","kmtTomi","kmtKawa"]},
{h:"分布と生息環境",html:`
<p><b>カマツカ。</b>愛知・富山以西の本州、四国、九州 [確]。</p>
<p><b>境目。</b>静岡以西とする資料もある（要確認）。</p>
<p><b>ナガレカマツカ。</b>静岡〜山口の太平洋側の川 [確]。</p>
<p><b>スナゴカマツカ。</b>新潟・静岡以東の本州 [確]。</p>
<p><b>関東。</b>利根川ではカマツカは国内外来種 [確]。</p>
<p><b>すみか。</b>川の中流と湖の岸。流れのある砂底 [確]。</p>
<p><b>すみ分け。</b>同じ川ではナガレが上流、カマツカが下流の傾向 [確]。</p>
<p class="note">昔の「カマツカ」の記録には3種が混ざる [確]。</p>`,src:["kmtWiki","kmtBouz","kmtKawa","kmtTokyo","kmtMlit","kmtKana"]},
{h:"生活史",html:`
<p><b>産卵。</b>5〜6月の夜。浅く流れのゆるい場所 [確]。</p>
<p><b>卵。</b>径1.0〜1.5mm。沈んで砂礫に付く [確]。</p>
<p><b>ふ化。</b>約1週間 [確]。</p>
<p><b>湖。</b>琵琶湖北湖の礫浜でDNAから卵を確認 [確]。</p>
<p><b>仔稚魚。</b>約15mmでひげと鱗ができる。浮遊期はない [確]。</p>
<figure class="fig" data-fig="kmt-grow"></figure>
<p><b>成熟。</b>満2〜3歳 [確]。</p>
<figure class="fig" data-fig="kmt-size"></figure>
<figure class="fig" data-fig="kmt-life"></figure>
<p class="note">年齢を耳石で調べた研究は確認できず（要確認）。</p>`,src:["kmtHonda","kmtMabu","kmtMlit"]},
{h:"食性と行動",html:`
<p><b>食べ物。</b>水生昆虫などの底生動物と付着藻類 [確]。</p>
<p><b>食べ方。</b>砂ごと吸い込み、砂だけえらから出す [確]。</p>
<p><b>アカムシ。</b>ユスリカの幼虫を好む雑食性 [確]。</p>
<p><b>隠れ方。</b>驚くと砂に潜り、目だけ出す [確]。</p>
<p><b>川の土木。</b>砂を動かし、流れの力を20〜30%強めうる [確]。</p>
<figure class="fig" data-fig="kmt-season"></figure>
<p class="note">冬の居場所は知見乏しい。</p>`,src:["kmtBouz","kmtHonda","kmtKana","kmtMlit","kmtTash"]}
],
calSrc:["kmtHonda","kmtMlit"],
calendar:{rows:[
["1","低活性","淵・深み","中〜大型","×","—"],
["2","低活性","淵・深み","中〜大型","×","—"],
["3","動き始め","平瀬・トロ","中〜大型","△","ミャク釣り"],
["4","索餌","平瀬・トロ","中〜大型","△","ミャク釣り"],
["5","産卵","浅い砂礫底","大型","○","ミャク釣り"],
["6","産卵","浅い砂礫底","大型","○","ミャク・ブッコミ"],
["7","索餌","平瀬・湖岸","全サイズ","◎","ミャク・ブッコミ"],
["8","索餌","平瀬・湖岸","全サイズ","◎","ミャク・ブッコミ"],
["9","索餌","平瀬・湖岸","全サイズ","◎","ミャク・ブッコミ"],
["10","索餌","トロ","中〜大型","○","ミャク釣り"],
["11","落ち","トロ・淵","中〜大型","△","ミャク釣り"],
["12","低活性","淵","中〜大型","△","ミャク釣り"]],
note:"3〜12月によく釣れる（Honda）[確]。月ごとの○△と冬の居場所は経験則 [経]。"},
tactics:[
["ミャク釣り","3〜12月","中流の砂底の平瀬・トロ","日中","底","4m前後のノベ竿・道糸0.6〜1号・袖針2〜4号","キジ・赤虫","オモリを底に這わせ、ゆっくり流す [経]"],
["ライトなブッコミ","5〜10月","湖岸・下流の砂底","日中〜夕","底","コイの吸い込み仕掛けを小さくする","キジ・赤虫・練り餌","専門に狙う方法として紹介される [確]"],
["ウキ釣り","5〜10月","トロ","日中","底すれすれ","ノベ竿・小さなウキ","赤虫","遊泳魚が先に食う。ウキ下は底まで [確]"],
["ルアー","—","—","—","—","—","—","狙う例は確認できず（要確認）"]],
tacticsNote:"小さな魚なので細い仕掛けでよい [経]。砂ごと吸うので、餌は小さく付ける [経]。アタリが出たら少し待って合わせる [経]。川では長靴かウェーダーで。増水時は入らない [経]。持ち帰らない魚は、すぐ元の場所へ放す [経]。他の川へ移すのは国内外来の原因になる [確]。",
logic:[
{q:"「驚くと砂に潜る」",v:"裏付けあり",c:"k",a:"複数の県の資料が、砂に潜り目だけ出すと記す。",src:["kmtKana","kmtHonda","kmtNagano"]},
{q:"「餌は底に這わせる」",v:"一部あり",c:"s",a:"砂ごと吸って食べる底の魚。釣り方の効果は経験則。",src:["kmtBouz","kmtHonda"]},
{q:"「どこのカマツカも同じ魚」",v:"否定的",c:"s",a:"2019年に3種に分かれた。地域で種が違う。",src:["kmtTomi"]},
{q:"「関東のカマツカは昔からいる」",v:"否定的",c:"s",a:"関東の在来はスナゴカマツカ。カマツカは国内外来とされる。",src:["kmtTokyo","kmtMlit"]},
{q:"「春〜初夏がうまい」",v:"裏付けあり",c:"k",a:"旬は産卵前〜産卵期の春〜初夏とされる。",src:["kmtHonda","kmtBouz"]}],
fishery:`
<p><b>漁。</b>刺し網。滋賀・福岡が産地 [確]。</p>
<p><b>流通。</b>琵琶湖周辺でまれに売られ、やや高い [確]。</p>
<p><b>昔。</b>徳島では産卵期に建て網でとった [確]。</p>
<p><b>資源評価。</b>国や県の評価対象とは確認できず（要確認）。</p>
<p><b>東京。</b>在来のスナゴカマツカは都内1か所に残るのみ [確]。</p>
<p><b>交雑。</b>多摩川・荒川で移入カマツカとの交雑が深刻 [説]。</p>
<p><b>神奈川。</b>県のレッドリストで準絶滅危惧 [確]。</p>
<p><b>外来生物法。</b>在来種で対象外。他の水域へ移すのは不可（要確認）。</p>
<p><b>漁業権・遊漁券。</b>漁協の川では対象魚でなくても券が要る場合がある（要確認）。</p>
<p><b>禁漁期。</b>本種だけの禁漁期・体長制限は確認できず（要確認）。</p>
<p class="note">釣る前に県の漁業調整規則と漁協の規則を確認（要確認）。</p>`,
fisherySrc:["kmtBouz","kmtTokyo","kmtKana","kmtMlit"],
food:`
<p><b>身。</b>白身でクセがない。加熱すると締まる [確]。</p>
<p><b>旬。</b>春〜初夏 [確]。</p>
<p><b>料理。</b>素焼きを酢醤油で。塩焼き・煮つけも [確]。</p>
<p><b>真子。</b>最上級の味とされる [説]。</p>
<p><b>郷土。</b>久留米の洗い・湯洗い、安曇川のかまつか寿し [確]。</p>
<p><b>生食。</b>淡水魚は寄生虫の恐れ。生では食べない [確]。</p>
<p class="note">洗いは郷土の食べ方。家庭では加熱が安全 [経]。</p>`,
foodSrc:["kmtHonda","kmtBouz","kmtWiki"],
stories:[
{h:"高校の先生が3種を見つけた",b:"カマツカは長く1種とされてきた。",f:"高校教師の富永浩史さんらが2019年に3種に分けた。",src:["kmtTomi","kmtWiki"],c:"確"},
{h:"肛門が一番前",b:"肛門は腹びれのすぐ後ろ。",f:"日本のコイ科で最も前にある。",src:["kmtHonda"],c:"確"},
{h:"川底を耕す魚",b:"砂ごと吸い、砂を吐き、砂に潜る。",f:"実験では流れが砂を運ぶ力を20〜30%強めうる。",src:["kmtTash"],c:"確"},
{h:"DNAで見つかった湖の卵",b:"琵琶湖の礫浜で小さな卵を拾った。",f:"DNAを調べるとカマツカの卵だった。",src:["kmtMabu"],c:"確"},
{h:"ムギワラエッシュウ",b:"地方名は100を超える。",f:"徳島・貞光町ではこう呼び、産卵期に網でとった。",src:["kmtBouz"],c:"確"},
{h:"東京の在来は1か所だけ",b:"東京の在来種はスナゴカマツカ。",f:"純系の群れは都内1か所でしか確認されていない。",src:["kmtTokyo"],c:"確"}],
mysteries:[
"3種が同じ川でどうすみ分けるかは未解明",
"大和川のナガレカマツカが在来か移入かは不明",
"年齢と成長を耳石で調べた研究は知見乏しい",
"湖で産卵する場所は2か所しか報告がない",
"自然分布の東の境目は資料で違う（要確認）"],
mysterySrc:["kmtKawa","kmtMabu","kmtWiki"],
allSrc:["kmtTomi","kmtKawa","kmtMabu","kmtTash","kmtHonda","kmtBouz","kmtNagano","kmtIbk","kmtKana","kmtMie","kmtTokyo","kmtMlit","kmtWiki"]
});
