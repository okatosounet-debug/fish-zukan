DRAW.sabihaze=o=>{let s=DRAW.haze(Object.assign({},o,{marks:[],label:o.label||"サビハゼのイラスト"})).replace('stop-color="var(--sand-back)"','stop-color="#86654a"').replace('stop-color="var(--sand)"','stop-color="#c2a47c"').replace(/opacity="\.22"/g,'opacity=".5"').replace(/<ellipse cx="219"[^>]*\/>/,"");let b="";for(let x=40;x<=112;x+=8){const y=139+(x-36)*.3;b+=`<path d="M${x},${y.toFixed(1)} l-3,10" stroke="var(--fish-line)" stroke-width="2.8" stroke-linecap="round"/><path d="M${x},${y.toFixed(1)} l-3,10" stroke="#f6f1e4" stroke-width="1.4" stroke-linecap="round"/>`;}return s.replace("</svg>",b+(o.marks||[]).map(mark).join("")+"</svg>");};
Object.assign(SRC,{
sbhHur:{t:"Hur SW, Kim SJ, Song YB ほか（2006）Reproductive cycle of female hairychin goby Sagamia geneionema．Korean Journal of Fisheries and Aquatic Sciences 39(5):404-409",u:"https://koreascience.kr/article/JAKO200604623655990.page"},
sbhSano97:{t:"Sano M（1997）Temporal variation in density dependence: recruitment and postrecruitment demography of a temperate zone sand goby．Journal of Experimental Marine Biology and Ecology（pp.67-84）",u:"https://doi.org/10.1016/S0022-0981(97)00019-1"},
sbhSano98:{t:"Sano M（1998）Is recruitment of the temperate sand goby, Sagamia geneionema, affected by habitat patch characteristics?．Ichthyological Research 45(1):13-18",u:"https://link.springer.com/article/10.1007/BF02678570"},
sbhFB:{t:"FishBase「Sagamia geneionema」",u:"https://www.fishbase.se/summary/Sagamia-geneionema.html"},
sbhBouz:{t:"市場魚貝類図鑑（ぼうずコンニャク）「サビハゼ」",u:"https://www.zukan-bouz.com/syu/%E3%82%B5%E3%83%93%E3%83%8F%E3%82%BC"},
sbhKamo:{t:"鶴岡市立加茂水族館 庄内浜図鑑「サビハゼ」",u:"https://kamo-kurage.jp/shonaizukan/sabihaze/"},
sbhNeo:{t:"コトバンク「サビハゼ」（小学館の図鑑NEO［新版］魚）",u:"https://kotobank.jp/word/%E3%81%95%E3%81%B3%E3%81%AF%E3%81%9C-3243126"},
sbhBepal:{t:"堀口和重（2023）東伊豆・赤沢でサビハゼを探しに潜ると…．BE-PAL",u:"https://www.bepal.net/archives/290686"},
sbhGogo:{t:"動物園&水族館に行こう！！「水族館魚図鑑 サビハゼ」",u:"https://www.gogo-zoo-aquarium.com/entry/fish/perciformes/gobiidae/sagamia/geneionema"},
sbhTtr:{t:"鳥取県 海の生き物観察ハンドブック（日本海新聞 2013年1月27日掲載を改変）",u:"https://www.pref.tottori.lg.jp/secure/1032976/handbook_marinelife5.pdf"},
sbhShm:{t:"松本洋典（2005）島根県敬川沖における魚類の出現特性．島根県水産試験場研究報告 12:79-86",u:"https://www.pref.shimane.lg.jp/industry/suisan/shinkou/suigi/publish/kenkyuhou/kenkyu12/index.data/kenkyuhou012_9.pdf"},
sbhWpE:{t:"Wikipedia英語版「Sagamia geneionema」",u:"https://en.wikipedia.org/wiki/Sagamia_geneionema"}
});
Object.assign(FIGS,{
"sbh-body":()=>figKeysK("サビハゼの体（見分けのポイント）",{kind:"sabihaze",vbK:"0 0 600 232",label:"番号付きのサビハゼの図",marks:[[1,70,154,60,212],[2,268,128,270,212],[3,580,124,566,212],[4,204,58,204,16]]},
["下あごからのどに<b>白い短いひげが多数</b>（図鑑NEO・鳥取県）","体側に<b>褐色斑が5つ並ぶ</b>（加茂水族館）","背びれ・尾びれに<b>赤褐色の縞</b>（水族館魚図鑑）","色は<b>錆のような斑</b>。砂に溶け込む（ぼうず・加茂水族館）"],"模式図。体色の個体差は大きい（水族館魚図鑑）。"),
"sbh-compare":()=>figPair("サビハゼと砂地の似た魚",[["サビハゼ","ハゼ科 サビハゼ属",{kind:"sabihaze",label:"サビハゼの模式図"},"あごに白いひげが多数。外海寄りの砂底"],["マハゼ","ハゼ科 マハゼ属",{kind:"haze",label:"マハゼの模式図"},"ひげはない。内湾・河口に多い"],["シロギス","キス科",{kind:"kisu",label:"シロギスの模式図"},"細長い銀色。同じ砂地で釣れる"]],"サビハゼは図鑑NEO・加茂水族館。ほか2種は本図鑑の各ページによる。"),
"sbh-size":()=>figBarsH("大きさの記録（cm）",[["最大の標準体長（FishBase）",7.1,"var(--sea)"],["産卵数を数えた雌（全長）",10,"var(--r3)"],["図鑑の全長（図鑑NEO）",14,"var(--ochre)"],["体長の上限（加茂水族館）",15,"var(--r1)"]],"cm","測り方（標準体長・全長）と資料で値が違う。"),
"sbh-life":()=>figGantt("一年で終わる一生",[["卵巣が育つ（韓国）",[[12,12,"var(--sea)"],[1,4,"var(--sea)"]]],["成熟・産卵（韓国）",[[2,4,"var(--r1)"]]],["稚魚の着底が終わる",[[6,7,"var(--r3)"]]],["死亡が多い時期",[[8,9,"var(--ochre)"]]],["成魚になる",[[12,12,"var(--r2)"]]]],"韓国は Hur ほか（2006）。着底・死亡・成魚は Sano（1997）。")
});
FISH.push({
id:"sabihaze",name:"サビハゼ",kana:"さびはぜ 錆沙魚 錆鯊 ヒゲハゼ Hairychin goby Hairchin goby Sagamia geneionema",
sci:"Sagamia geneionema",author:"(Hilgendorf, 1879)",
en:"Hairychin goby",family:"ハゼ科 サビハゼ属",
base:"本州中部太平洋側（相模湾・三浦半島・伊豆）の浅い砂底。繁殖の数字は韓国の研究",
hero:{kind:"sabihaze"},heroCap:"あごの白いひげと錆色の斑。砂地にまぎれる小さなハゼ",
rating:[1,1,1,1,2,3,3,3,3,2,1,1],spawn:[1,2,3,4],
lead:"相模の名を持つ、ひげのハゼ。冬に巣穴で恋をし、一年で一生を終える。",
profileSrc:["sbhBouz","sbhFB","sbhNeo","sbhKamo","sbhSano97"],
profile:[
["和名","サビハゼ（錆沙魚）[確]"],
["学名","<i>Sagamia geneionema</i> [確]"],
["英名","Hairychin goby [確]"],
["分類","ハゼ目 ハゼ科（オクスデルクス科とする説も）サビハゼ属 [確]"],
["大きさ","全長10〜15cm。資料で幅がある [確]"],
["寿命","約1年 [確]"],
["産卵期","冬〜春。韓国では2〜4月 [確]"],
["主な釣り方","キス釣りの外道 [説]"]
],
sections:[
{h:"分類と名前",html:`
<p>ハゼ科サビハゼ属 [確]。</p>
<p><b>新しい分類。</b>オクスデルクス科に置く図鑑もある [確]。</p>
<p><b>記載。</b>1879年、ヒルゲンドルフ [確]。</p>
<p><b>相模。</b>属名は相模湾から。模式標本は三崎産 [確]。</p>
<p><b>1属1種。</b>サビハゼ属はこの1種だけ [確]。</p>
<p><b>種小名。</b>「あごの糸」の意味とされる [説]。</p>
<p><b>和名。</b>錆のような斑から、とする説 [説]。</p>`,src:["sbhBouz","sbhWpE"]},
{h:"形態と見分け方",html:`
<figure class="fig" data-fig="sbh-body"></figure>
<p><b>ひげ。</b>下あごからのどに白いひげが多数 [確]。</p>
<p><b>斑。</b>体側に褐色斑が5つ並ぶ [確]。</p>
<p><b>ひれ。</b>背びれ・尾びれに赤褐色の縞 [確]。</p>
<p><b>色。</b>淡い個体から黒褐色まで差がある [確]。</p>
<figure class="fig" data-fig="sbh-compare"></figure>
<p><b>マハゼ。</b>あごにひげはない。ひげを見れば迷わない [経]。</p>
<p class="note">ひげの本数と形の詳しい記載は要確認。</p>`,src:["sbhNeo","sbhTtr","sbhKamo","sbhGogo"]},
{h:"分布と生息環境",html:`
<p><b>国内。</b>青森県〜九州の両沿岸 [確]。</p>
<p><b>国外。</b>朝鮮半島南岸と済州島 [確]。</p>
<p><b>底質。</b>浅い海の砂底・砂泥底 [確]。</p>
<p><b>内湾。</b>内湾の砂泥底にもすむ [確]。</p>
<p><b>三浦半島。</b>油壺の砂のパッチで調査された [確]。</p>
<p><b>日本海。</b>島根県敬川沖の調査で記録 [確]。</p>
<p class="note">すむ水深の範囲は知見乏しい（要確認）。</p>`,src:["sbhNeo","sbhKamo","sbhGogo","sbhSano98","sbhShm","sbhTtr"]},
{h:"生活史",html:`
<figure class="fig" data-fig="sbh-life"></figure>
<p><b>一年魚。</b>温帯にすむ年魚とされる [確]。</p>
<p><b>着底。</b>稚魚の着底は6月中旬〜7月上旬に終わる [確]。</p>
<p><b>夏の死亡。</b>8月中旬〜9月中旬の死亡が大きい [確]。</p>
<p><b>成魚。</b>生き残りは12月中旬に成魚になる [確]。</p>
<p><b>韓国。</b>卵巣は12月から育ち、4月に最大 [確]。</p>
<p><b>産卵数。</b>全長9〜10cmの雌で約1000〜1240粒 [確]。</p>
<p><b>何回も産む。</b>一季に複数回産むとされる [確]。</p>
<figure class="fig" data-fig="sbh-size"></figure>
<p class="note">日本での産卵期は1〜3月とする記述あり（要確認）[説]。</p>`,src:["sbhSano97","sbhHur","sbhWpE","sbhFB","sbhNeo","sbhKamo"]},
{h:"食性と行動",html:`
<p><b>食べ物。</b>砂の中の小さな生き物 [確]。</p>
<p><b>中身。</b>甲殻類や多毛類。主にヨコエビとも [説]。</p>
<p><b>栄養段階。</b>3.2と推定 [確]。</p>
<p><b>単独。</b>成魚は単独、幼魚は群れる [説]。</p>
<p><b>巣穴。</b>冬、雄が岩の下に巣穴を掘り縄張りを守る [確]。</p>
<p><b>ペア。</b>争いが落ち着くと雌と組み、雌が巣に産む [確]。</p>
<p class="note">ひげの役割（餌探しか求愛か）は知見乏しい。</p>`,src:["sbhNeo","sbhGogo","sbhWpE","sbhFB","sbhBepal"]}
],
calSrc:["sbhSano97","sbhHur","sbhBepal","sbhGogo"],
calendar:{rows:[
["1","産卵期（巣穴）","岩の下の砂底","大","△","—"],
["2","産卵期","岩の下の砂底","大","△","—"],
["3","産卵期","浅い砂底","大","△","—"],
["4","産卵終盤。親が減る","浅い砂底","大","△","投げ釣りの外道"],
["5","稚魚が着底","浅い砂底","稚魚","△","投げ釣りの外道"],
["6","着底の終わり","浅い砂底","稚魚〜小","○","キス釣りの外道"],
["7","幼魚が群れる","砂底","小","○","キス釣りの外道"],
["8","死亡が多い時期","砂底","小","○","キス釣りの外道"],
["9","成長","砂底","小〜中","○","キス釣りの外道"],
["10","成長","砂底","中","△","投げ釣りの外道"],
["11","成長","砂底","中","△","—"],
["12","成魚になる","砂底","中〜大","△","—"]],
note:"生活の月は三浦半島と韓国の研究 [確]。釣れる月は経験則 [経]。本州中部での季節移動は知見乏しい。"},
tactics:[
["投げ釣り（キス釣り）","6〜9月","相模湾・三浦・伊豆の砂浜と堤防","日中","底","投げ竿4m前後・ドラグ付き投げ用スピニング・PE0.8〜1.5号＋力糸・オモリ20〜25号・キス針6〜8号（要確認）","ジャリメ・アオイソメ","小型で針を深くのむ。のんだら糸を切って逃がす [経]"],
["チョイ投げ","6〜10月","堤防の際〜近くの砂地","日中","底","2〜3mのルアーロッド・ナイロン2〜3号・天秤オモリ5〜10号（要確認）","ジャリメ","ゆっくり引くとマハゼやキスと混じる [経]"],
["ハゼ釣りの外道","夏〜秋","外海寄りの砂底","日中","底","ハゼ竿・小型天秤","ジャリメ","内湾奥より外海寄りで混じりやすい [説]"],
["観察（潜水）","冬","伊豆の砂地の岩の下","日中","底","—","—","冬は巣穴を守る雄が見られる [確]"]],
tacticsNote:"狙って釣る魚ではない [説]。小さいので持ち帰らずに放すのがよい [経]。夏の砂浜は熱中症と波に注意 [経]。採捕の規制は知見乏しい。県の漁業調整規則は要確認。",
logic:[
{q:"「一年で一生を終える」",v:"支持",c:"s",a:"温帯の年魚とされ、夏の死亡で個体が入れ替わる。",src:["sbhSano97","sbhWpE"]},
{q:"「冬〜春に産卵する」",v:"支持",c:"s",a:"韓国で成熟は2〜4月。冬に巣穴の争いが観察された。",src:["sbhHur","sbhBepal"]},
{q:"「良い砂地ほど子が多く集まる」",v:"否定的",c:"s",a:"砂の広さ・粒・餌・天敵と加入量に関係はなかった。",src:["sbhSano98"]},
{q:"「混むと育ちが悪くなる」",v:"否定的",c:"s",a:"3年の調査で密度による成長の差は出なかった。",src:["sbhSano97"]},
{q:"「海が暖かくなって減った」",v:"判定保留",c:"k",a:"伊豆の一部で減ったとの観察はある。検証は知見乏しい。",src:["sbhBepal"]}],
fishery:`
<p><b>漁業。</b>漁獲の対象ではない [説]。</p>
<p><b>市場。</b>食用として認知されていない [確]。</p>
<p><b>統計。</b>漁獲統計はない（要確認）[説]。</p>
<p><b>資源の強さ。</b>回復力は高い。倍増に15か月未満 [確]。</p>
<p><b>IUCN。</b>低懸念（2020年）[確]。</p>
<p><b>伊豆。</b>大瀬崎で見られなくなったとの報告 [確]。</p>
<p class="note">減少の原因として冬の水温上昇が挙がるが推測 [説]。</p>`,
fisherySrc:["sbhBouz","sbhFB","sbhBepal"],
food:`
<p><b>扱い。</b>一般には食べられない [確]。</p>
<p><b>外道。</b>キスの外道を食べることもある [説]。</p>
<p><b>料理。</b>小さいので天ぷらや唐揚げ [経]。</p>
<p><b>下処理。</b>ぬめりを塩で落とし、頭と内臓を取る [経]。</p>
<p class="note">味の評価の資料は知見乏しい。</p>`,
foodSrc:["sbhBouz","sbhGogo"],
stories:[
{h:"相模湾の名を持つ属",b:"属名 <i>Sagamia</i> は相模湾から。",f:"模式標本は神奈川県三崎で採られた。",src:["sbhBouz"],c:"確"},
{h:"冬の巣穴の恋",b:"伊豆の海で潜った観察。",f:"雄が岩の下に巣穴を掘り、争いの後に雌と組む。",src:["sbhBepal"],c:"確"},
{h:"子の多さは砂地で決まらない",b:"油壺の8つの砂地を比べた研究。",f:"広さや餌と関係なく、着底前の群れ方が効くらしい。",src:["sbhSano98"],c:"説"},
{h:"夏の終わりに減る",b:"3年続けた密度の調査。",f:"8月中旬〜9月中旬の死亡が、成魚の数を決めた。",src:["sbhSano97"],c:"確"},
{h:"小さくても1000粒",b:"韓国の雌を数えた研究。",f:"全長9〜10cmで約1000〜1240粒を持つ。",src:["sbhHur"],c:"確"},
{h:"大瀬崎から消えた",b:"昔は伊豆で普通のハゼだった。",f:"西伊豆の大瀬崎で見られなくなったと水中写真家が報告。",src:["sbhBepal"],c:"説"}],
mysteries:[
"日本の海での産卵期と産卵場の詳細は要確認",
"すむ水深の範囲は知見乏しい",
"ひげの役割は不明",
"着底前の稚魚がどう群れるかは知見乏しい",
"伊豆で減った原因は要確認"],
mysterySrc:["sbhSano98","sbhBepal","sbhHur"],
allSrc:["sbhHur","sbhSano97","sbhSano98","sbhFB","sbhBouz","sbhKamo","sbhNeo","sbhBepal","sbhGogo","sbhTtr","sbhShm","sbhWpE"]
});
