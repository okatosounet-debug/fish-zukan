DRAW.bora=o=>{const mn=o.sp==="menada",id="gbr"+(++gid),F=`fill="#b9c0c2" stroke="var(--fish-line)" stroke-width="1" stroke-linejoin="round"`,body="M22,126 C30,104 70,90 150,84 C260,76 400,88 500,112 L500,134 C410,152 300,164 190,164 C110,164 50,152 26,140 C18,136 18,130 22,126 Z";
let s=`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#46545e"/><stop offset=".45" stop-color="#a9b3b8"/><stop offset=".72" stop-color="var(--belly)"/><stop offset="1" stop-color="var(--belly)"/></linearGradient><clipPath id="${id}c"><path d="${body}"/></clipPath></defs>
<path ${F} d="M226,82 L238,44 L252,48 L264,56 L284,78 Z"/><path d="M238,44 L240,80 M252,48 L252,80 M264,56 L264,80" stroke="var(--fish-line)" stroke-width=".8"/>
<path ${F} d="M360,88 L372,60 L392,64 L404,94 Z"/><path ${F} d="M350,156 L362,184 L384,182 L398,148 Z"/><path ${F} d="M200,162 L214,190 L232,160 Z"/>
<path ${F} d="M496,112 C522,96 552,72 590,54 C580,90 570,108 564,123 C570,136 580,154 590,190 C552,172 522,148 496,132 Z"/>
<path d="${body}" fill="url(#${id})" stroke="var(--fish-line)" stroke-width="1.3"/><g clip-path="url(#${id}c)">`;
for(let r=0;r<6;r++){const y=92+r*9;s+=`<path d="M110,${y} C250,${y-4} 400,${y+6} 500,${y+14}" fill="none" stroke="#2c3a44" stroke-width="2.2" opacity=".45"/>`;}
s+=`</g><path ${F} d="M132,104 C160,94 184,96 198,106 C178,112 156,114 134,112 Z"/>${mn?"":'<circle cx="138" cy="107" r="5" fill="#1d2c4a"/>'}
<path d="M112,92 C100,112 102,140 116,156" fill="none" stroke="var(--fish-line)" stroke-width="1.2" opacity=".7"/><path d="M22,134 C30,137 38,138 46,136" fill="none" stroke="var(--fish-line)" stroke-width="1.5"/>
<circle cx="74" cy="112" r="10" fill="${mn?"#d9a23a":"var(--eye)"}" stroke="var(--fish-line)" stroke-width="1.1"/><circle cx="74" cy="112" r="4.8" fill="#13212b"/><circle cx="72" cy="110" r="1.5" fill="#fff"/>${mn?"":'<ellipse cx="74" cy="112" rx="15" ry="13" fill="#eef2f2" opacity=".45" stroke="var(--fish-line)" stroke-width=".6"/>'}`;
(o.marks||[]).forEach(m=>{s+=mark(m);});return `<svg viewBox="${o.vbK||"8 26 590 176"}" role="img" aria-label="${o.label||"ボラのイラスト"}">${s}</svg>`;};
GROUPS.find(g=>g.id==="other").f.push("ボラ科");
Object.assign(SRC,{
mgBouz:{t:"市場魚貝類図鑑（ぼうずコンニャク）「ボラ」",u:"https://www.zukan-bouz.com/syu/%E3%83%9C%E3%83%A9"},
mgBouzMn:{t:"市場魚貝類図鑑（ぼうずコンニャク）「メナダ」",u:"https://www.zukan-bouz.com/syu/%E3%83%A1%E3%83%8A%E3%83%80"},
mgHonda:{t:"Honda釣り倶楽部 魚図鑑 ボラ",u:"https://www.honda.co.jp/fishing/picture-book/bora/"},
mgDaiwa:{t:"DAIWA 釣魚図鑑「ボラ」",u:"https://www.daiwa.com/jp/column/fish_field_guide/sea/042"},
mgFb:{t:"FishBase「Mugil cephalus, Flathead grey mullet」",u:"https://www.fishbase.de/summary/785"},
mgShen:{t:"Shen K-N, Jamandre BW, Hsu C-C, Tzeng W-N, Durand J-D（2011）Plio-Pleistocene sea level and temperature fluctuations in the northwestern Pacific promoted speciation in the globally-distributed flathead mullet Mugil cephalus．BMC Evolutionary Biology 11:83",u:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3079632"},
mgHsu:{t:"Hsu C-C, Chang C-W, Iizuka Y, Tzeng W-N（2009）A growth check deposited at estuarine arrival in otoliths of juvenile flathead mullet．Zoological Studies 48(3):315-324",u:"https://zoolstud.sinica.edu.tw/Journals/48.3/315.pdf"},
mgSu:{t:"Su W-C, Kawasaki T（1995）Characteristics of the life history of grey mullet from Taiwanese waters．Fisheries Science 61(3):377-381",u:"https://www.jstage.jst.go.jp/article/fishsci1994/61/3/61_3_377/_article/-char/en"},
mgDotu:{t:"道津喜衛・藤木哲夫（1963）日本産ボラ科魚類の研究―2 鹿児島県秋目および熊本県牛深で春季に獲れる未熟成魚ボラ群の生態とその漁業．長崎大学水産学部研究報告 15:17-23",u:"https://nagasaki-u.repo.nii.ac.jp/records/8821"},
mgKanou:{t:"Kanou K, Sano M, Kohno H（2004）Food habits of fishes on unvegetated tidal mudflats in Tokyo Bay, central Japan．Fisheries Science 70(6):978-987",u:"https://www.jstage.jst.go.jp/article/fishsci1994/70/6/70_6_978/_article/-char/en"},
mgEggold:{t:"Eggold BT, Motta PJ（1992）Ontogenetic dietary shifts and morphological correlates in striped mullet, Mugil cephalus．Environmental Biology of Fishes 34:139-158",u:"https://link.springer.com/doi/10.1007/BF00002390"},
mgFuku:{t:"篠原満寿美・瀧口克己（2004）ボラ肉の臭気と晒し・マスキングによる臭気の抑制効果．福岡県水産海洋技術センター研究報告 14",u:"https://www.sea-net.pref.fukuoka.jp/info/kenkyu/upLoad/k14-22.pdf"},
mgChiba:{t:"柿野純ほか 油濁汚染に関する研究-1 食味試験による東京湾における異臭魚の種類と分布．千葉県水産試験場研究報告 36",u:"https://www.pref.chiba.lg.jp/lab-suisan/suisan/kenkyu/bulletin/documents/36-10.pdf"},
mgKubota:{t:"久保田信（2006）ボラは何回までの連続したジャンプができるか？．くろしお 25(5)（京都大学リポジトリ）",u:"https://repository.kulib.kyoto-u.ac.jp/server/api/core/bitstreams/27a62af6-84f7-480d-82a1-b193af175f90/content"},
mgMie:{t:"三重県水産研究所 おさかな図鑑「ボラ（寒のボラ）」",u:"https://www.pref.mie.lg.jp/suigi/hp/78804017346.htm"},
mgMlit:{t:"国土交通省 関東地方整備局 利根川下流の生き物「ボラ」",u:"https://www.ktr.mlit.go.jp/ktr_content/content/000941121.pdf"},
mgGi:{t:"農林水産省 地理的表示（GI）登録 第132号「長崎からすみ」",u:"https://www.maff.go.jp/j/shokusan/gi_act/register/0132/index.html"},
mgJfa:{t:"水産庁 魅了ギョ・プロジェクト 重点魚種の選定",u:"https://www.jfa.maff.go.jp/j/kakou/attach/pdf/miryogyo-2.pdf"},
mgKagawa:{t:"香川県「ひっかけ釣り」は禁止です（香川県漁業調整規則第40条）",u:"https://www.pref.kagawa.lg.jp/suisan/yugyo/rule/hooking_fish.html"},
mgYagura:{t:"ニッポン旅マガジン「ボラ待ちやぐら」（石川県穴水町）",u:"https://tabi-mag.jp/is0145/"},
mgGn:{t:"GLOBAL NOTE「世界のボラ類の漁獲量」（FAO統計による）",u:"https://www.globalnote.jp/post-7216.html"}
});
Object.assign(FIGS,{
"mg-body":()=>figKeysK("ボラの体（見分けのポイント）",{kind:"bora",label:"番号付きのボラの図",marks:[[1,74,112,56,48],[2,246,56,230,36],[3,380,66,400,40],[4,300,112,300,190],[5,138,107,150,190],[6,24,132,40,190]]},
["<b>目の脂瞼</b>：目を覆う脂の膜。冬に白くにごる（ぼうずコンニャク・DAIWA）","<b>第1背びれ</b>：とげの根元が接する（ぼうずコンニャク）","<b>第2背びれ</b>：第1背びれと大きく離れる（模式図）","<b>暗色の縦筋</b>：5〜6本。側線はない（ぼうずコンニャク）","<b>胸びれの付け根</b>：暗い紺色の斑（模式図・要確認）","<b>口</b>：小さく頭は平たい（ぼうずコンニャク）"],"模式図。色は個体で違う。"),
"mg-compare":()=>figPair("ボラとよく似たメナダ",[["ボラ","ボラ科 ボラ属",{kind:"bora",label:"ボラの模式図"},"脂瞼が発達する。旬は秋〜早春"],["メナダ","ボラ科 メナダ属",{kind:"bora",sp:"menada",label:"メナダの模式図"},"目が赤みか黄みを帯びる。旬は春〜夏"]],"特徴はぼうずコンニャク。形は模式図。"),
"mg-name":()=>figBarsH("出世魚の呼び名と大きさ（上限の目安）",[["ハク",3,"var(--r1)"],["スバシリ",10,"var(--r1)"],["オボコ",18,"var(--sea)"],["イナ",25,"var(--sea)"],["ボラ",40,"var(--ochre)"],["トド",50,"var(--r3)"]],"cm","ぼうずコンニャクの体長の目安。トドは40〜50cm以上。呼び名の順は地域で違う。"),
"mg-smell":()=>figBarsH("臭いを抑える処理（臭気の強さ・5段階）",[["清水30分さらし",2.2,"var(--r2)"],["清水5分×3回",1.9,"var(--sea)"],["緑茶5g/Lさらし",1.7,"var(--sea)"],["青ジソ添加",2.4,"var(--ochre)"],["梅干し添加",2.4,"var(--ochre)"],["スケトウダラ（比較）",1.4,"var(--r1)"]],"","篠原・瀧口（2004）。福岡で1月に獲れたボラ。数字が小さいほど臭わない。"),
"mg-season":()=>figGantt("ボラの一年",[["産卵（外洋）",[[1,1,"var(--r2)"],[10,12,"var(--r2)"]]],["旬",[[1,3,"var(--sea)"],[10,12,"var(--sea)"]]],["よく釣れる",[[6,11]]]],"産卵・旬はぼうずコンニャク、釣期はHonda。"),
"mg-life":()=>figLifeG("ボラの一生",[["産卵","暖流の外洋","10〜1月","長崎・志摩・土佐湾などの沖"],["卵・仔魚","沖合","数日でふ化","卵は海を漂う"],["稚魚","河口","約1か月","台湾では約33日・28mmで河口へ"],["成魚","内湾・河口","3〜4歳で成熟","最高16歳の記録"]])
});
FISH.push({
id:"bora",name:"ボラ",kana:"ぼら 鯔 鰡 イナ イナッコ オボコ ハク スバシリ トド イセゴイ クロメ エブナ ヘソ",
sci:"Mugil cephalus",author:"Linnaeus, 1758",
en:"Flathead grey mullet",family:"ボラ科 ボラ属",
base:"本州中部の内湾・河口・港（東京湾・伊勢湾など）。産卵は暖流の外洋",
hero:{kind:"bora"},heroCap:"港でも河口でも跳ねる出世魚",
rating:[1,1,1,1,2,2,3,3,3,3,2,1],spawn:[10,11,12,1],
lead:"内湾や河口に群れる出世魚。泥ごとエサを食べ、よく水面で跳ねる。冬の寒ボラはうまく、卵巣はからすみになる。遺伝子では北西太平洋に3種が隠れていた。",
profileSrc:["mgBouz","mgHonda","mgFb","mgDaiwa"],
profile:[
["和名","ボラ（鯔・鰡）[確]"],
["学名","<i>Mugil cephalus</i> Linnaeus, 1758 [確]"],
["英名","Flathead grey mullet [確]"],
["分類","ボラ目 ボラ科 ボラ属 [確]"],
["大きさ","50cm前後。80cm超もいる [確]"],
["寿命","最高16歳の記録（FishBase）[確]"],
["旬","秋〜早春。冬の寒ボラ [確]"],
["主な釣り方","ウキ釣り・投げ（吸い込み・風船）・ぶっこみ [確]"]
],
sections:[
{h:"分類と名前",html:`
<p>ボラ目ボラ科ボラ属 [確]。</p>
<p><b>亜種名。</b>図鑑では <i>M. c. cephalus</i> とも書く [確]。</p>
<p><b>隠れた種。</b>北西太平洋では遺伝的に3つの種に分かれる [確]。</p>
<p>横須賀と沖縄では2種が混じっていた [確]。</p>
<p><b>出世魚。</b>関東はオボコ→イナッコ→スバシリ→イナ→ボラ→トド [確]。</p>
<p><b>関西。</b>ハクから始まる [確]。</p>
<figure class="fig" data-fig="mg-name"></figure>
<p><b>とどのつまり。</b>最後の呼び名トドが語源とされる [説]。</p>
<p class="note">地方名はイセゴイ・クロメ・エブナなど多い [確]。</p>`,src:["mgBouz","mgShen","mgDaiwa","mgMlit"]},
{h:"形態と見分け方",html:`
<figure class="fig" data-fig="mg-body"></figure>
<p><b>体。</b>細長く、側線がない [確]。</p>
<p><b>縦筋。</b>暗色の縦筋が5〜6本 [確]。</p>
<p><b>頭。</b>平たく、口は小さい [確]。</p>
<p><b>脂瞼。</b>目を脂の膜が覆う [確]。</p>
<p><b>鱗。</b>大きく硬い [確]。</p>
<figure class="fig" data-fig="mg-compare"></figure>
<p><b>メナダ。</b>目が赤みか黄みを帯びる [確]。</p>
<p>関東ではボラと混同しかねないほど似る [確]。</p>
<p class="note">細かい区別点は図鑑で要確認。</p>`,src:["mgBouz","mgBouzMn"]},
{h:"分布と生息環境",html:`
<p><b>世界。</b>北緯51度〜南緯42度の温帯〜熱帯 [確]。</p>
<p><b>国内。</b>オホーツク海を除く北海道〜琉球列島 [確]。</p>
<p><b>すみか。</b>沿岸の浅場・汽水域・淡水域 [確]。</p>
<p><b>水深。</b>0〜120m。ふつうは0〜10m [確]。</p>
<p><b>都会でも。</b>汚れに強く、都市の港や堀にもいる [確]。</p>
<p><b>川。</b>幼魚は川を群れでさかのぼる [確]。</p>
<p class="note">利根川では河口から沿岸まで広くいる [確]。</p>`,src:["mgBouz","mgHonda","mgFb","mgMlit"]},
{h:"生活史",html:`
<p><b>産卵期。</b>10〜1月 [確]。</p>
<p><b>産卵場。</b>黒潮・対馬暖流が当たる外洋 [確]。</p>
<p>長崎・志摩半島・須崎沖・薩南諸島などとされる [確]。</p>
<p><b>卵。</b>海を漂い、数日でふ化する [確]。</p>
<p><b>河口へ。</b>台湾の稚魚は約33日・全長28mmで河口に来た [確]。</p>
<figure class="fig" data-fig="mg-life"></figure>
<p><b>成熟。</b>3〜4歳 [確]。</p>
<p><b>雌雄差。</b>台湾では雌のほうが大きく育つ [確]。</p>
<p><b>春と秋の群れ。</b>鹿児島では春に未熟魚、秋に成熟魚が来る [確]。</p>
<p class="note">本州中部の年齢と成長の表は確認できず（要確認）。</p>`,src:["mgBouz","mgHonda","mgHsu","mgFb","mgSu","mgDotu"]},
{h:"食性と行動",html:`
<p><b>泥ごと食べる。</b>底の微生物・藻類・デトリタスを泥ごと食べる [確]。</p>
<p><b>へそ。</b>胃の出口が硬く、エサをすりつぶす [確]。</p>
<p><b>稚魚。</b>東京湾の干潟では小さな動物プランクトンなどを食べ、成長で変わる [確]。</p>
<p><b>大きくなると。</b>米国の調査で、大型ほど胃の中身が泥に似ていた [説]。</p>
<p><b>群れ。</b>表層近くを群れで回遊する [確]。</p>
<p><b>潮。</b>上げ潮で岸近くに寄る [確]。</p>
<p><b>ジャンプ。</b>よく跳ねる。連続は多くが3回まで [確]。</p>
<figure class="fig" data-fig="mg-season"></figure>
<p class="note">跳ねる理由ははっきりしない [説]。</p>`,src:["mgBouz","mgKanou","mgEggold","mgDaiwa","mgKubota"]}
],
calSrc:["mgBouz","mgHonda","mgDaiwa","mgMie"],
calendar:{rows:[
["1","産卵期の終わり・寒ボラ","港・内湾","中〜大","△","ウキ・ぶっこみ"],
["2","寒ボラ","港・内湾","中〜大","△","ウキ・ぶっこみ"],
["3","旬の終わり","内湾・河口","中〜大","△","ウキ・投げ"],
["4","幼魚が川へ","河口・川","小〜大","△","ウキ・投げ"],
["5","春ボラ","河口・港","小〜大","○","ウキ・投げ"],
["6","活発","河口・港","小〜大","○","ウキ・吸い込み"],
["7","活発","河口・港","小〜大","◎","ウキ・吸い込み"],
["8","活発","河口・港","小〜大","◎","ウキ・風船"],
["9","活発","河口・港","小〜大","◎","ウキ・投げ"],
["10","産卵回遊の始まり","内湾・外洋","中〜大","◎","ウキ・投げ"],
["11","旬","内湾","中〜大","○","ウキ・ぶっこみ"],
["12","産卵期・旬","内湾・外洋","中〜大","△","ウキ・ぶっこみ"]],
note:"釣期は夏〜秋が盛ん（Honda）[確]。旬は秋〜早春（ぼうずコンニャク）[確]。月ごとの評価と幼魚の時期は経験則 [経]。"},
tactics:[
["ウキ釣り（堤防）","通年（夏〜秋）","港・河口の堤防","朝夕・上げ潮","表層〜中層","軽いオモリ・浅いウキ下・小さなハリ","ゴカイ・練りエサ","水面にコマセ。アタリは小さく早アワセ（DAIWA）[確]"],
["投げ釣り（吸い込み）","6〜10月","河口・内湾の砂泥底","上げ潮","底","投げ竿＋吸い込み仕掛け","練りエサ・ダンゴ","群れが回ると食う。竿を数本出す（DAIWA）[確]"],
["風船釣り（投げ）","夏〜秋","河口・内湾","日中","表層","投げ仕掛けのハリ近くにウキ","練りエサ","伝統の釣り方（Honda）[確]"],
["ぶっこみ（冬）","11〜3月","港・内湾","日中","底","中通しオモリ＋細めのハリス","ゴカイ・キジ","寒ボラ狙い。ドラグはゆるめ（DAIWA）[確]"]],
tacticsNote:"掛けると最初に強く走る（DAIWA）[確]。玉網を用意する [経]。引っ掛け（ギャング）は禁止の県がある。地域の漁業調整規則は要確認。",
logic:[
{q:"「ボラは臭い」",v:"一部あり",c:"s",a:"臭いは血合と内臓が強い。普通肉はマダイ並み。生息場所でも違う。",src:["mgFuku","mgBouz","mgChiba"]},
{q:"「寒ボラはうまい」",v:"一部あり",c:"s",a:"冬に脂が乗り臭いが減るとされる。成分の数値は未確認。",src:["mgMie","mgBouz","mgDaiwa"]},
{q:"「ボラは泥を食べる」",v:"裏付けあり",c:"k",a:"底の有機物を泥ごと食べる。硬い胃ですりつぶす。",src:["mgBouz","mgEggold"]},
{q:"「上げ潮でボラが寄る」",v:"一部あり",c:"s",a:"上げ潮に岸近くへ寄るとされる。定量調査は未確認。",src:["mgDaiwa"]},
{q:"「ボラが跳ねる日は釣れない」",v:"経験則のみ",c:"e",a:"釣り人の言い伝え。跳ねる理由も分かっていない。",src:["mgKubota"]}],
fishery:`
<p><b>獲り方。</b>刺し網・定置網など [確]。</p>
<p><b>利根川。</b>河口〜海でまき網、霞ヶ浦で船曳網 [確]。</p>
<p><b>主な産地。</b>長崎・兵庫・千葉・愛知・大阪など [確]。</p>
<p><b>値段。</b>身はとても安い。福岡では多獲期にkg50円以下 [確]。</p>
<p><b>卵巣。</b>kg7000円前後〜2万円以上 [確]。</p>
<p><b>評価の低下。</b>江戸期は高級魚。都市化で臭いの印象が付いた [確]。</p>
<p><b>未利用魚。</b>水産庁が重点魚種に選んだ [確]。</p>
<p class="note">日本の漁獲はFAO統計で2000t程度まで減ったとされる（要確認）。資源評価は確認できず。</p>`,
fisherySrc:["mgBouz","mgMlit","mgFuku","mgJfa","mgGn"],
food:`
<p><b>旬。</b>秋〜早春 [確]。</p>
<p><b>締め方。</b>すぐ首を折り、えらと血を抜く [確]。</p>
<p><b>臭いの元。</b>血合と内臓。皮と腹骨もやや臭う [確]。</p>
<p><b>鮮度。</b>K値は翌日に20を超えた。刺身は当日が目安 [確]。</p>
<figure class="fig" data-fig="mg-smell"></figure>
<p><b>料理。</b>洗い・刺身・塩焼き・フライ・みそ漬け [確]。</p>
<p><b>へそ。</b>胃の出口は塩焼きの珍味 [確]。</p>
<p><b>からすみ。</b>卵巣を塩漬けして干す [確]。</p>
<p class="note">泥を噛んでいるので内臓はていねいに除く [確]。寄生虫の注意点は要確認。</p>`,
foodSrc:["mgBouz","mgMie","mgFuku","mgDaiwa"],
stories:[
{h:"日本のボラは2種？",b:"北西太平洋のボラは遺伝的に3種に分かれた。横須賀でも2種が混じっていた。",f:"種の間で遺伝子の交流は見つからなかった。",src:["mgShen"],c:"確"},
{h:"160万年前に分かれた",b:"2つの系統は約160万年前に分かれたと推定された。",f:"海面低下で日本海が孤立した影響とされる。",src:["mgShen"],c:"説"},
{h:"連続ジャンプは4回",b:"白浜で数百回のジャンプを数え、確かな最多は4回連続だった。",f:"ほとんどは3回まで。",src:["mgKubota"],c:"確"},
{h:"稚魚の耳石に河口の印",b:"台湾の稚魚は約33日で河口に入り、耳石に印が残った。",f:"塩分の変化が耳石の成分に記録される。",src:["mgHsu"],c:"確"},
{h:"緑茶でさらすと臭わない",b:"緑茶5g/Lでさらすと臭気が1.7に下がった。",f:"清水30分の2.2より効いた。",src:["mgFuku"],c:"確"},
{h:"からすみの国の印",b:"「長崎からすみ」は2023年に地理的表示（GI）に登録された。",f:"江戸時代に製法が考案されたとされる。",src:["mgGi"],c:"確"},
{h:"櫓の上で待つ漁",b:"能登の穴水湾では高さ約6mの櫓からボラを待つ漁があった。",f:"最盛期は20基。今は2基が復元されている。",src:["mgYagura"],c:"説"}],
mysteries:[
"本州中部のボラが3種のどれか、混じるかは要確認",
"日本の産卵場の詳しい場所と回遊の道すじは不明 [確]",
"水面で跳ねる理由ははっきりしない [説]",
"本州中部での年齢と成長は知見乏しい",
"国内の漁獲量の推移と資源の状態は要確認"],
mysterySrc:["mgShen","mgHonda","mgDaiwa","mgKubota"],
allSrc:["mgBouz","mgBouzMn","mgHonda","mgDaiwa","mgFb","mgShen","mgHsu","mgSu","mgDotu","mgKanou","mgEggold","mgFuku","mgChiba","mgKubota","mgMie","mgMlit","mgGi","mgJfa","mgKagawa","mgYagura","mgGn"]
});
