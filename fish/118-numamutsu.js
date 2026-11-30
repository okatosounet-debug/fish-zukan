Object.assign(SRC,{
nmtKyoto:{t:"京都府レッドデータブック2015「ヌマムツ」",u:"https://www.pref.kyoto.jp/kankyo/rdb/bio/db/fis0029.html"},
nmtMatsu:{t:"Matsuoka H, Hirai N, Ishii M（2017）Reproduction, growth rate and dispersal of the dark chub, Candidia sieboldii, as estimated by using the mark–release–recapture method．Journal of Freshwater Ecology 32(1):633-641",u:"https://doaj.org/article/672dc372db2142008dfb0324036e8934"},
nmtTadano:{t:"只野亮（2024）DNA解析により明らかとなったオイカワとヌマムツの交雑個体．Ichthy, Natural History of Fishes of Japan 44:31-36",u:"https://www.museum.kagoshima-u.ac.jp/ichthy/INHFJ_2024_044_031.pdf"},
nmtHosoya:{t:"Hosoya K, Ashiwa H, Watanabe M, Mizuguchi K, Okazaki T（2003）Zacco sieboldii, a species distinct from Zacco temminckii (Cyprinidae)．Ichthyological Research 50（FishBase 文献情報）",u:"https://www.fishbase.de/references/FBRefSummary.php?id=51146"},
nmtFb:{t:"FishBase「Nipponocypris sieboldii」",u:"https://www.fishbase.org/summary/61903"},
nmtWiki:{t:"ウィキペディア「ヌマムツ」（加藤 2004・渡辺の観察ほかを引用）",u:"https://ja.wikipedia.org/wiki/%E3%83%8C%E3%83%9E%E3%83%A0%E3%83%84"},
nmtBouz:{t:"市場魚貝類図鑑（ぼうずコンニャク）「ヌマムツ」",u:"https://www.zukan-bouz.com/syu/%E3%83%8C%E3%83%9E%E3%83%A0%E3%83%84"},
nmtMie:{t:"三重県水産研究所 おさかな図鑑「ヌマムツ」",u:"https://www.pref.mie.lg.jp/suigi/hp/16212017526.htm"},
nmtFuku:{t:"福岡県保健環境研究所（2020）魚類同定マニュアル（福岡県簡易スコア法）",u:"https://www.pref.fukuoka.lg.jp/uploaded/life/702351_61903595_misc.pdf"},
nmtSaito:{t:"斉藤裕也（2019）都幾川・越辺川流域のカワムツとヌマムツの記録について．川博紀要19:19-20",u:"https://www.river-museum.jp/wp/wp-content/uploads/2019/04/kawahaku-kiyouNo19_P19-20.pdf"},
nmtNaro:{t:"農研機構 農業水路の調査マニュアル 第7章（環境DNA分析の例・中国地方）",u:"https://www.naro.go.jp/PUBLICITY_REPORT/publication/files/agriculturalcanal_manual_07.pdf"},
nmtHonda:{t:"Honda釣り倶楽部 カワムツの釣り方（仕掛け）",u:"https://www.honda.co.jp/fishing/picture-book/kawamutsu/trap01/"}
});
Object.assign(FIGS,{
"nmt-body":()=>figKeysK("ヌマムツの体（見分けのポイント）",{kind:"kawamutsu",numa:true,vbK:"0 -20 600 266",label:"番号付きのヌマムツの図",marks:[[1,150,140,120,234],[2,222,180,250,234],[3,300,116,300,-4],[4,420,128,440,232],[5,30,124,26,10]]},
["<b>胸びれの前縁が朱色</b>：カワムツは黄色（京都府RDB）","<b>腹びれの前縁も赤い</b>：九州北部の同定の決め手（福岡県）","<b>縦帯は細く淡い</b>：カワムツは太く濃い（ウィキペディア）","<b>鱗が細かい</b>：側線鱗53〜63枚（京都府RDB）","<b>しりびれの軟条が1本少ない</b>：iii・9（京都府RDB）"],"模式図。体色には個体差がある。"),
"nmt-compare":()=>figPair("ヌマムツと似た魚",[["ヌマムツ","コイ科 カワムツ属",{kind:"kawamutsu",numa:true,label:"ヌマムツの模式図"},"胸・腹びれの前縁が朱色。下流・水路・池"],["ヌマムツ（雄の婚姻色）","コイ科 カワムツ属",{kind:"kawamutsu",numa:true,breed:true,label:"婚姻色のヌマムツの模式図"},"追星が出て、腹が桃色に。縦帯が緑色になるとも"],["カワムツ","コイ科 カワムツ属",{kind:"kawamutsu",label:"カワムツの模式図"},"太く濃い縦帯。ひれは黄色。上〜中流の淵"]],"特徴は京都府RDB・ウィキペディア・福岡県。形は模式図。"),
"nmt-size":()=>figBarsH("ヌマムツの大きさ",[["成熟（標準体長・大阪）",7,"var(--sea)"],["最大（標準体長）",12.5,"var(--r2)"],["大きな個体（全長）",17,"var(--r3)"]],"cm","成熟はMatsuoka ほか（2017）、最大はFishBase、全長はぼうずコンニャク。"),
"nmt-spawn":()=>figGantt("産卵期（資料ごと）",[["京都府",[[6,8,"var(--r3)"]]],["大阪・石津川",[[6,8,"var(--r2)"]]],["市場魚貝類図鑑",[[6,7,"var(--ochre)"]]],["よく育つ時期（大阪）",[[4,9,"var(--sea)"]]]],"京都府RDB・Matsuoka ほか（2017）・ぼうずコンニャク。"),
"nmt-life":()=>figLifeG("ヌマムツの一生",[["卵","砂礫底の浅瀬","6〜8月","砂礫底で産卵する"],["仔稚魚","水路・岸寄り","夏","詳しい知見は乏しい"],["若魚","下流・水路","4〜9月によく育つ","冬は成長が遅い"],["成魚","下流・池・水路","体長約7cmで成熟","寿命は1〜2年とされる"]])
});
FISH.push({
id:"numamutsu",name:"ヌマムツ",kana:"ぬまむつ 沼鯥 カワムツA型 アカモツ ヒドロ アカサー モツ ガシラ ドロムツ ハヤ",group:"kawa",
sci:"Nipponocypris sieboldii",author:"(Temminck & Schlegel, 1846)",
en:"（定まった英名なし）",family:"コイ科 カワムツ属",
base:"本州中部の川の下流・用水路・池（研究は大阪・石津川、京都、岐阜）",
hero:{kind:"kawamutsu",numa:true},heroCap:"胸びれと腹びれの前縁が朱色",
rating:[1,1,1,2,3,3,2,2,3,3,2,1],spawn:[6,7,8],
lead:"カワムツにそっくりで、2003年に別種と分かった魚。胸びれと腹びれの縁が朱色に染まる。川の上流はカワムツ、下流や用水路はヌマムツと、すみ分ける。わずか1〜2年の一生を、ほとんど動かずに過ごす。",
profileSrc:["nmtKyoto","nmtFb","nmtBouz","nmtMatsu","nmtWiki"],
profile:[
["和名","ヌマムツ（沼鯥）[確]"],
["学名","<i>Nipponocypris sieboldii</i>。<i>Candidia sieboldii</i> とする論文もある [確]"],
["英名","定まった英名は確認できず（要確認）"],
["分類","コイ目 コイ科 カワムツ属 [確]"],
["大きさ","体長約13cm。全長17cm前後になる [確]"],
["寿命","1〜2年（大阪・石津川）[確]"],
["旬","知見乏しい。食用はまれ [確]"],
["主な釣り方","ウキ釣り・ミャク釣り・小型ルアー [経]"],
["食味","あまり食べられない（要確認）[確]"]
],
sections:[
{h:"分類と名前",html:`
<p>コイ科カワムツ属。日本固有種 [確]。</p>
<p><b>A型とB型。</b>以前はカワムツの「A型」と呼ばれた [確]。</p>
<p><b>2003年。</b>細谷ほかが別種とし、和名ヌマムツが付いた [確]。</p>
<p><b>決め手。</b>交雑しない、鱗が細かい、ひれが赤いなど [確]。</p>
<p><b>属。</b>2008年にオイカワ属から新しいカワムツ属へ [確]。</p>
<p><b>別の考え。</b>台湾の <i>Candidia</i> 属に入れる論文もある [確]。</p>
<p><b>種小名。</b>シーボルトにちなむ [確]。</p>
<p><b>和名。</b>泥の多い下流や池沼にすむので「沼」[確]。</p>
<div class="tbl"><table><tr><th>呼び名</th><th>メモ</th></tr><tr><td>アカモツ・アカサー</td><td>ひれの赤から [説]</td></tr><tr><td>ドロムツ</td><td>泥底から [説]</td></tr><tr><td>ハヤ</td><td>ウグイ・オイカワと一括り [確]</td></tr></table></div>
<p class="note">地方名は岡山・滋賀などのもの（ぼうずコンニャク）。カワムツと同じ名で呼ぶ地域もある [確]。</p>`,src:["nmtHosoya","nmtWiki","nmtBouz","nmtFb"]},
{h:"形態と見分け方",html:`
<figure class="fig" data-fig="nmt-body"></figure>
<p><b>ひれ。</b>胸びれと腹びれの前縁に朱色の線 [確]。</p>
<p><b>縦帯。</b>体の中央に暗い藍色の帯。カワムツより淡い [確]。</p>
<p><b>鱗。</b>側線鱗は53〜63枚。カワムツより多い [確]。</p>
<p><b>しりびれ。</b>軟条がカワムツより1本少ない [確]。</p>
<figure class="fig" data-fig="kmt-scale"></figure>
<p><b>婚姻色。</b>雄は追星が出て、腹が桃色になる [確]。</p>
<figure class="fig" data-fig="nmt-compare"></figure>
<p><b>釣り場で。</b>まず腹びれの前縁を見る [経]。</p>
<p class="note">九州北部の同定マニュアルも、腹びれ前縁の赤で区別する [確]。</p>`,src:["nmtKyoto","nmtWiki","nmtFuku","nmtBouz"]},
{h:"分布と生息環境",html:`
<p><b>自然分布。</b>濃尾平野以西の本州瀬戸内側、四国北部、九州北西部 [確]。</p>
<p><b>東の端。</b>静岡県からとする資料もある [説]。</p>
<p><b>関東。</b>放流に混じって入った国内外来 [確]。</p>
<p><b>埼玉。</b>越辺川・都幾川で1990年以降に記録 [確]。</p>
<p><b>すむ所。</b>流れのゆるい下流、用水路、池沼 [確]。</p>
<p><b>すみ分け。</b>上流はカワムツ、下流や支流の水路はヌマムツ [確]。</p>
<p><b>水質。</b>カワムツより汚れた水に強いとされる [説]。</p>
<p><b>層。</b>砂底や泥底の中層〜表層にいる [確]。</p>
<p class="note">中国地方の環境DNA調査では、川より水路で多く検出された [確]。</p>`,src:["nmtKyoto","nmtWiki","nmtSaito","nmtBouz","nmtMie","nmtNaro"]},
{h:"生活史",html:`
<p><b>産卵期。</b>6〜8月 [確]。</p>
<p><b>産卵場。</b>砂礫底の浅瀬 [確]。</p>
<figure class="fig" data-fig="nmt-spawn"></figure>
<p><b>成熟。</b>雌雄とも標準体長約7cm [確]。</p>
<p><b>成長。</b>4〜9月によく育ち、10〜3月は遅い [確]。</p>
<figure class="fig" data-fig="nmt-size"></figure>
<p><b>寿命。</b>1〜2年と短い [確]。</p>
<figure class="fig" data-fig="nmt-life"></figure>
<p class="note">大阪・石津川の標識放流の結果。他の水系での年齢査定は知見乏しい（要確認）。</p>`,src:["nmtKyoto","nmtMatsu","nmtBouz"]},
{h:"食性と行動",html:`
<p><b>食べ物。</b>動物食の強い雑食 [確]。</p>
<p><b>中身。</b>水生昆虫、水面に落ちた虫、藻類 [確]。</p>
<p><b>動かない。</b>標識した963尾の29%が同じ区間で再び捕れた [確]。</p>
<p><b>最大の移動。</b>500m下流で見つかった1尾だけ [確]。</p>
<p><b>堰。</b>支流の間の行き来は確認されなかった [確]。</p>
<p class="note">胃の中身を季節ごとに調べた研究は確認できず（要確認）。</p>`,src:["nmtWiki","nmtKyoto","nmtMatsu"]}
],
calSrc:["nmtMatsu","nmtKyoto","nmtHonda"],
calendar:{rows:[
["1","成長が遅い","淀み・深み","小〜中","△","ウキ釣り"],
["2","成長が遅い","淀み・深み","小〜中","△","ウキ釣り"],
["3","動き出す","水路・淀み","小〜中","△","ウキ釣り"],
["4","成長期","水路・下流","中","○","ウキ・ミャク"],
["5","成長期・産卵前","水路・下流","中","◎","ウキ・ミャク"],
["6","産卵期","砂礫の浅瀬・水路","中〜大","◎","ウキ・毛バリ"],
["7","産卵期","砂礫の浅瀬・水路","中〜大","○","ウキ・毛バリ"],
["8","産卵期の終わり","水路・下流","小〜大","○","ウキ・小型ルアー"],
["9","よく育つ","水路・下流","小〜中","◎","ウキ・ミャク"],
["10","水温低下","水路・淀み","中","◎","ウキ釣り"],
["11","食いが落ちる","淀み・深み","中","○","ウキ釣り"],
["12","成長が遅い","淀み・深み","小〜中","△","ウキ釣り"]],
note:"産卵期と成長はMatsuoka ほか（2017）・京都府RDB [確]。月ごとの評価は経験則 [経]。漁業権のある川では遊漁券が要る場合がある。禁漁期間や採捕の規則は県・漁協ごとに違う（要確認）。"},
tactics:[
["ウキ釣り","通年","用水路・下流の淀み","日中〜夕方","中層〜表層","ノベザオ＋小ウキ、ハリス15〜20cm","サシ・アカムシ・練り餌","アタリが出たらすぐ合わせる [確]"],
["ミャク釣り","4〜11月","水路の段差・流れ込み","日中","中層","ノベザオ＋目印＋小オモリ","サシ・川虫・ミミズ","流れのゆるい筋を流す [経]"],
["毛バリ・テンカラ","5〜9月","下流の瀬尻","夕方","表層","毛バリ仕掛け","毛バリ","水面の落下昆虫を食べる性質を使う [説]"],
["小型ルアー","5〜10月","下流の淵・水路","日中","表層〜中層","スプーン・スピナー1〜2g","—","ただ巻きでよい [確]"],
["ちょい投げ","—","—","—","—","—","—","表層〜中層の魚で、投げ釣りの対象ではない [説]"]],
tacticsNote:"仕掛けと餌はカワムツ釣り（Honda）と共通 [確]。漁業権・遊漁券・禁漁期間は川ごとに確認（要確認）。",
logic:[
{q:"「カワムツは上流、ヌマムツは下流」",v:"裏付けあり",c:"k",a:"下流・水路・池沼に多い。上流側はカワムツ。",src:["nmtKyoto","nmtWiki"]},
{q:"「同じ水路にまた同じ魚がいる」",v:"裏付けあり",c:"k",a:"再捕獲は29%。移動は最大500m。",src:["nmtMatsu"]},
{q:"「夏の産卵期は浅瀬で釣れる」",v:"一部あり",c:"s",a:"6〜8月に砂礫の浅瀬で産卵する。釣果の比較は未確認。",src:["nmtKyoto","nmtMatsu"]},
{q:"「赤いひれはオイカワとの雑種」",v:"否定的",c:"s",a:"朱色のひれはヌマムツ自身の特徴。雑種はまれ。",src:["nmtKyoto","nmtTadano"]},
{q:"「汚れた水路でも釣れる」",v:"経験則のみ",c:"e",a:"汚れに強いとされるが、測った研究は未確認。",src:["nmtMie","nmtWiki"]}],
fishery:`
<p><b>漁。</b>商業的な漁は確認できず（要確認）。</p>
<p><b>統計。</b>漁獲統計や資源評価はない [確]。</p>
<p><b>京都府。</b>準絶滅危惧（2015年版）[確]。</p>
<p><b>減った理由。</b>河川改修と、魚食性外来魚の食害 [確]。</p>
<p><b>香川・山口。</b>数が減りレッドデータに載る（要確認）[説]。</p>
<p><b>関東。</b>アユなどの放流に混じって広がった [確]。</p>
<p><b>世界の評価。</b>IUCNは低懸念（LC）[確]。</p>
<p><b>規制。</b>外来生物法の特定外来生物ではない（要確認）[説]。</p>
<p class="note">関東では国内外来。生きたまま他の水域へ移さない [確]。</p>`,
fisherySrc:["nmtKyoto","nmtWiki","nmtFb","envIASReg"],
food:`
<p><b>利用。</b>食用としてはあまり知られていない [確]。</p>
<p><b>料理。</b>近縁のカワムツと同じく唐揚げ・甘露煮が考えられる [経]。</p>
<p><b>下ごしらえ。</b>きれいな水で生かし、泥を吐かせる [経]。</p>
<p class="note">川魚は寄生虫のおそれがある。生食は避け、よく加熱する [経]。</p>`,
foodSrc:["nmtBouz"],
stories:[
{h:"2003年まで名前がなかった",b:"長くカワムツの「A型」とされ、2003年に別種と認められた。",f:"それ以前の記録は、どちらの種か分からないものが多い。",src:["nmtHosoya","nmtWiki","nmtSaito"],c:"確"},
{h:"雑種の父はどっち？",b:"埼玉の観察ではオイカワの雄がヌマムツのペアに放精した。岐阜の雑種2尾はDNAでヌマムツが父と出た。",f:"雑種は不稔とされ、戻し交雑はまれと考えられている。",src:["nmtWiki","nmtTadano"],c:"説"},
{h:"500m先が世界の果て",b:"大阪の963尾の標識調査で、最も遠くへ移ったのは500m下流の1尾だった。",f:"一度いなくなった水路には、なかなか戻らない。",src:["nmtMatsu"],c:"確"},
{h:"命は1〜2年",b:"体長約7cmで成熟し、寿命は1〜2年と推定された。",f:"一度の繁殖の失敗が、群れの存続に響く。",src:["nmtMatsu"],c:"確"},
{h:"水路のDNAに多い",b:"中国地方の調査では、環境DNAの量が川より水路で大きかった。",f:"田んぼの水路は大事なすみか。",src:["nmtNaro"],c:"確"},
{h:"追星と桃色の腹",b:"産卵期の雄は頭に追星が出て、腹が鮮やかな桃色になる。",f:"縦帯が緑色になるとの観察もある。",src:["nmtWiki"],c:"説"}],
mysteries:[
"雑種ができる向き（雌雄の組み合わせ）は観察とDNAで食い違う [説]",
"属を Nipponocypris と Candidia のどちらにするかは説が割れる",
"季節ごとの食べ物の変化は要確認",
"大阪以外の水系での寿命と成長は知見乏しい",
"関東での広がりが在来魚に与える影響は不明"],
mysterySrc:["nmtWiki","nmtTadano","nmtFb","nmtMatsu"],
allSrc:["nmtKyoto","nmtMatsu","nmtTadano","nmtHosoya","nmtFb","nmtWiki","nmtBouz","nmtMie","nmtFuku","nmtSaito","nmtNaro","nmtHonda","envIASReg"]
});
