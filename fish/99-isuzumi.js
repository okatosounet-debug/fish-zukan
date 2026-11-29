DRAW.isuzumi=function(o){const t=o.type||"isu",c="iz"+(++gid),P={isu:["#7f8a86","#dfe2da","#c9a54a"],noto:["#6c7276","#d3d6d6","#9aa0a3"]}[t]||["#7f8a86","#dfe2da","#c9a54a"];const B="M40,118 C48,82 100,58 190,56 C300,54 400,72 456,100 L476,106 L476,130 L456,136 C400,164 300,182 190,180 C100,178 48,154 40,122 Z",F=`fill="${P[0]}" fill-opacity=".55" stroke="var(--fish-line)" stroke-width="1"`,R=t==="isu"?446:420;let s=`<defs><linearGradient id="${c}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P[0]}"/><stop offset=".6" stop-color="${P[0]}"/><stop offset="1" stop-color="${P[1]}"/></linearGradient><clipPath id="${c}c"><path d="${B}"/></clipPath></defs><path ${F} d="M160,58 L176,38 L290,52 L300,56 Z"/><path ${F} d="M290,56 L300,44 L${R},70 L452,98 Z"/><path ${F} d="M310,178 L320,194 L${R},150 L450,138 Z"/><path ${F} d="M472,108 C500,92 540,76 572,70 C556,100 556,136 572,166 C540,160 500,144 472,128 Z"/><path d="${B}" fill="url(#${c})" stroke="var(--fish-line)" stroke-width="1.2"/><g clip-path="url(#${c}c)">`;if(t==="isu")for(let k=0;k<6;k++)s+=`<path d="M110,${80+k*16} C230,${76+k*16} 360,${82+k*15} 470,${100+k*6}" stroke="${P[2]}" stroke-width="1.6" fill="none" opacity=".7"/>`;s+=`</g><path ${F} d="M128,124 C148,112 176,114 186,122 C176,132 148,136 128,128 Z"/><path d="M118,74 C106,100 106,140 120,164" fill="none" stroke="var(--fish-line)" opacity=".6"/><path d="M40,118 L54,121" stroke="var(--fish-line)" stroke-width="1.6"/><circle cx="76" cy="104" r="8" fill="var(--eye)" stroke="var(--fish-line)"/><circle cx="75" cy="104" r="3.8" fill="#13212b"/>`;(o.marks||[]).forEach(m=>{s+=mark(m);});return `<svg viewBox="${o.vbK||"20 24 570 180"}" role="img" aria-label="${o.label||"イスズミのイラスト"}">${s}</svg>`;};
Object.assign(SRC,{
iszBouz:{t:"市場魚貝類図鑑（ぼうずコンニャク）「イスズミ」",u:"https://www.zukan-bouz.com/syu/%E3%82%A4%E3%82%B9%E3%82%BA%E3%83%9F"},
iszBouzN:{t:"市場魚貝類図鑑（ぼうずコンニャク）「ノトイスズミ」",u:"https://www.zukan-bouz.com/syu/%E3%83%8E%E3%83%88%E3%82%A4%E3%82%B9%E3%82%BA%E3%83%9F"},
iszHonda:{t:"Honda釣り倶楽部 魚図鑑 イスズミ",u:"https://www.honda.co.jp/fishing/picture-book/isuzumi/"},
iszFb:{t:"FishBase Kyphosus vaigiensis（Brassy chub）",u:"https://fishbase.org/summary/5806"},
iszOgino:{t:"Ogino Y, Furumitsu K, Kiriyama T, Yamaguchi A（2019）Using optimised otolith sectioning to determine the age, growth and age at sexual maturity of the herbivorous fish Kyphosus bigibbus．Marine and Freshwater Research 71(7):855-867",u:"https://publish.csiro.au/mf/Fulltext/MF19231"},
iszYama11:{t:"Yamaguchi A, Kume G, Yoshimura Y, Kiriyama T, Yoshimura T（2011）Spawning season and size at sexual maturity of Kyphosus bigibbus from northwest Kyushu, Japan．Ichthyological Research 58(3):283-287",u:"https://link.springer.com/article/10.1007/s10228-011-0221-7"},
iszNoda16:{t:"野田幹雄・川野正弘・岡本訓明・村瀬昇（2016）飼育下におけるノトイスズミの日間採餌量の見積と採餌日周性の検討．水産大学校研究報告 64(4):219-225",u:"https://fra.repo.nii.ac.jp/records/2012075"},
iszNoda24:{t:"野田勉（水産研究・教育機構）植食性魚類による食害対策の高度化検討について．令和6年度 磯焼け対策全国協議会（水産庁）",u:"https://www.jfa.maff.go.jp/j/seibi/attach/pdf/R6_isoyake_kyogikai-14.pdf"},
iszNgskU:{t:"長崎大学 広報誌「グラバー図譜」ノトイスズミ（解説 山口敦子）",u:"https://www.nagasaki-u.ac.jp/ja/guidance/kouhou/publicity/file/c069-6.pdf"},
iszNgskNet:{t:"長崎県総合水産試験場「ノトイスズミを対象とした刺網について」",u:"https://www.pref.nagasaki.jp/shared/uploads/2018/11/1542689325.pdf"},
iszNgskTest:{t:"長崎県総合水産試験場（山口功）「ノトイスズミを対象とした漁獲試験について」",u:"https://www.pref.nagasaki.jp/shared/uploads/2018/11/1542692045.pdf"},
iszMiya:{t:"宮崎県水産試験場 増養殖部（2025）藻場保全・回復に向けた取組について．宮崎県漁連 No.788",u:"https://hinatamafin.pref.miyazaki.lg.jp/material/files/group/45/No788_2025_3.pdf"}
});
Object.assign(FIGS,{
"isz-body":()=>figKeysK("イスズミの体（見分けのポイント）",{kind:"isuzumi",vbK:"0 10 600 220",label:"番号付きのイスズミの図",marks:[[1,44,120,30,40],[2,380,64,400,20],[3,380,158,380,214],[4,300,110,300,214],[5,550,118,584,214]]},
["<b>小さな口</b>：吻はとがらない（ぼうずコンニャク）","<b>背びれの軟条</b>：14本。ノトイスズミは12本（ぼうずコンニャク）","<b>しりびれの軟条</b>：13本。ノトイスズミは11本（ぼうずコンニャク）","<b>体</b>：目立つ斑紋はなく、タイに似た形（ぼうずコンニャク）","<b>尾びれ</b>：後ろが切れ込む（模式図）"],"模式図。体の細い線は鱗の並びのイメージ。決め手はひれの軟条の数。"),
"isz-compare":()=>figPair("イスズミと似た魚",[["イスズミ","イスズミ科 イスズミ属",{kind:"isuzumi",label:"イスズミの模式図"},"背びれ軟条14本、しりびれ13本"],["ノトイスズミ","イスズミ科 イスズミ属",{kind:"isuzumi",type:"noto",label:"ノトイスズミの模式図"},"灰色。背びれ軟条12本、しりびれ11本"],["メジナ","メジナ科 メジナ属",{kind:"mejina",label:"メジナの模式図"},"同じ磯で釣れる。体色は黒っぽい青"]],"軟条数はぼうずコンニャク。2種はすみかが重なり、区別されないことが多い。形は模式図。"),
"isz-feed":()=>figBarsH("海藻と1日の採餌量（体重比、20〜30℃の上限値）",[["ヨレモク",4.6,"var(--ochre)"],["カジメ",1.3,"var(--sea)"],["12℃のとき",0,"var(--r2)"]],"%","野田ほか（2016）のノトイスズミ飼育。ヨレモクは3.4〜4.6%、カジメは0.7〜1.3%。"),
"isz-mature":()=>figBarsH("年齢と成熟した割合（ノトイスズミ・長崎）",[["雄 2歳",64,"var(--sea)"],["雄 3歳",100,"var(--sea)"],["雌 2歳",0,"var(--r2)"],["雌 3歳",42,"var(--r2)"],["雌 4歳",78,"var(--r2)"],["雌 5歳",100,"var(--r2)"]],"%","Ogino ほか（2019）、長崎半島沖。半数が成熟するのは雄1.9歳、雌3.2歳。"),
"isz-age":()=>figBarsH("最高年齢のくらべ",[["ノトイスズミ雌（長崎）",46,"var(--ochre)"],["ノトイスズミ雄（長崎）",32,"var(--ochre)"],["ブダイ（長崎）",8,"var(--sea)"],["キュウセン（備讃瀬戸）",8,"var(--sea)"]],"歳","ノトイスズミはOgino ほか（2019）の耳石。ブダイは長崎大学、キュウセンは山本（2018）。"),
"isz-temp":()=>figThermo("イスズミ類と水温",[[12,"ほとんど食べない（飼育）"],[15,"これ以下で群れが大きくなる（対馬）"],[17,"このあたりで活動が落ちる"],[25,"20〜30℃でよく食べる（飼育）"]],"どれもノトイスズミの値。野田ほか（2016）、長崎県水産試験場、Ogino ほか（2019）。"),
"isz-season":()=>figGantt("イスズミ類の一年",[["産卵期・長崎",[[6,10,"var(--r2)"]]],["釣期の目安",[[5,9]]],["海藻が中心の食事",[[10,12,"var(--sea)"],[1,3,"var(--sea)"]]],["旬（寒い時期）",[[12,12,"var(--ochre)"],[1,2,"var(--ochre)"]]]],"産卵期はノトイスズミ（Yamaguchi ほか2011）。釣期はHonda「晩春〜秋口」からの目安 [説]。食事と旬はぼうずコンニャク。")
});
FISH.push({
id:"isuzumi",name:"イスズミ",kana:"いすずみ 伊寿墨 ノトイスズミ のといすずみ イス イズ イシジメ オキグレ キツウオ ササヨ シチ シツオ ヒッツウ シチクレ クソヘイジ スモトリ",
sci:"Kyphosus vaigiensis",author:"(Quoy & Gaimard, 1825)",
en:"Brassy chub",family:"イスズミ科 イスズミ属",
base:"本州中部の太平洋側の岩礁（伊豆・紀伊）。生態の数字は近縁のノトイスズミの長崎・五島での研究",
hero:{kind:"isuzumi"},heroCap:"メジナ釣りの強烈な外道。冬は海藻を食べる",
rating:[1,1,1,1,2,2,2,2,2,1,1,1],spawn:[6,7,8,9,10],
lead:"磯のメジナ釣りで掛かり、竿をのされる大型魚。夏は小動物、冬は海藻を食べ、磯焼けの一因とされる。近縁のノトイスズミは46歳まで生きると耳石でわかった。",
profileSrc:["iszBouz","iszFb","iszHonda","iszOgino"],
profile:[
["和名","イスズミ（伊寿墨）[確]"],
["学名","<i>Kyphosus vaigiensis</i> (Quoy & Gaimard, 1825) [確]"],
["英名","Brassy chub [確]"],
["分類","イスズミ科 イスズミ属 [確]"],
["大きさ","最大約70cm [確]。よく見るのは50cm前後 [確]"],
["寿命","知見乏しい。近縁のノトイスズミは46歳 [確]"],
["旬","寒い時期 [確]"],
["主な釣り方","磯釣り（メジナの外道）[確]"],
["近縁種","ノトイスズミ。区別されないことが多い [確]"]
],
sections:[
{h:"分類と名前",html:`
<p>イスズミ科イスズミ属 [確]。日本のイスズミ属は4種 [確]。</p>
<p><b>名前。</b>和歌山や伊豆の呼び名が元とされる [説]。「石場に多い魚」という説もある [説]。</p>
<p><b>地方名。</b>伊豆でイシジメ・イス、和歌山でオキグレ [確]。とても多い [確]。</p>
<p><b>まぎらわしい近縁種。</b>ノトイスズミとはすみかが重なる [確]。</p>
<p class="note">長崎では、昔イスズミとされた記録の多くがノトイスズミだったとされる [説]。</p>`,src:["iszBouz","iszBouzN","iszNgskU"]},
{h:"形態と見分け方",html:`
<figure class="fig" data-fig="isz-body"></figure>
<p><b>体。</b>タイに似た形で、目立つ斑紋はない [確]。</p>
<p><b>決め手。</b>背びれの軟条が14本、しりびれが13本 [確]。</p>
<p><b>ノトイスズミ。</b>軟条が12本と11本 [確]。体は灰色 [確]。</p>
<figure class="fig" data-fig="isz-compare"></figure>
<p><b>釣り場では。</b>色や形だけでの区別は難しい [経]。ひれの筋を数える。</p>
<p class="note">ミナミイスズミなど他の2種の見分けは要確認。</p>`,src:["iszBouz","iszBouzN","iszFb"]},
{h:"分布と生息環境",html:`
<p><b>国内。</b>津軽海峡〜九州西岸の日本海側、外房〜九州南岸の太平洋側 [確]。</p>
<p><b>島。</b>琉球列島・小笠原諸島 [確]。</p>
<p><b>海外。</b>インド・太平洋から大西洋まで、世界の暖かい海 [確]。</p>
<p><b>すみか。</b>浅い岩礁 [確]。水深0〜40m [確]。</p>
<p><b>群れ。</b>岸近くで群れになって泳ぐ [確]。</p>
<figure class="fig" data-fig="isz-temp"></figure>
<p class="note">本州中部での冬の居場所は知見乏しい（要確認）。</p>`,src:["iszBouz","iszFb","iszHonda","iszNgskNet","iszNoda16","iszOgino"]},
{h:"生活史",html:`
<p><b>稚魚。</b>流れ藻について暮らす [確]。5cmまでは小さな甲殻類を食べる [確]。</p>
<p><b>成魚。</b>成長すると岩礁の底近くへ移る [確]。</p>
<p><b>産卵期。</b>ノトイスズミは長崎で6〜10月 [確]。何回にも分けて産む [説]。</p>
<p><b>成熟。</b>ノトイスズミは尾叉長で雄28cm、雌36cmで半数が成熟 [確]。</p>
<figure class="fig" data-fig="isz-mature"></figure>
<p><b>長生き。</b>ノトイスズミの最高年齢は雌46歳、雄32歳 [確]。</p>
<p><b>早く大きくなる。</b>10歳ごろでほぼ育ちきる [確]。</p>
<figure class="fig" data-fig="isz-age"></figure>
<p class="note">イスズミそのものの年齢と産卵期は知見乏しい（要確認）。</p>`,src:["iszFb","iszHonda","iszYama11","iszOgino","iszNgskU","budNgsk","kyuYama"]},
{h:"食性と行動",html:`
<p><b>季節で変わる。</b>夏は底の小動物、秋〜初春は海藻 [確]。</p>
<p><b>冬の胃。</b>ホンダワラなどの海藻でいっぱいの個体がいる [確]。</p>
<p><b>好み。</b>ヨレモクはカジメの3倍以上食べた（ノトイスズミ）[確]。</p>
<figure class="fig" data-fig="isz-feed"></figure>
<p><b>夜も食べる。</b>日没前と日の出直後がピーク [確]。</p>
<p><b>夏の試験。</b>14〜18時が最多で、22時ごろまで活発 [確]。</p>
<p><b>毎日の往復。</b>春は岩礁を毎日一往復して動く [確]。</p>
<figure class="fig" data-fig="isz-season"></figure>
<p class="note">冬〜春の摂餌量は知見が少ない [確]。</p>`,src:["iszBouz","iszFb","iszNoda16","iszNoda24","iszNgskTest"]}
],
calSrc:["iszHonda","iszBouz","iszYama11","iszNgskNet"],
calendar:{rows:[
["1","海藻食・旬","防波堤のブロック周り","大","△","ウキ釣り"],
["2","海藻食・旬","防波堤のブロック周り","大","△","ウキ釣り"],
["3","海藻食","岩礁","中〜大","△","ウキ釣り"],
["4","移り変わり","岩礁","中〜大","△","フカセ釣り"],
["5","動き出す","岩礁・藻場","中〜大","○","フカセ釣り"],
["6","産卵期の始まり","潮通しのよい磯","大","○","フカセ・カゴ釣り"],
["7","産卵期","潮通しのよい磯","大","○","フカセ・カゴ釣り"],
["8","産卵期","潮通しのよい磯","大","○","フカセ・カゴ釣り"],
["9","産卵期","磯・堤防","中〜大","○","フカセ釣り"],
["10","産卵期の終わり","磯・堤防","中〜大","△","フカセ釣り"],
["11","海藻食へ","藻場の岩礁","中〜大","△","フカセ釣り"],
["12","海藻食・旬","防波堤のブロック周り","大","△","ウキ釣り"]],
note:"釣期「晩春〜秋口」はHonda [確]。産卵期は長崎のノトイスズミ [確]。冬のブロック周りは対馬の観察 [確]。評価は経験則 [経]。"},
tactics:[
["フカセ釣り","5〜10月","磯・潮通しのよい堤防","日中","中層","磯竿2〜3号＋ウキ＋太めのハリス","オキアミ","掛けたら根に入れず浮かせる [経]"],
["カゴ釣り","6〜9月","沖向きの堤防・磯","日中","中層","遠投カゴ＋ウキ","オキアミ","群れはまき餌に集まる [経]"],
["夕まずめの釣り","6〜9月","磯・堤防","夕方","中層〜底近く","フカセかブッコミ","オキアミ・エビ","日没前に食いが立つ [説]"],
["冬のウキ釣り","12〜3月","藻場の磯・ブロック周り","日中","底近く","太めの道糸＋ウキ","ハバノリなど海藻","冬は海藻を食べる [説]"]],
tacticsNote:"磯釣りの外道であることはHonda [確]。時間帯は飼育での採餌リズムから [説]。冬の海藻エサは食性からの推測で要確認。",
logic:[
{q:"「イスズミは臭くて食べられない」",v:"一部あり",c:"s",a:"夏は磯臭い。冬は臭みが抜けておいしいとされる。",src:["iszHonda","iszBouz"]},
{q:"「夜は食べない」",v:"否定的",c:"s",a:"ノトイスズミは夜も海藻を食べた。日没前後が多い。",src:["iszNoda16","iszNoda24"]},
{q:"「冬は海藻ばかり食べる」",v:"裏付けあり",c:"k",a:"秋〜初春は海藻が中心。冬は海藻で胃がいっぱいの個体がいる。",src:["iszBouz","iszFb"]},
{q:"「寒くなると釣れない」",v:"一部あり",c:"s",a:"12℃でほとんど食べず、17℃前後で活動が落ちる。",src:["iszNoda16","iszOgino"]},
{q:"「海が暖かくなって増えた」",v:"一部あり",c:"s",a:"長崎では1999年以降に若い魚の加入が増えた。原因は確定していない。",src:["iszOgino","iszNgskU"]}],
fishery:`
<p><b>獲り方。</b>主に定置網 [確]。和歌山・千葉などで水揚げ [確]。</p>
<p><b>値段。</b>臭みのため値がつきにくい [確]。</p>
<p><b>宮崎。</b>定置網・刺網27経営体の調査で、ほとんど海へ戻していた [確]。</p>
<p><b>駆除の工夫。</b>対馬の刺網試験で35反に90尾 [確]。暗い緑の網でよく獲れた [確]。</p>
<p><b>新しい使い道。</b>イスズミ入りのエサでカンパチがマイワシと同じく育った [確]。</p>
<p class="note">国の資源評価は見つからなかった（要確認）。</p>`,
fisherySrc:["iszBouz","iszMiya","iszNgskNet"],
food:`
<p><b>旬。</b>寒い時期 [確]。冬だけ食べる地域も多い [確]。</p>
<p><b>臭み。</b>火を通すと強くなることがある [確]。</p>
<p><b>処理。</b>獲ったらすぐに処理する [確]。内臓は早く抜く [経]。</p>
<p><b>料理。</b>刺身・素揚げ・煮つけ・塩焼き・フライ [確]。</p>
<p class="note">素揚げは鶏肉のような食感とされる [確]。</p>`,
foodSrc:["iszBouz","iszHonda","iszNgskU"],
stories:[
{h:"46歳のノトイスズミ",b:"耳石を調べると、雌の最高年齢は46歳だった。雄は32歳。",f:"磯の外道が、釣り人より年上かもしれない。",src:["iszOgino"],c:"確"},
{h:"鱗では年がわからない",b:"8歳を超えると、鱗と耳石の年齢は一致しなかった。",f:"鱗で数えると若く見積もってしまう。",src:["iszOgino"],c:"確"},
{h:"長生きなのに早熟",b:"雄は1.9歳、雌は3.2歳で半数が成熟する。",f:"40年以上も子を残せる計算になる。",src:["iszOgino"],c:"確"},
{h:"夜食もする草食魚",b:"日没前と日の出直後に最もよく食べ、夜も海藻を食べた。",f:"かじり跡だけあって姿がない藻場は夜の仕業かも。",src:["iszNoda16","iszNoda24"],c:"確"},
{h:"網の色を見分ける",b:"赤い網より暗い緑の網で多く獲れた。目がよく網を避けるらしい。",f:"太いハリスを見切るのも納得。",src:["iszNgskNet","iszNgskTest"],c:"説"},
{h:"嫌われ者が養殖のエサに",b:"イスズミ入りのエサでも、カンパチはマイワシと同じく育った。",f:"捨てられる魚の使い道が見えてきた。",src:["iszMiya"],c:"確"}],
mysteries:[
"イスズミそのものの年齢・成長・産卵期は知見乏しい [確]",
"ノトイスズミとイスズミの数の割合は要確認 [確]",
"冬〜春の摂餌量は知見が少ない [確]",
"1999年以降の加入増と磯焼けの関係は未解明 [説]",
"本州中部の太平洋側での生態は要確認 [確]"],
mysterySrc:["iszOgino","iszNoda24","iszNgskU"],
allSrc:["iszBouz","iszBouzN","iszHonda","iszFb","iszOgino","iszYama11","iszNoda16","iszNoda24","iszNgskU","iszNgskNet","iszNgskTest","iszMiya","budNgsk","kyuYama"]
});
