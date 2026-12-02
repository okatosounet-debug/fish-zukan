DRAW.sailfish=o=>{let s=DRAW.marlin({marks:[],vbK:o.vbK||"0 -24 600 262",label:o.label||"バショウカジキのイラスト"}).replace(/<path [^>]*d="M150,80 L168,-14[^"]*"\/>/,`<path fill="#2a4f86" stroke="var(--fish-line)" stroke-width="1" stroke-linejoin="round" d="M146,82 C150,20 176,-14 230,-16 C300,-18 350,6 372,40 L396,70 L410,98 L330,76 Z"/>`+Array.from({length:22},(_,i)=>`<circle cx="${190+i*9}" cy="${10+((i*7)%30)}" r="2.6" fill="#0d1a33"/>`).join("")+[180,220,260,300,340].map(x=>`<path d="M${x},${x<300?-2:10} L${x+12},76" stroke="#173055" stroke-width="1" opacity=".7"/>`).join("")).replace("M178,150 L232,196","M178,150 L300,212").replace(/stroke="#8fd0f0" stroke-width="3.2" opacity=".8"/g,'stroke="#a6dcf5" stroke-width="2" stroke-dasharray="4 5" opacity=".85"'),l="";
(o.marks||[]).forEach(m=>{l+=mark(m);});return s.replace("</svg>",l+"</svg>");};
Object.assign(SRC,{
bskFb:{t:"FishBase「Istiophorus platypterus, Indo-Pacific sailfish」",u:"https://www.fishbase.se/summary/Istiophorus-platypterus.html"},
bskBouz:{t:"市場魚貝類図鑑（ぼうずコンニャク）「バショウカジキ」",u:"https://www.zukan-bouz.com/sp/syu/%E3%83%90%E3%82%B7%E3%83%A7%E3%82%A6%E3%82%AB%E3%82%B8%E3%82%AD"},
bskHyakka:{t:"釣り百科（山と溪谷社）「バショウカジキ」",u:"https://tsurihyakka.yamaria.com/issues/%E3%83%90%E3%82%B7%E3%83%A7%E3%82%A6%E3%82%AB%E3%82%B8%E3%82%AD"},
bskWikiJa:{t:"Wikipedia（日本語）「バショウカジキ」",u:"https://ja.wikipedia.org/wiki/%E3%83%90%E3%82%B7%E3%83%A7%E3%82%A6%E3%82%AB%E3%82%B8%E3%82%AD"},
bskSvend:{t:"Svendsen MBS, Domenici P, Marras S ほか（2016）Maximum swimming speeds of sailfish and three other large marine predatory fish species based on muscle contraction time and stride length: a myth revisited. Biology Open 5:1415-1419",u:"https://doi.org/10.1242/bio.019919"},
bskDomen:{t:"Domenici P, Wilson ADM, Kurvers RHJM ほか（2014）How sailfish use their bills to capture schooling prey. Proc. R. Soc. B 281:20140444",u:"https://doi.org/10.1098/rspb.2014.0444"},
bskChiang:{t:"Chiang WC, Sun CL, Yeh SZ, Su WC, Liu DC（2006）Spawning frequency and batch fecundity of the sailfish in waters off eastern Taiwan. Zoological Studies 45(4):483-490",u:"https://zoolstud.sinica.edu.tw/Journals/45.4/483.pdf"},
bskWaka:{t:"和歌山県水産試験場 山根弘士・武田保幸「高度回遊性魚類調査」（2020年）",u:"https://www.pref.wakayama.lg.jp/prefg/071001/d00220493_d/fil/koudokaiyuusei.pdf"},
bskIbaraki:{t:"茨城県「遊漁者によるひき縄釣（トローリング）について」",u:"https://www.pref.ibaraki.jp/koho/kurashi-qanda/kyoiku-bunka/yoka-recreation/hikinawa.html"},
bskShizu:{t:"静岡県「海面における遊漁のルールについて」",u:"https://www.pref.shizuoka.jp/sangyoshigoto/suisan/suisanshigen/1047550/1028113.html"}
});
Object.assign(FIGS,{
"bsk-body":()=>figKeysK("バショウカジキの体（見分けのポイント）",{kind:"sailfish",label:"番号付きのバショウカジキの図",marks:[[1,60,117,40,214],[2,250,0,200,-14],[3,280,205,330,226],[4,300,112,380,214],[5,566,50,540,-14]]},
["<b>長い吻</b>。マカジキ・メカジキほどは長くない（Wikipedia）","<b>帆のような第1背びれ</b>。黒い斑点が並ぶ（ぼうず・Wikipedia英語）","<b>腹びれがひも状でとても長い</b>。吻とほぼ同じ長さ（Wikipedia）","<b>体は平たく細長い</b>。体側に淡い点の列 [説]","<b>尾びれは深く二叉</b>（模式図）"],"模式図。帆はふだん畳まれ、急旋回や狩りのときに立つ（Wikipedia）[確]。"),
"bsk-compare":()=>figPair("バショウカジキとマカジキ",[["バショウカジキ","マカジキ科 バショウカジキ属",{kind:"sailfish",label:"バショウカジキの模式図"},"背びれが帆のように大きい。腹びれがとても長い。100kgを超えない"],["マカジキ","マカジキ科 マカジキ属",{kind:"marlin",label:"マカジキの模式図"},"第1背びれは前だけ高い鎌形。体側に水色の横縞"]],"区別点はぼうずコンニャク・Wikipedia・釣り百科による。形は模式図。"),
"bsk-speed":()=>figBarsH("「最速の魚」の速さを見直す",[["昔の言い伝え（54ノット）",100,"var(--ochre)"],["筋肉の収縮から：最速の値",41,"var(--sea)"],["筋肉の収縮から：平均",30,"var(--sea)"],["イワシを襲うときの最大",29.5,"var(--r2)"],["発信機で追った最高",8,"var(--r2)"]],"km/h","言い伝えは釣り百科、収縮とイワシは Svendsen et al.（2016）、発信機は Wikipedia。"),
"bsk-egg":()=>figBarsH("1回の産卵で産む卵の数（台湾東部）",[["最少",20,"var(--r2)"],["平均",130,"var(--sea)"],["最多",248,"var(--r3)"]],"万粒","Chiang et al.（2006）。雌18尾。産卵は約2〜4日おきと推定。"),
"bsk-season":()=>figGantt("バショウカジキの一年",[["産卵（フィリピン東方）",[[4,8,"var(--r3)"]]],["日本近海に来遊",[[7,11,"var(--sea)"]]],["鹿児島の好期",[[8,11]]],["旬（市場）",[[9,11,"var(--r2)"]]]],"産卵は Wikipedia・釣り百科、来遊はぼうず（夏〜秋）、好期は釣り百科（8月中旬〜11月初旬）、旬はぼうず。"),
"bsk-life":()=>figLifeG("バショウカジキの一生",[["卵","フィリピン東方の暖かい海","直径約1.1mm","1回に平均130万粒"],["幼魚","第1・第2背びれがつながる","—","育つと背びれが分かれる"],["若魚〜成魚","黒潮・対馬暖流に乗る","〜3.3m","夏〜秋に日本近海へ"],["成魚","沿岸寄りを回遊","最大100kg","13歳の報告"]])
});
FISH.push({
id:"bashoukajiki",name:"バショウカジキ",kana:"ばしょうかじき 芭蕉梶木 バショウ アキタロウ 秋太郎 バレン ビョウブサシ ミノカジキ スギヤマ バンバ ハイオ ゲンバ カンヌシ サス Sailfish Indo-Pacific sailfish",
sci:"Istiophorus platypterus",author:"(Shaw, 1792)",
en:"Indo-Pacific sailfish",family:"マカジキ科 バショウカジキ属",
base:"本州中部の黒潮沿い（相模湾・伊豆・紀伊半島）。主な釣り場は鹿児島・沖縄",
hero:{kind:"sailfish"},heroCap:"帆のような背びれと、ひものように長い腹びれ",
rating:[1,1,1,1,1,2,3,3,3,2,1,1],spawn:[4,5,6,7,8],
lead:"帆のような背びれを持つカジキ。カジキの中で最も岸に近づく。最速の魚と言われてきたが、近年の研究で見直された。",
profileSrc:["bskFb","bskWikiJa","bskBouz","bskHyakka"],
profile:[
["和名","バショウカジキ [確]"],
["学名","<i>Istiophorus platypterus</i> [確]"],
["英名","Indo-Pacific sailfish [確]"],
["分類","マカジキ科 バショウカジキ属 [確]"],
["大きさ","ふつう全長2.7m。最大は尾叉長3.48m・100.2kg [確]"],
["寿命","13歳の報告 [確]"],
["産卵期","熱帯で周年。日本近海の群れは4〜8月 [確]"],
["主な釣り方","トローリング・キャスティング・フライ [確]"]
],
sections:[
{h:"分類と名前",html:`
<p>マカジキ科バショウカジキ属の魚 [確]。</p>
<p><b>科名。</b>バショウカジキ科と書く資料もある [確]。</p>
<p><b>大西洋。</b>ニシバショウカジキを別種とする説がある [説]。</p>
<p><b>由来。</b>背びれを芭蕉の葉に見立てた。東京の呼び名 [確]。</p>
<p><b>英名。</b>Sailfish。帆の魚の意味 [確]。</p>
<p><b>地方名。</b>鹿児島でアキタロウ、北陸でバレン [確]。</p>
<p class="note">富山・石川ではビョウブサシ、神奈川ではミノカジキ [確]。</p>`,src:["bskWikiJa","bskBouz"]},
{h:"形態と見分け方",html:`
<figure class="fig" data-fig="bsk-body"></figure>
<p><b>背びれ。</b>第1背びれが帆のように大きい [確]。</p>
<p><b>腹びれ。</b>ひも状で、吻とほぼ同じ長さ [確]。</p>
<p><b>体形。</b>他のカジキより平たく細長い [確]。</p>
<p><b>吻。</b>長いがマカジキほどではない [確]。</p>
<p><b>うろこ。</b>小さく細長い [確]。</p>
<figure class="fig" data-fig="bsk-compare"></figure>
<p><b>マカジキ。</b>背びれは前だけ高く、帆にならない [確]。</p>
<p class="note">興奮すると帆が濃い青に光るとされる [説]。</p>`,src:["bskWikiJa","bskBouz","bskHyakka"]},
{h:"分布と生息環境",html:`
<p><b>範囲。</b>インド・太平洋の熱帯〜温帯 [確]。</p>
<p><b>地中海。</b>スエズ運河を通って入った [確]。</p>
<p><b>日本。</b>東北以南。北海道南部ではまれ [確]。</p>
<p><b>日本海。</b>秋に対馬暖流に乗って来る [確]。</p>
<p><b>水深。</b>0〜200m。水温躍層より上が中心 [確]。</p>
<p><b>沿岸。</b>岸や島の近くで最も多い [確]。</p>
<p class="note">体温を海水より高く保つ血管網を持つとされる [説]。</p>`,src:["bskFb","bskWikiJa","bskHyakka"]},
{h:"生活史",html:`
<p><b>産卵場。</b>日本近海の群れはフィリピン東方 [確]。</p>
<p><b>産卵期。</b>4〜8月。熱帯では周年 [確]。</p>
<p><b>産み方。</b>雄2〜3尾が雌1尾を追うことがある [確]。</p>
<p><b>回数。</b>台湾東部では約2〜4日おきに産む [確]。</p>
<figure class="fig" data-fig="bsk-egg"></figure>
<p><b>卵。</b>1回に平均130万粒。直径約1.1mm [確]。</p>
<p><b>幼魚。</b>第1・第2背びれがつながっている [確]。</p>
<figure class="fig" data-fig="bsk-life"></figure>
<p class="note">日本近海での年齢と成長の研究は確認できず（要確認）。</p>`,src:["bskWikiJa","bskHyakka","bskFb","bskChiang"]},
{h:"食性と行動",html:`
<p><b>食べ物。</b>イワシ・アジ・カツオなどの魚とイカ [確]。</p>
<p><b>栄養段階。</b>4.5。外洋の上位の捕食者 [確]。</p>
<p><b>狩り。</b>吻で群れを払い、1尾を軽く叩く [確]。</p>
<p><b>成功率。</b>払いで直接捕るのは約1割、叩きは約3割 [確]。</p>
<p><b>帆。</b>狩りの間は帆と腹びれを広げる [確]。</p>
<p><b>群れ。</b>単独か数尾。大きさごとに群れる [確]。</p>
<figure class="fig" data-fig="bsk-season"></figure>
<p class="note">観察例はメキシコ沖のイワシ狩り。日本近海は要確認。</p>`,src:["bskWikiJa","bskFb","bskDomen","bskHyakka"]}
],
calSrc:["bskHyakka","bskBouz","bskWikiJa"],
calendar:{rows:[
["1","南の海","外洋","大型","×","—"],
["2","南の海","外洋","大型","×","—"],
["3","南の海","外洋","大型","×","—"],
["4","産卵期入り（南方）","外洋","大型","×","—"],
["5","北上","黒潮沿い","大型","△","トローリング（沖縄）"],
["6","北上","黒潮沿い","中〜大型","○","トローリング・キャスティング"],
["7","来遊","黒潮沿い・沿岸寄り","中〜大型","◎","トローリング・キャスティング"],
["8","来遊","黒潮沿い・沿岸寄り","中〜大型","◎","トローリング・キャスティング・フライ"],
["9","来遊","沿岸寄り・岬周り","中〜大型","◎","トローリング・キャスティング"],
["10","南下","沿岸寄り","中〜大型","○","トローリング"],
["11","南下","外洋","中〜大型","△","トローリング（鹿児島）"],
["12","南の海","外洋","大型","×","—"]],
note:"夏〜秋に日本近海に来る（ぼうず）[確]。鹿児島は8月中旬〜11月初旬（釣り百科）[確]。本州中部の月ごとの評価は経験則 [経]。"},
tactics:[
["ルアートローリング","7〜10月","黒潮沿いの潮目・岬周り","日中","表層","IGFA 20〜50lbクラス・レバードラグ（要確認）","カジキ用ヘッド付きルアー","県の承認が要る所が多い。大会参加が基本（要確認）"],
["キャスティング","7〜10月","潮目・ナブラ","日中","表層","シイラ・マグロ用タックル流用。PE4〜6号 [経]","ペンシルベイト","ティーザーで寄せて横に投げる。リーダー60lb2m＋130lb1m [確]"],
["フライ","7〜10月","潮目","日中","表層","#12〜14・9フィート","大型で軽いポッパー・ストリーマー","ティーザーで寄せて打ち込む [確]"],
["泳がせ（活き餌）","8〜10月","潮目・パヤオ","日中","表層〜中層","カジキ用トローリングタックル","活きムロアジ・カツオ（要確認）","食わせてから送り込む [経]"],
["ジギング","—","—","—","—","—","—","狙って釣る釣りとしては一般的でない（要確認）"],
["投げ・堤防","—","—","—","—","—","—","岸からはまず狙えない [経]"]],
tacticsNote:"130lbの先糸は吻でのすれを防ぐため [確]。ドラグはライン強度の約1/4〜1/3が目安 [経]。何度も跳ねるので、ラインを張りすぎない [経]。取り込みは吻を手袋でつかむ。漁師は吻を持って頭を叩き締める [確]。吻と暴れる尾が危険。魚の前に立たない [経]。リリースは水中で泳がせてから [経]。ライフジャケット必須 [経]。",
logic:[
{q:"「時速100kmを超える最速の魚」",v:"否定的",c:"s",a:"筋肉の収縮からの推定は最大でも約41km/h。",src:["bskSvend","bskHyakka"]},
{q:"「吻で叩いて弱らせて食う」",v:"裏付けあり",c:"k",a:"払いと叩きの2通りを撮影。払いは群れを傷つける。",src:["bskDomen"]},
{q:"「帆で群れを追い込む」",v:"一部あり",c:"s",a:"狩りで帆を立てる。働きは姿勢の安定とする仮説。",src:["bskDomen"]},
{q:"「秋に多い（アキタロウ）」",v:"一部あり",c:"s",a:"鹿児島は8〜11月が好期。名も秋の多さから。",src:["bskHyakka","bskWikiJa"]},
{q:"「カジキの中で最も岸に寄る」",v:"裏付けあり",c:"k",a:"岸や島の近くで最も密度が高い。",src:["bskFb","bskWikiJa"]}],
fishery:`
<p><b>漁法。</b>はえ縄・定置網・突きん棒 [確]。</p>
<p><b>混獲。</b>多くはマグロはえ縄の混獲 [確]。</p>
<p><b>産地。</b>鹿児島・長崎・山口・島根 [確]。</p>
<p><b>本州中部。</b>和歌山の水揚げは例年ごくわずか（2020年）[確]。</p>
<p><b>値段。</b>入荷が少なく、カジキ類で最も安い [確]。</p>
<p><b>資源。</b>中西部太平洋の正式な資源評価は確認できず（要確認）。</p>
<p><b>評価。</b>IUCNは危急種（VU、2021年）[確]。</p>
<p><b>遊漁の引縄。</b>静岡は委員会の承認が要り、催しに限る [確]。</p>
<p><b>茨城。</b>承認された大会の参加者だけ。採るのはカジキ類のみ [確]。</p>
<p><b>他県。</b>漁業調整規則で禁止・承認制が多い（要確認）。</p>
<p><b>持ち帰り。</b>全国一律の上限は確認できず（要確認）。</p>
<p class="note">クロマグロが掛かったら放流や報告の決まりあり（要確認）。</p>`,
fisherySrc:["bskFb","bskBouz","bskWaka","bskShizu","bskIbaraki","kmgMie"],
food:`
<p><b>身。</b>赤身。筋が多く脂は少ない [確]。</p>
<p><b>味。</b>淡泊だがうまみがある [確]。</p>
<p><b>旬。</b>秋。秋の腹の刺身は脂が乗る [確]。</p>
<p><b>部位。</b>頭に近い方が脂があり食べやすい [確]。</p>
<p><b>料理。</b>刺身・フライ・ムニエル・唐揚げ・塩焼き [確]。</p>
<p><b>鮮度。</b>締め方で大きく変わる [確]。</p>
<p><b>水銀。</b>厚労省の妊婦の注意一覧に名はない [確]。</p>
<p class="note">一覧にないことは安全の保証ではない（要確認）。</p>`,
foodSrc:["bskBouz","bskHyakka","bskWikiJa","khAichiHg"],
stories:[
{h:"最速伝説の見直し",b:"時速100km超と言われ、ギネスにも載った。",f:"筋肉の収縮からの推定は最大約41km/h。",src:["bskHyakka","bskSvend"],c:"確"},
{h:"吻は剣ではなくムチ",b:"イワシの群れを吻で払い、うろこをはがす。",f:"払いで直接捕れるのは約1割だけ。",src:["bskDomen"],c:"確"},
{h:"2日おきに100万粒",b:"雌は産卵期に約2〜4日おきに産む。",f:"1回で最大248万粒の推定がある。",src:["bskChiang"],c:"確"},
{h:"幻の部位「やばた」",b:"背びれの下の筋肉をやばたと呼ぶ。",f:"特にうまいとされる。",src:["bskBouz"],c:"確"},
{h:"飼育84日の世界記録",b:"カジキの飼育はとても難しい。",f:"アクアマリンふくしまが2022年に84日の記録を作った。",src:["bskWikiJa"],c:"確"},
{h:"屏風を立てた魚",b:"富山・石川ではビョウブサシと呼ぶ。",f:"広げた背びれを屏風に見立てた [説]。",src:["bskWikiJa"],c:"説"}],
mysteries:[
"本当の最高速度は分かっていない",
"帆の働き（体温調節説など）は確かめられていない",
"日本近海の年齢・成長の研究は確認できず",
"中西部太平洋の資源の状態は要確認",
"日本近海に来る群れの回遊経路は知見乏しい"],
mysterySrc:["bskSvend","bskDomen","bskWikiJa"],
allSrc:["bskFb","bskBouz","bskHyakka","bskWikiJa","bskSvend","bskDomen","bskChiang","bskWaka","bskIbaraki","bskShizu","kmgMie","khAichiHg"]
});
