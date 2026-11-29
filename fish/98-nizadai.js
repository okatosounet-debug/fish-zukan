DRAW.nizadai=function(o){const y=o.type==="yg",c="nz"+(++gid),P=["#6b5a44","#d8ccb4"];const B=y?"M40,120 C50,60 130,30 230,30 C340,30 420,70 462,108 L480,114 L480,128 L462,134 C420,172 340,212 230,212 C130,212 50,180 40,124 Z":"M40,120 C50,70 120,38 230,36 C340,34 420,72 462,108 L480,114 L480,128 L462,134 C420,170 340,204 230,204 C120,204 50,170 40,124 Z",F=`fill="${P[0]}" fill-opacity=".55" stroke="var(--fish-line)" stroke-width="1"`;let s=`<defs><linearGradient id="${c}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P[0]}"/><stop offset=".65" stop-color="${P[0]}"/><stop offset="1" stop-color="${P[1]}"/></linearGradient><clipPath id="${c}c"><path d="${B}"/></clipPath></defs><path ${F} d="M140,${y?36:42} L150,${y?22:28} L450,90 L462,106 Z"/><path ${F} d="M200,${y?208:200} L208,${y?222:214} L450,146 L460,136 Z"/><path fill="${y?"#f4f1e8":P[0]}" fill-opacity="${y?1:.6}" stroke="var(--fish-line)" stroke-width="1" d="M476,114 C506,96 540,74 572,62 C560,96 556,110 554,121 C556,132 560,146 572,180 C540,168 506,146 476,128 Z"/><path d="${B}" fill="url(#${c})" stroke="var(--fish-line)" stroke-width="1.2"/><g clip-path="url(#${c}c)">`;for(let x=120;x<460;x+=22)for(let v=50;v<200;v+=18)s+=`<circle cx="${x+(v/18%2)*11}" cy="${v}" r="1.2" fill="#3e3326" opacity=".35"/>`;s+=`</g>`;for(let k=0;k<4;k++)s+=`<ellipse cx="${414+k*17}" cy="121" rx="6" ry="4.5" fill="#15110c"/>`;s+=`<path ${F} d="M126,128 C146,116 172,118 182,126 C172,136 146,140 126,132 Z"/><path d="M116,72 C100,100 100,144 118,170" fill="none" stroke="var(--fish-line)" opacity=".6"/><path d="M40,120 L30,118 L30,126 L40,124 Z" fill="#e8dcc6" stroke="var(--fish-line)" stroke-width="1"/><circle cx="88" cy="98" r="8" fill="var(--eye)" stroke="var(--fish-line)"/><circle cx="87" cy="98" r="3.8" fill="#13212b"/>`;(o.marks||[]).forEach(m=>{s+=mark(m);});return `<svg viewBox="${o.vbK||"16 14 568 214"}" role="img" aria-label="${o.label||"ニザダイのイラスト"}">${s}</svg>`;};
PLANNED.push(["ヒラソウダ","サバ科"],["マルソウダ","サバ科"],["シマイサキ","シマイサキ科"],["コブダイ","ベラ科"],["ネンブツダイ","テンジクダイ科"],["マトウダイ","マトウダイ科"],["ウロハゼ","ハゼ科"],["アブラハヤ","コイ科","keiryu"],["タモロコ","コイ科","kawa"],["ヌマムツ","コイ科","kawa"]);
Object.assign(SRC,{
nzdBouz:{t:"市場魚貝類図鑑（ぼうずコンニャク）「ニザダイ」",u:"https://www.zukan-bouz.com/syu/%E3%83%8B%E3%82%B6%E3%83%80%E3%82%A4"},
nzdHonda:{t:"Honda釣り倶楽部 魚図鑑 ニザダイ",u:"https://www.honda.co.jp/fishing/picture-book/nizadai/"},
nzdNgsk:{t:"長崎県 藻場関係資料 資料集2「長崎県沿岸でみられる主な植食性動物（魚類）」",u:"https://www.pref.nagasaki.jp/shared/uploads/2018/12/1545898352.pdf"},
nzdTksm:{t:"竹内章（2007）ニザダイ、ブダイによるサガラメの食害についての一考．徳島水研だより 61",u:"https://www.pref.tokushima.lg.jp/file/attachment/178132.pdf"},
nzdKngw:{t:"蓑宮敦（2022）藻場の再生を目的とした植食性魚類の簡易駆除手法の検討．令和3年度相模湾の漁場環境再生試験報告書（神奈川県水産技術センター）",u:"https://www.pref.kanagawa.jp/documents/95322/5098suigi04.pdf"},
nzdNaka:{t:"中山恭彦・新井章吾（1999）南伊豆・中木における藻食性魚類3種によるカジメの採食．藻類 47:105-112",u:"http://sourui.org/publications/sorui/list/Sourui_PDF/Sourui-47-02-105.pdf"},
nzdKado:{t:"Kadota T, Noda T（2026）Identity of herbivorous fishes preventing the restoration of Sargassum beds in Nagasaki Prefecture．Fisheries Science 92(5):1015-1027",u:"https://link.springer.com/article/10.1007/s12562-026-02010-8"},
nzdVerg:{t:"Vergés A ほか（2022）Differences in fish herbivory among tropical and temperate seaweeds ... tropicalisation of temperate reefs．Scientific Reports 12:21202",u:"https://www.nature.com/articles/s41598-022-24666-9"},
nzdFuji:{t:"Fujita H, Ohnaka T（2025）First description of life stages of Anilocra prionuri．Zoological Studies 64:15",u:"https://zoolstud.sinica.edu.tw/Journals/64/64-15.pdf"},
nzdFb:{t:"FishBase Prionurus scalprum（Scalpel sawtail）",u:"https://fishbase.se/summary/9231"}
});
Object.assign(FIGS,{
"nzd-body":()=>figKeysK("ニザダイの体（見分けのポイント）",{kind:"nizadai",vbK:"0 0 600 240",label:"番号付きのニザダイの図",marks:[[1,32,122,30,30],[2,440,121,430,226],[3,540,121,580,226],[4,88,98,130,14],[5,260,140,250,226]]},
["<b>突き出た口</b>：小さく前へ出る（Honda）","<b>尾の前の黒い骨板</b>：4〜5個並ぶ（長崎県）","<b>尾びれ</b>：若魚は白い（Honda）","<b>高い体</b>：平たく、体高が高い（ぼうずコンニャク）","<b>ざらざらの肌</b>：サメ肌状の細かい鱗（ぼうずコンニャク）"],"模式図。体は茶褐色で腹は淡い（長崎県）。"),
"nzd-compare":()=>figPair("ニザダイと似た魚",[["ニザダイ成魚","ニザダイ科 ニザダイ属",{kind:"nizadai",label:"ニザダイ成魚の模式図"},"茶褐色。尾の前に黒い骨板"],["ニザダイ若魚","ニザダイ科 ニザダイ属",{kind:"nizadai",type:"yg",label:"ニザダイ若魚の模式図"},"体高がより高く、尾びれが白い"],["メジナ","メジナ科 メジナ属",{kind:"mejina",label:"メジナの模式図"},"骨板がない。磯の同じ場所で釣れる"]],"ニザダイの特徴はHonda・長崎県。メジナとの違いは骨板の有無（模式図）。"),
"nzd-share":()=>figBarsH("植食魚の中でニザダイが占めた割合",[["高知・サンゴの多い2地点",71,"var(--ochre)"],["高知・カジメ藻場の2地点",47,"var(--sea)"],["長崎・三重地区",9.5,"var(--r2)"]],"%","高知はVergés ほか（2022）、長崎はKadota・Noda（2026）。数は多いが、海藻をかじる回数はわずか。"),
"nzd-bite":()=>figBarsH("カジメに残る食べ跡の大きさ（最大径）",[["ブダイ",5,"var(--r2)"],["アイゴ",2.2,"var(--ochre)"],["ニザダイ",0.5,"var(--sea)"]],"cm","中山・新井（1999）、南伊豆・中木。ニザダイの跡は0.2〜0.5cmの連続したギザギザ。"),
"nzd-season":()=>figGantt("ニザダイの一年",[["釣期",[[5,10]]],["産卵期（春）",[[3,5,"var(--r2)"]]],["旬（晩春〜夏）",[[5,8,"var(--ochre)"]]],["臭みが出にくい冬",[[12,12,"var(--sea)"],[1,2,"var(--sea)"]]]],"釣期はHonda。産卵期は「春」とする資料からの目安 [説]。旬と冬の味はぼうずコンニャク・徳島水研。")
});
FISH.push({
id:"nizadai",name:"ニザダイ",kana:"にざだい 仁座鯛 サンノジ さんのじ サンノジダイ ニザ クロハゲ ゼニハゲ ハゲ カッパ コメジロ クロギマ ウシ サンタ",
sci:"Prionurus scalprum",author:"Valenciennes, 1835",
en:"Scalpel sawtail",family:"ニザダイ科 ニザダイ属",
base:"本州中部の太平洋側の岩礁（伊豆・相模湾・紀伊）。食性の数字は南伊豆・高知・長崎",
hero:{kind:"nizadai"},heroCap:"尾の前に黒い骨板。磯ではサンノジと呼ぶ",
rating:[1,1,1,1,2,2,2,2,2,2,1,1],spawn:[3,4,5],
lead:"磯のメジナ釣りでよく掛かる、強烈に引く外道。尾の前に刃のような骨板が並ぶ。藻場で最も数の多い草食魚なのに、大きな海藻はほとんど食べないことがわかってきた。",
profileSrc:["nzdBouz","nzdHonda","nzdFb"],
profile:[
["和名","ニザダイ（通称サンノジ）[確]"],
["学名","<i>Prionurus scalprum</i> Valenciennes, 1835 [確]"],
["英名","Scalpel sawtail [確]"],
["分類","ニザダイ科 ニザダイ属 [確]"],
["大きさ","成魚約40cm、最大約50cm [確]"],
["寿命","知見乏しい（要確認）"],
["旬","晩春〜夏。冬もよい [確]"],
["主な釣り方","磯のウキ釣りの外道 [確]"],
["注意","尾の骨板は鋭い [確]"]
],
sections:[
{h:"分類と名前",html:`
<p>ニザダイ科ニザダイ属 [確]。熱帯のハギ類（ナンヨウハギなど）の仲間 [確]。</p>
<p><b>サンノジ。</b>尾の骨板が「三」の字に見えるから [確]。実は4〜5個のことも [確]。</p>
<p><b>ニザ。</b>「新背（にいせ）」が変わった、青二才の鯛という説 [説]。</p>
<p><b>地方名。</b>クロハゲ・カッパ・ウシなど、とても多い [確]。</p>
<p class="note">標準和名より「サンノジ」の方が通じる [確]。</p>`,src:["nzdBouz","nzdNgsk"]},
{h:"形態と見分け方",html:`
<figure class="fig" data-fig="nzd-body"></figure>
<p><b>体。</b>体高が高く平たい。肌はサメ肌のようにざらつく [確]。</p>
<p><b>骨板。</b>尾の付け根に黒い骨板が並ぶ [確]。後ろ3〜4個は竜骨状に出る [確]。</p>
<p><b>歯。</b>7つに分かれた鋸のような歯が1列 [確]。</p>
<p><b>若魚。</b>体高がより高く、尾びれが白い [確]。</p>
<figure class="fig" data-fig="nzd-compare"></figure>
<p class="note">FishBaseは体の前方に毒腺があるとする [説]。国内での被害記録は未確認（要確認）。</p>`,src:["nzdHonda","nzdNgsk","nzdBouz","nzdFb"]},
{h:"分布と生息環境",html:`
<p><b>国内。</b>宮城県以南の沿岸 [確]。青森の日本海側や佐渡の記録もある [確]。</p>
<p><b>海外。</b>朝鮮半島南岸・台湾・香港 [確]。</p>
<p><b>北へ。</b>昔は相模湾以南に多かった。今は東北でも見る [確]。</p>
<p><b>すみか。</b>浅い岩礁 [確]。成魚は水深5〜10m前後で群れる [確]。</p>
<p><b>群れ。</b>水深10〜30mで数十〜数百の群れとする資料もある [確]。</p>
<p><b>若魚。</b>浅場に1尾でいることが多い [確]。</p>
<p class="note">高知では藻場に小型（5〜15cm）、サンゴの多い所に大型（15〜30cm）が多かった [確]。</p>`,src:["nzdHonda","nzdBouz","nzdNgsk","nzdVerg"]},
{h:"生活史",html:`
<p><b>産卵期。</b>春とされる [説]。ばらばらに浮く卵を産む [確]。</p>
<p><b>産卵場。</b>場所や時刻の記録は見つからなかった（要確認）。</p>
<p><b>成長。</b>年齢と成長の研究は見つからなかった（要確認）。</p>
<p><b>寄生虫。</b>天草で釣った30cmの1尾に、ウオノエの仲間11匹がいた [確]。</p>
<figure class="fig" data-fig="nzd-season"></figure>
<p class="note">IUCNは「情報不足」[確]。生活史の基礎データが足りない。</p>`,src:["nzdNgsk","nzdBouz","nzdFuji","nzdFb"]},
{h:"食性と行動",html:`
<p><b>食べ物。</b>石灰藻などの海藻が主 [確]。ゴカイ類や甲殻類も食べる [確]。</p>
<p><b>食べ方。</b>海底をはうようについばむ [確]。マクサなど小さな海藻をむしる [確]。</p>
<p><b>カジメは少し。</b>南伊豆の標識カジメ12本に、ニザダイの跡はなかった [確]。</p>
<figure class="fig" data-fig="nzd-bite"></figure>
<p><b>長崎。</b>ホンダワラへの1,801回のかじりのうち、ニザダイは0回 [確]。</p>
<p><b>高知。</b>植食魚で一番多いが、かじる姿は4本の動画だけ [確]。</p>
<figure class="fig" data-fig="nzd-share"></figure>
<p><b>例外。</b>徳島では13尾の群れがサガラメの葉をつつき、食べ尽くした [確]。</p>
<p class="note">海藻の芽を食べて藻場の回復を妨げるかは要確認 [説]。</p>`,src:["nzdHonda","nzdNgsk","nzdNaka","nzdKado","nzdVerg","nzdTksm"]}
],
calSrc:["nzdHonda","nzdBouz","nzdTksm"],
calendar:{rows:[
["1","低水温","岩礁","中〜大","△","—"],
["2","低水温","岩礁","中〜大","△","—"],
["3","産卵期か","岩礁","中〜大","△","ウキ釣り"],
["4","産卵期か","岩礁","中〜大","△","ウキ釣り"],
["5","活動期・旬","浅い岩礁","中〜大","○","ウキ釣り"],
["6","活動期・旬","浅い岩礁","中〜大","○","ウキ釣り・船"],
["7","活動期・旬","浅い岩礁","中〜大","○","ウキ釣り・船"],
["8","活動期・旬","浅い岩礁","中〜大","○","ウキ釣り・船"],
["9","活動期","浅い岩礁","中〜大","○","ウキ釣り"],
["10","活動期","岩礁","中〜大","○","ウキ釣り"],
["11","水温低下","岩礁","中〜大","△","ウキ釣り"],
["12","水温低下","岩礁","中〜大","△","—"]],
note:"釣期5〜10月はHonda [確]。産卵期は「春」からの目安 [説]。評価は経験則 [経]。"},
tactics:[
["磯のウキ釣り","5〜10月","サラシのある磯・岩礁","日中","中層〜底近く","磯竿＋ウキ＋太めのハリス","オキアミ","メジナの外道。掛けたら根から離す [経]"],
["堤防のフカセ","6〜10月","外洋に面した堤防","日中","中層","磯竿＋ウキ","オキアミ","群れが入ると連発する [経]"],
["船の外道","6〜9月","岩礁","日中","中層","イサキ仕掛け","オキアミ","イサキ釣りで掛かる [確]"],
["足元の探り","7〜10月","堤防の際・テトラ","日中","底近く","胴突き","ゴカイ類","エサは多毛類も食う [説]"]],
tacticsNote:"磯とイサキ釣りの外道であることはHonda・ぼうずコンニャク [確]。仕掛けとエサの細部は一般的な磯釣り [経]。尾の骨板で手を切らないよう注意 [経]。",
logic:[
{q:"「サンノジは海藻を食い荒らす」",v:"一部あり",c:"s",a:"南伊豆と長崎ではカジメやホンダワラをほぼ食べない。徳島では群れでサガラメを食べた例がある。",src:["nzdNaka","nzdKado","nzdTksm"]},
{q:"「サンノジが来るとメジナが釣れない」",v:"経験則のみ",c:"e",a:"磯でよく聞く話。研究で確かめた例は未確認。",src:[]},
{q:"「冬のサンノジはうまい」",v:"一部あり",c:"s",a:"冬は臭みが抜けるとされる。成分を調べた研究は未確認。",src:["nzdTksm","nzdBouz"]},
{q:"「臭いのは内臓のせい」",v:"一部あり",c:"s",a:"内臓が大きく臭みが出やすいとする図鑑はある。原因物質の研究は未確認。",src:["nzdBouz","nzdHonda"]},
{q:"「尾で手を切る」",v:"裏付けあり",c:"k",a:"尾の付け根に骨板と竜骨状の突起がある。",src:["nzdNgsk","nzdHonda"]}],
fishery:`
<p><b>獲り方。</b>主に定置網。刺し網でまとまることも [確]。</p>
<p><b>徳島。</b>小型定置網でアイゴ・ブダイと一緒に獲れる [確]。</p>
<p><b>値段。</b>入荷は少なく安い。未利用魚のように扱われる [確]。</p>
<p><b>駆除の試み。</b>小田原の籠網283回で、獲れたのは2尾 [確]。</p>
<p class="note">国の資源評価は見つからなかった（要確認）。IUCNは情報不足 [確]。</p>`,
fisherySrc:["nzdBouz","nzdTksm","nzdKngw","nzdFb"],
food:`
<p><b>旬。</b>晩春〜夏。晩秋〜冬にもよいものがある [確]。</p>
<p><b>下ごしらえ。</b>すぐに内臓を取り、血を抜く [確]。臭みがほぼ消える [確]。</p>
<p><b>身。</b>透明感のある白身。骨からよいだしが出る [確]。</p>
<p><b>料理。</b>刺身・洗い・煮つけ・唐揚げ・トマト煮込み [確]。</p>
<p><b>郷土の味。</b>徳島の「焼き切れ」、高知・徳島の酢みそ [確]。</p>
<p class="note">野締めは臭みが強くなりやすい [確]。</p>`,
foodSrc:["nzdBouz","nzdHonda","nzdTksm"],
stories:[
{h:"1,801回かじって0回",b:"長崎でホンダワラを置いて撮影。1,801回のかじりに、ニザダイは1回もなかった。",f:"すぐそばを泳いでいたのに。",src:["nzdKado"],c:"確"},
{h:"一番多いのに食べない",b:"高知では植食魚の47〜71%がニザダイ。かじる姿は4本の動画だけ。",f:"「藻場の犯人」は濡れ衣の面も。",src:["nzdVerg"],c:"確"},
{h:"食べ跡はギザギザ",b:"ブダイの跡は最大5cmの三日月。ニザダイは0.2〜0.5cmの連続したギザギザ。",f:"跡を見れば犯人がわかる。",src:["nzdNaka"],c:"確"},
{h:"三の字は四か五",b:"名前は骨板の「三」から。でも実際は4〜5個が多い。",f:"釣ったら数えてみよう。",src:["nzdBouz","nzdNgsk"],c:"確"},
{h:"歯は7本の櫛",b:"1本の歯の先が7つに分かれ、のこぎりのように並ぶ。",f:"岩の表面の藻をこそげ取る道具。",src:["nzdNgsk"],c:"確"},
{h:"寄生虫の常連",b:"ウオノエの仲間の宿主として、記録が最も多い魚。1尾に11匹の例も。",f:"体の表面に付いた虫に驚かないで。",src:["nzdFuji"],c:"確"}],
mysteries:[
"産卵期・産卵場・時刻は知見乏しい [確]",
"年齢と成長、寿命は知見乏しい [確]",
"海藻の芽を食べて藻場の回復を妨げるかは要確認 [説]",
"臭みの原因と季節の差は要確認 [説]",
"東北へ広がった原因が水温かは要確認 [説]"],
mysterySrc:["nzdBouz","nzdKado","nzdVerg"],
allSrc:["nzdBouz","nzdHonda","nzdNgsk","nzdTksm","nzdKngw","nzdNaka","nzdKado","nzdVerg","nzdFuji","nzdFb"]
});
