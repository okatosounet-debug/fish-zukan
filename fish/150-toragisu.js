DRAW.toragisu=o=>{const id="gtg"+(++gid),F=`fill="#e8b89c" fill-opacity=".8" stroke="var(--fish-line)" stroke-width="1" stroke-linejoin="round"`;let s=`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a65a3e"/><stop offset=".55" stop-color="#d98a66"/><stop offset="1" stop-color="#f3e2d6"/></linearGradient></defs><path ${F} d="M150,89 L156,73 L166,71 L176,74 L184,87 Z"/><path ${F} d="M194,87 L202,76 L488,97 L494,105 Z"/><path ${F} d="M238,146 L246,158 L486,134 L482,128 Z"/><path ${F} d="M96,140 L108,162 L120,142 Z"/><path ${F} d="M500,106 C522,96 550,92 578,96 L583,117 L578,138 C550,144 522,138 500,128 Z"/><path d="M30,118 C40,100 80,90 140,88 C260,86 400,94 500,106 L500,128 C400,140 260,148 140,148 C80,148 40,138 30,124 Z" fill="url(#${id})" stroke="var(--fish-line)" stroke-width="1.3"/>`;[170,226,282,338,394,450].forEach(x=>{s+=`<ellipse cx="${x}" cy="${98+(x-170)*.02}" rx="15" ry="8" fill="#6e2f1e" opacity=".42"/>`;});[150,192,234,276,318,360,402,444,484].forEach((x,i)=>{s+=`<circle cx="${x}" cy="${119-i*.3}" r="4" fill="#fff" opacity=".92"/>`;});[0,1,2,3,4].forEach(i=>{s+=`<path d="M${36+i*11},${104+i*1.5} C${46+i*11},${114+i*1.5} ${54+i*11},${122+i*1.5} ${60+i*11},${132}" fill="none" stroke="#4f86c6" stroke-width="2" opacity=".85"/>`;});[[40,130],[48,133],[56,135],[64,136],[72,137]].forEach(p=>{s+=`<circle cx="${p[0]}" cy="${p[1]}" r="2.2" fill="#1d1a18"/>`;});s+=`<path d="M122,118 C150,110 176,114 186,122 C168,128 144,130 124,126 Z" fill="#e8b89c" stroke="var(--fish-line)" stroke-width="1"/><path d="M92,96 C200,90 380,100 498,112" fill="none" stroke="var(--fish-line)" stroke-width="1" opacity=".5"/><path d="M104,92 C96,110 98,128 108,142" fill="none" stroke="var(--fish-line)" stroke-width="1.1" opacity=".6"/><circle cx="62" cy="100" r="9" fill="var(--eye)" stroke="var(--fish-line)" stroke-width="1.1"/><circle cx="61" cy="100" r="4.4" fill="#13212b"/><circle cx="59" cy="98" r="1.4" fill="#fff"/>`;(o.marks||[]).forEach(m=>{s+=mark(m);});return `<svg viewBox="${o.vbK||"18 50 576 120"}" role="img" aria-label="${o.label||"トラギスのイラスト"}">${s}</svg>`;};
GROUPS.find(g=>g.id==="suna").f.push("トラギス科");
Object.assign(SRC,{
trgBouz:{t:"市場魚貝類図鑑（ぼうずコンニャク）「トラギス」",u:"https://www.zukan-bouz.com/syu/%E3%83%88%E3%83%A9%E3%82%AE%E3%82%B9"},
trgHonda:{t:"Honda釣り倶楽部 釣魚図鑑「トラギス」",u:"https://www.honda.co.jp/fishing/picture-book/toragisu/"},
trgFb:{t:"FishBase「Parapercis pulchella, Harlequin sandsmelt」",u:"https://www.fishbase.se/summary/Parapercis-pulchella.html"},
trgWiki:{t:"Wikipedia（日本語）「トラギス」",u:"https://ja.wikipedia.org/wiki/%E3%83%88%E3%83%A9%E3%82%AE%E3%82%B9"},
trgJfb:{t:"（2023）Gonadal and cellular dynamics during protogynous sex change in the harlequin sandsmelt Parapercis pulchella. Journal of Fish Biology 103(6):1347-1356",u:"https://pesquisa.bvsalud.org/bolivia/resource/pt/mdl-37621220"},
trgMg:{t:"Yao, A. & Miura, T.（2024）Reference transcriptome assembly of a protogynous sex change fish, harlequin sandsmelt (Parapercis pulchella). Marine Genomics 73:101086（データ公開ページ）",u:"https://zenodo.org/records/8397716"},
trgPre:{t:"Yao, A., Noguchi, F., Kohtsuka, H. & Miura, T.（2025）Histological transition during ovotestis formation in the harlequin sandsmelt. bioRxiv（査読前）",u:"https://sciety.org/articles/activity/10.1101/2025.08.25.672246"},
trgKaken:{t:"八尾晃史（東京大学）科研費22J21036「性転換する魚類における両性生殖腺形成機構の解明」2022年度実績報告書",u:"https://kaken.nii.ac.jp/ja/report/KAKENHI-PROJECT-22KJ1035/22KJ10352022jisseki"},
trgSny:{t:"（1997）Sneaking by harem masters of the sandperch, Parapercis snyderi. Environmental Biology of Fishes 50(2):217-223",u:"https://link.springer.com/article/10.1023/A:1007353309235"},
trgWada:{t:"和田英敏・棟方航平・西川士朗（2026）日本初記録のアカマユトラギス（新称）Parapercis rubromaculata．神奈川県立博物館研究報告（自然科学）55:49-58",u:"https://nh.kanagawa-museum.jp/uploads/Bull55_49-58_Wada.pdf"}
});
Object.assign(FIGS,{
"trg-body":()=>figKeysK("トラギスの体（見分けのポイント）",{kind:"toragisu",vbK:"10 30 590 176",label:"番号付きのトラギスの図",marks:[[1,58,118,70,190],[2,48,133,30,190],[3,318,118,318,190],[4,189,87,200,46],[5,400,94,420,46]]},
["<b>頭に青い線が5〜6本</b>。吻からほおへ斜めに走る（Honda）","<b>下あごの腹側に黒い点が多数</b>。他種との区別点（Honda・FishBase）","<b>体の中央に白い点の列</b>。えらから尾の付け根まで（Wikipedia）","<b>背びれの棘と軟条の間に深い切れ込み</b>（Honda）","<b>背びれ・しりびれの付け根が長い</b>（Wikipedia）"],"模式図。体側の褐色の斑紋は6つ（市場魚貝類図鑑）。青い線は個体差が大きい（Wikipedia）。"),
"trg-compare":()=>figPair("トラギスとシロギス（どちらも「ギス」）",[["トラギス","トラギス科 トラギス属",{kind:"toragisu",label:"トラギスの模式図"},"赤褐色。頭に青線。下あごに黒点"],["シロギス","キス科 キス属",{kind:"kisu",label:"シロギスの模式図"},"淡い砂色で無地。背びれは2つ"]],"名前は似るが科が違う。シロギスは本図鑑のシロギスのページによる。"),
"trg-size":()=>figBarsH("トラギスの大きさ",[["最大全長（FishBase・Honda）",20,"var(--ochre)"],["ふつうの大きさ（標準体長）",18,"var(--sea)"],["稚魚の調査の上限",3.2,"var(--r2)"]],"cm","最大はFishBase、ふつうは市場魚貝類図鑑、稚魚はYao ほか（2025・査読前）。成熟の大きさは知見乏しい。"),
"trg-season":()=>figGantt("トラギスの一年（本州中部）",[["産卵（初夏）",[[5,7,"var(--r3)"]]],["よく釣れる",[[4,12,"var(--sea)"]]],["カワハギ釣り",[[9,12]]]],"産卵はHonda（初夏。月は要確認）、釣期はHonda。カワハギ釣りの時期は経験則 [経]。"),
"trg-life":()=>figLifeG("トラギスの一生",[["卵・仔魚","産卵場は知見乏しい","—","近縁種は浮く卵を産む（要確認）"],["稚魚","浅い砂礫地","〜3cm","生殖腺はまず卵巣だけ"],["雌","浅い砂礫地","〜十数cm","卵精巣をもつ"],["雄","雄がなわばりを持つ","〜20cm","雌から性転換する"]])
});
FISH.push({
id:"toragisu",name:"トラギス",kana:"とらぎす 虎鱚 トラハゼ ニュウドウハゼ オテッカンジイ イシブエ イモハゼ トラゴモ ハシアガリ ドウマル Harlequin sandsmelt",
sci:"Parapercis pulchella",author:"(Temminck & Schlegel, 1843)",
en:"Harlequin sandsmelt",family:"トラギス科 トラギス属",
base:"本州中部の太平洋岸（房総〜伊豆・相模湾・駿河湾）の浅い砂礫地",
hero:{kind:"toragisu"},heroCap:"頭の青い線、体の中央の白い点の列",
rating:[0,0,1,2,2,3,3,3,3,3,2,1],spawn:[5,6,7],
lead:"キス釣りやカワハギ釣りで混じる、赤い小魚。雌から雄へ性転換し、雌のうちから卵と精子のもとを両方持つ。開き干しにすると化ける。",
profileSrc:["trgHonda","trgBouz","trgFb","trgWiki"],
profile:[
["和名","トラギス [確]"],
["学名","<i>Parapercis pulchella</i> [確]"],
["英名","Harlequin sandsmelt [確]"],
["分類","トラギス科 トラギス属 [確]"],
["大きさ","ふつう18cm前後。最大20cm [確]"],
["寿命","知見乏しい"],
["産卵期","初夏 [確]（月は要確認）"],
["主な釣り方","チョイ投げ・船のキス・カワハギ釣り [確]"]
],
sections:[
{h:"分類と名前",html:`
<p>トラギス科トラギス属の海水魚 [確]。</p>
<p><b>仲間。</b>トラギス属は世界で93種、日本で29種 [確]。</p>
<p><b>名前。</b>虎のような縞のあるキス、の意とされる [説]。</p>
<p><b>キスとの関係。</b>シロギス（キス科）とは別の科 [確]。</p>
<p><b>地方名。</b>トラハゼ・ニュウドウハゼ・オテッカンジイなど20以上 [確]。</p>
<p class="note">「トラギス」は東京での呼び名とされる [確]。</p>`,src:["trgWada","trgBouz","trgHonda","trgWiki"]},
{h:"形態と見分け方",html:`
<figure class="fig" data-fig="trg-body"></figure>
<p><b>体。</b>丸く細長い円筒形 [確]。</p>
<p><b>色。</b>赤褐色。体側に褐色の斑紋が6つ [確]。</p>
<p><b>頭。</b>青い線が5〜6本。個体差が大きい [確]。</p>
<p><b>下あご。</b>腹側に黒い点が多数 [確]。</p>
<p><b>背びれ。</b>棘5本・軟条21本。間に深い切れ込み [確]。</p>
<p><b>うろこ。</b>小さく硬い。皮はやや厚い [確]。</p>
<figure class="fig" data-fig="trg-compare"></figure>
<p class="note">似たトラギス類は多い。下あごの黒点で見分ける [確]。</p>`,src:["trgHonda","trgFb","trgBouz","trgWiki"]},
{h:"分布と生息環境",html:`
<p><b>範囲。</b>朝鮮半島南岸・台湾・香港など北西太平洋 [確]。</p>
<p><b>日本。</b>新潟県・千葉県〜九州南岸、伊豆諸島、瀬戸内海 [確]。</p>
<p><b>本州中部。</b>館山湾・相模湾・駿河湾の沿岸 [確]。</p>
<p><b>すみか。</b>浅い海の砂礫地。底にすむ [確]。</p>
<p><b>水深。</b>数字の資料は確認できず（知見乏しい）。</p>
<p class="note">トラギス属は黒潮の流れる海に種が多い [確]。</p>`,src:["trgBouz","trgHonda","trgFb","trgWada"]},
{h:"生活史",html:`
<p><b>産卵期。</b>初夏 [確]。月ごとの資料は確認できず（要確認）。</p>
<p><b>産卵。</b>雄がなわばりに雌を招き、ペアで産む [確]。</p>
<p><b>性転換。</b>雌から雄へ変わる雌性先熟 [確]。</p>
<p><b>卵精巣。</b>雌の生殖腺は卵が主で、精子のもとも少しある [確]。</p>
<p><b>変わり方。</b>まず精子づくりが進み、後で卵が消える [確]。</p>
<p><b>卵の最期。</b>卵はアポトーシス（細胞の自死）で消える [確]。</p>
<p><b>稚魚。</b>3cm以下では卵巣だけ。後から精子のもとが現れる [説]。</p>
<figure class="fig" data-fig="trg-size"></figure>
<figure class="fig" data-fig="trg-life"></figure>
<p class="note">年齢・成長・成熟の大きさは知見乏しい。</p>`,src:["trgHonda","trgJfb","trgKaken","trgPre"]},
{h:"食性と行動",html:`
<p><b>食べ物。</b>甲殻類・ゴカイ類・小魚 [確]。</p>
<p><b>性格。</b>貪欲な肉食魚 [確]。</p>
<p><b>動き。</b>海底を泳ぎ回って獲物を探す [確]。</p>
<p><b>栄養段階。</b>3.5（近縁種からの推定）[説]。</p>
<p><b>社会。</b>雄がなわばりを持つ [確]。</p>
<p><b>近縁種。</b>コウライトラギスは雄1匹に雌2.45匹のハーレム [確]。</p>
<figure class="fig" data-fig="trg-season"></figure>
<p class="note">本種のハーレムの規模は知見乏しい（要確認）。</p>`,src:["trgHonda","trgWiki","trgFb","trgSny"]}
],
calSrc:["trgHonda","trgBouz"],
calendar:{rows:[
["1","深みで越冬","やや深い砂礫地","中型","×","—"],
["2","深みで越冬","やや深い砂礫地","中型","×","—"],
["3","動き始め","砂礫地","中型","△","船のキス釣り"],
["4","浅場へ","堤防周り・砂礫地","中型","○","チョイ投げ"],
["5","産卵の始まり","浅い砂礫地","中型","○","チョイ投げ"],
["6","産卵","浅い砂礫地","中型","◎","チョイ投げ・船"],
["7","産卵","浅い砂礫地","中型","◎","チョイ投げ・船"],
["8","活発","浅い砂礫地","中型","◎","チョイ投げ・船"],
["9","活発","砂礫地","中型","◎","船のカワハギ・キス"],
["10","活発","砂礫地","中型","◎","船のカワハギ・キス"],
["11","やや深みへ","砂礫地","中型","○","船のカワハギ"],
["12","やや深みへ","やや深い砂礫地","中型","△","船のカワハギ"]],
note:"よく釣れるのは4〜12月（Honda）[確]。冬の居場所と○△は経験則 [経]。"},
tactics:[
["チョイ投げ","4〜12月","堤防の先・砂と岩の境目","日中","底","2m前後のルアーロッドか万能竿・ナイロン2〜3号","アオイソメ","片テンビン・2〜3本針。ずる引きで止めて待つ [確]"],
["投げ釣り","4〜12月","砂浜の岩混じり・かけ上がり","日中","底","4m前後の投げ竿・PE0.8〜1.5号・オモリ20〜25号","アオイソメ・ジャリメ","キスの仕掛けで混じる。根周りで多い [経]"],
["船のキス釣り","4〜10月","沖の砂礫地","日中","底","キス竿・PE0.8〜1号","アオイソメ・ジャリメ","定番の外道 [確]"],
["船のカワハギ釣り","9〜12月","浅い岩礁と砂地の境","日中","底","カワハギ竿・PE0.8〜1.5号","アサリのむき身","エサをかすめ取るので素早く合わせる [経]"],
["ちょい投げのワーム","4〜11月","砂礫地","日中","底","ライトゲーム用・PE0.3〜0.6号","小型ワーム・ジグヘッド","底をはわせる。根掛かり注意 [経]"]],
tacticsNote:"狙って釣る魚ではない。外道として来る [確]。大型でも20cm。ドラグは軽くてよい [経]。針を深く飲みやすい。針外しを用意 [経]。持ち帰るなら氷で冷やす [経]。テトラや磯ではライフジャケットを着る [経]。",
logic:[
{q:"「キス・カワハギ釣りの外道」",v:"裏付けあり",c:"k",a:"どちらの釣りでも定番の外道とされる。",src:["trgHonda","trgBouz"]},
{q:"「トラギスはキスの仲間」",v:"否定的",c:"s",a:"トラギス科で、キス科とは別。名前が似るだけ。",src:["trgHonda","trgWiki"]},
{q:"「何でもよく食う」",v:"一部あり",c:"s",a:"貪欲な肉食魚。甲殻類やゴカイ類を探して食べる。",src:["trgHonda"]},
{q:"「大きいのは雄」",v:"一部あり",c:"s",a:"雌から雄へ性転換する。ただ本種の雌雄の大きさの数字は要確認。",src:["trgHonda","trgJfb"]},
{q:"「食べてもまずい雑魚」",v:"否定的",c:"s",a:"上品な白身。天ぷらや干物で評価が高い。",src:["trgBouz","trgHonda"]}],
fishery:`
<p><b>漁。</b>底びき網で混じってとれる [確]。</p>
<p><b>流通。</b>単独では出回らない。雑魚に混ざる [確]。</p>
<p><b>関東。</b>市場で見ることはほとんどない [確]。</p>
<p><b>観賞魚。</b>水族館や観賞用に使われる [確]。</p>
<p><b>資源評価。</b>国や県の評価対象とは確認できず（要確認）。</p>
<p><b>世界。</b>IUCNレッドリストで低懸念（LC、2022年）[確]。</p>
<p><b>回復力。</b>高い。15か月未満で倍になる [説]。</p>
<p><b>弱さ。</b>漁獲への弱さは「低い〜中くらい」[説]。</p>
<p><b>遊漁の規制。</b>本種だけの尾数・体長制限は確認できず（要確認）。</p>
<p class="note">漁具・漁法は都道府県の漁業調整規則による（要確認）。</p>`,
fisherySrc:["trgBouz","trgFb"],
food:`
<p><b>身。</b>透明感のある白身。血合いは少ない [確]。</p>
<p><b>皮。</b>皮目にうま味がある [確]。</p>
<p><b>天ぷら。</b>特に向く。加熱しても身があまり締まらない [確]。</p>
<p><b>干物。</b>開いて塩干しにすると独特の風味が出る [確]。</p>
<p><b>焼き方。</b>干物は酒を塗りながら焼くとよい [確]。</p>
<p><b>その他。</b>フライ・煮付けにも向く [確]。</p>
<p><b>旬。</b>不明（要確認）。</p>
<p class="note">選ぶなら、張りがあり色があせていないもの [確]。</p>`,
foodSrc:["trgBouz","trgHonda"],
stories:[
{h:"雌なのに精子のもとを持つ",b:"雌の生殖腺は卵が主の「卵精巣」。",f:"少しの精子のもとを、止めたまま抱えている。",src:["trgJfb","trgKaken"],c:"確"},
{h:"子どもはまず雌になる",b:"3cm以下の稚魚は卵巣だけだった。",f:"精子のもとは、その後に現れるとされる。",src:["trgPre"],c:"説"},
{h:"性転換で卵が自死する",b:"雄に変わる後半、卵は細胞の自死で消える。",f:"卵を包む細胞は精巣で再利用されるとみられる。",src:["trgJfb"],c:"確"},
{h:"ハーレム雄の浮気",b:"近縁のコウライトラギスは四国で調べられた。",f:"産卵を終えた雄が、隣のハーレムの産卵に割り込む。",src:["trgSny"],c:"確"},
{h:"日の入り前の上昇産卵",b:"コウライトラギスは日没前2時間ほどで産む。",f:"ペアで最大約2m上がって卵を放つ。",src:["trgSny"],c:"確"},
{h:"開き干しで化ける",b:"塩焼きでは個性に欠ける。",f:"開いて干すと独特の風味が出る。",src:["trgBouz"],c:"確"},
{h:"遺伝子の辞書ができた",b:"性転換の研究用に、遺伝子の一覧が作られた。",f:"約9万2千の配列を読み取った（2024年）。",src:["trgMg"],c:"確"}],
mysteries:[
"産卵の月・時刻・場所は知見乏しい",
"年齢と成長、寿命は調べられていない（要確認）",
"何が引き金で性転換するかは要確認",
"本種のハーレムの大きさは知見乏しい",
"すむ水深の範囲は資料がない（要確認）"],
mysterySrc:["trgHonda","trgJfb","trgBouz"],
allSrc:["trgBouz","trgHonda","trgFb","trgWiki","trgJfb","trgMg","trgPre","trgKaken","trgSny","trgWada"]
});
