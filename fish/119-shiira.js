GROUPS.find(g=>g.id==="aomono").f.push("シイラ科");
PLANNED.push(["ウミタナゴ","ウミタナゴ科"],["トラギス","トラギス科"],["ゴンズイ","ゴンズイ科"],["メイチダイ","フエフキダイ科"],["ハオコゼ","ハオコゼ科"],["アカヤガラ","ヤガラ科"],["クロメバル","メバル科"],["カマツカ","コイ科","kawa"],["ビワヒガイ","コイ科","kawa"],["アユカケ","カジカ科","keiryu"]);
DRAW.shiira=o=>{const t=o.type||"osu",c="gsh"+(++gid),C=t==="ebi"?["#2c6f9c","#7fb3c9","#e9eecf"]:["#2a7f86","#8fbf63","#efe39a"],B={osu:"M44,128 C38,96 42,58 70,48 C150,46 300,70 450,108 L468,112 L468,128 L450,134 C320,170 160,180 90,172 C60,166 46,150 44,128 Z",mesu:"M40,124 C46,96 70,72 120,64 C220,58 340,78 450,108 L468,112 L468,128 L450,134 C320,168 160,178 90,170 C60,164 44,148 40,124 Z",ebi:"M42,124 C48,92 72,62 124,54 C230,46 340,74 450,108 L468,112 L468,128 L450,134 C330,180 170,196 96,182 C62,172 46,150 42,124 Z"}[t],D={osu:"M72,48 C170,18 330,46 446,100 L446,108 C330,68 170,44 72,54 Z",mesu:"M104,66 C190,34 340,60 446,100 L446,108 C340,78 190,62 104,70 Z",ebi:"M110,56 C200,24 340,58 446,100 L446,108 C340,76 200,52 110,60 Z"}[t],F=f=>`fill="${f}" fill-opacity=".7" stroke="var(--fish-line)" stroke-width="1"`;
let s=`<defs><linearGradient id="${c}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C[0]}"/><stop offset=".5" stop-color="${C[1]}"/><stop offset="1" stop-color="${C[2]}"/></linearGradient><clipPath id="${c}c"><path d="${B}"/></clipPath></defs><path ${F(C[0])} d="${D}"/><path ${F(C[1])} d="M262,${t==="ebi"?178:166} C330,${t==="ebi"?186:178} 400,160 446,136 L444,130 C400,150 330,162 262,${t==="ebi"?172:160} Z"/><path ${F(C[1])} d="M462,120 L566,46 L536,120 L566,194 Z"/><path d="${B}" fill="url(#${c})" stroke="var(--fish-line)" stroke-width="1.2"/><g clip-path="url(#${c}c)">`;
[[150,104],[190,124],[230,100],[270,120],[310,104],[350,122],[170,144],[250,142],[330,140],[390,112]].forEach(p=>{s+=`<circle cx="${p[0]}" cy="${p[1]}" r="3.4" fill="#1f4d5a" opacity=".55"/>`;});
s+=`</g><path ${F(C[1])} d="M120,128 C140,118 170,120 180,126 C170,134 140,138 120,132 Z"/><path d="M44,134 L66,136" stroke="var(--fish-line)" stroke-width="1.6"/><circle cx="${t==="osu"?76:80}" cy="122" r="11" fill="var(--eye)" stroke="var(--fish-line)"/><circle cx="${t==="osu"?75:79}" cy="122" r="5.5" fill="#13212b"/>`;
(o.marks||[]).forEach(m=>{s+=mark(m);});return `<svg viewBox="${o.vbK||"20 6 570 220"}" role="img" aria-label="${o.label||"シイラのイラスト"}">${s}</svg>`;};
Object.assign(SRC,{
shrKoj:{t:"児島俊平（1966）シイラの漁業生物学的研究．島根県水産試験場研究報告 第1号",u:"https://www.pref.shimane.lg.jp/industry/suisan/shinkou/suigi/publish/kenkyuhou/kenkyu01/"},
shrSak:{t:"Sakamoto R, Kojima S（1999）Review of dolphinfish biological and fishing data in Japanese waters．Scientia Marina 63(3-4):375-385",u:"https://doaj.org/article/d51710ea20c34a798c4ab7d79d55b8c6"},
shrKochi:{t:"高知県水産試験場「シイラ Coryphaena hippurus」（成果報告書・魚種別資料）",u:"https://www.pref.kochi.lg.jp/doc/seikahoukokusyo-aohon28/file_contents/shiira.pdf"},
shrToyama:{t:"阿部隼也「富山湾におけるシイラの生態と漁獲量変動要因を探る（情報提供）」富山県農林水産総合技術センター水産研究所（令和5年度）",u:"https://taffrc.pref.toyama.jp/nsgc/suisan/wp-content/uploads/sites/14/2024/09/%E4%BB%A4%E5%92%8C5%E5%B9%B4%E5%BA%A6%EF%BC%9A%E5%AF%8C%E5%B1%B1%E6%B9%BE%E3%81%AB%E3%81%8A%E3%81%91%E3%82%8B%E3%82%B7%E3%82%A4%E3%83%A9%E3%81%AE%E7%94%9F%E6%85%8B%E3%81%A8%E6%BC%81%E7%8D%B2%E9%87%8F%E5%A4%89%E5%8B%95%E8%A6%81%E5%9B%A0%E3%82%92%E6%8E%A2%E3%82%8B%EF%BC%88%E6%83%85%E5%A0%B1%E6%8F%90%E4%BE%9B%EF%BC%89.pdf"},
shrTottori:{t:"鳥取県水産試験場「シイラ漬け漁業」",u:"https://www.pref.tottori.lg.jp/92539.htm"},
shrShimane:{t:"島根県水産技術センター「夏のシイラは島根の味！」とびうお通信（2006）",u:"https://www.pref.shimane.lg.jp/industry/suisan/shinkou/umi_sakana/syun/6-7.data/tobics015.pdf"},
shrLin:{t:"Lin SJ, Chiang WC, Musyl MK ほか（2020）Movements and Habitat Use of Dolphinfish (Coryphaena hippurus) in the East China Sea．Sustainability 12(14):5793",u:"https://www.mdpi.com/2071-1050/12/14/5793"},
shrFb:{t:"FishBase「Coryphaena hippurus, Common dolphinfish」",u:"https://www.fishbase.se/summary/Coryphaena-hippurus.html"},
shrFbE:{t:"FishBase「Coryphaena equiselis, Pompano dolphinfish」",u:"https://www.fishbase.se/summary/Coryphaena-equiselis.html"},
shrBouz:{t:"市場魚貝類図鑑（ぼうずコンニャク）「シイラ」",u:"https://www.zukan-bouz.com/syu/%E3%82%B7%E3%82%A4%E3%83%A9"},
shrBouzE:{t:"市場魚貝類図鑑（ぼうずコンニャク）「エビスシイラ」",u:"https://www.zukan-bouz.com/syu/%E3%82%A8%E3%83%93%E3%82%B9%E3%82%B7%E3%82%A4%E3%83%A9"},
shrHonda:{t:"Honda釣り倶楽部 魚図鑑 シイラ",u:"https://www.honda.co.jp/fishing/picture-book/shiira/"},
shrHack:{t:"TSURI HACK 釣り物図鑑「シイラ｜その生態や釣り方」",u:"https://tsurihack.com/zukan_shiira/2"}
});
Object.assign(FIGS,{
"shr-body":()=>figKeysK("シイラの体（見分けのポイント）",{kind:"shiira",label:"番号付きのシイラの図",marks:[[1,52,66,40,22],[2,250,36,250,16],[3,546,72,560,24],[4,230,100,230,212],[5,54,134,110,212]]},
["<b>雄はおでこが張り出す</b>：成熟した雄は骨質の突起が目立つ（FishBase）","<b>頭から尾の近くまで続く背びれ</b>：とげはなく軟条58〜66本（同）","<b>深く切れ込んだ尾びれ</b>（模式図）","<b>体側の小さな黒い点</b>：青緑の背と黄色い腹（模式図）","<b>舌の歯の帯が小さく楕円形</b>：エビスシイラは大きく四角（FishBase）"],"模式図。釣り上げると体色が刻々と変わる（Honda）。"),
"shr-compare":()=>figPair("シイラの雄・雌とエビスシイラ",[["シイラ（雄）","シイラ科 シイラ属",{kind:"shiira",type:"osu",label:"シイラの雄の模式図"},"おでこが垂直に張り出す"],["シイラ（雌）","シイラ科 シイラ属",{kind:"shiira",type:"mesu",label:"シイラの雌の模式図"},"頭は丸くなだらか"],["エビスシイラ","シイラ科 シイラ属",{kind:"shiira",type:"ebi",label:"エビスシイラの模式図"},"体高が高い。背びれ軟条52〜59本。一回り小さい"]],"特徴はFishBase・ぼうずコンニャク。形は模式図。"),
"shr-grow":()=>figLine("年齢と尾叉長（日本近海）",[{n:"尾叉長",c:"var(--sea)",d:[[0,38],[1,68],[2,90],[3,108],[4,122]]}],["1歳","2歳","3歳","4歳","5歳"],"cm","児島（1966）の推定値（高知県水産試験場の資料による）。"),
"shr-temp":()=>figThermo("シイラと水温",[[17.8,"東シナ海の追跡で経験した最低水温（秋）"],[20,"産卵できる水温の下限"],[23,"同じ追跡で経験した最高水温"],[25,"はえ縄で最も多く掛かった水温の下限（25〜30℃）"]],"Lin ほか（2020）・高知県水産試験場・児島（1966）。"),
"shr-gear":()=>figBarsH("漁法別の漁獲割合（全国・1993〜95年）",[["定置網",24.9],["カツオ一本釣り",21.2],["まき網（主にシイラ漬け）",12.9,"var(--r3)"],["その他の釣り",10.3],["はえ縄",10.2],["その他の漁業",20.5,"var(--r2)"]],"%","Sakamoto & Kojima（1999）。年平均9,962t。"),
"shr-season":()=>figGantt("シイラの一年",[["産卵（南方）",[[4,8,"var(--r3)"]]],["流れ藻に稚魚",[[6,10,"var(--sea)"]]],["土佐湾のまき網",[[4,12]]],["鳥取の漬け漁",[[6,10]]],["富山湾の漁期",[[8,12]]],["旬",[[5,6,"var(--ochre)"],[10,12,"var(--ochre)"]]]],"産卵と漁期は高知・鳥取・富山の各試験場、稚魚は児島（1966）、旬はぼうずコンニャク。"),
"shr-life":()=>figLifeG("シイラの一生",[["卵","沖の表層","春〜夏","20℃以上の海で浮く卵を産む。2〜3日でふ化"],["稚魚","流れ藻の下","6〜10月","小さな甲殻類、のちに小魚を食べる"],["若魚","沿岸の表層","夏〜秋","30〜60cm。黒潮・対馬暖流で北上"],["成魚","沖の表層","1〜2歳で成熟","60cm以上で成熟。秋に南へ戻る"]])
});
FISH.push({
id:"shiira",name:"シイラ",kana:"しいら 鱪 シイラ マンビキ マンリキ マンサク トウヤク ヒス マンビカー コッパヅラ マヒマヒ mahi-mahi dolphinfish",
sci:"Coryphaena hippurus",author:"Linnaeus, 1758",
en:"Common dolphinfish, Mahi-mahi",family:"シイラ科 シイラ属",
base:"本州中部の沖〜沿岸の表層（相模湾・駿河湾・土佐湾・日本海西部）",
hero:{kind:"shiira"},heroCap:"張り出したおでこは雄のしるし",
rating:[0,0,0,0,1,2,3,3,3,3,1,0],spawn:[4,5,6,7,8],
lead:"夏の沖を群れで走る大型の回遊魚。1年で40cm、5年で1mを超える早熟・早成長の魚だ。浮き物の下に集まる習性を使い、竹の筏で集めて網で獲る「シイラ漬け」が今も続く。",
profileSrc:["shrBouz","shrFb","shrHonda","shrKochi"],
profile:[
["和名","シイラ（鱪）[確]"],
["学名","<i>Coryphaena hippurus</i> Linnaeus, 1758 [確]"],
["英名","Common dolphinfish・Mahi-mahi [確]"],
["分類","シイラ科 シイラ属 [確]"],
["大きさ","よく見るのは1m前後。最大2.1m・40kg [確]"],
["寿命","最高4歳の記録（世界）[確]"],
["旬","晩春〜初夏と秋〜冬 [確]"],
["主な釣り方","船からのルアー・泳がせ、磯や堤防からのルアー [確]"]
],
sections:[
{h:"分類と名前",html:`
<p>シイラ科は1属2種だけの小さな科 [確]。</p>
<p><b>仲間。</b>もう1種はエビスシイラ [確]。</p>
<p><b>名前の由来。</b>皮が硬く身が薄いので「粃（しいな）」から [説]。</p>
<p><b>漢字。</b>「鱪」は暑い時期によく獲れることから [説]。</p>
<p><b>マヒマヒ。</b>ハワイ語で「とても強い」[確]。</p>
<p><b>縁起名。</b>山陰ではマンサク（万作）、引きの強さからマンリキ [確]。</p>
<p><b>英名。</b>dolphinfish。船に並んで泳ぐ姿から [説]。</p>
<p class="note">地方名は50以上ある（ぼうずコンニャク）[確]。</p>`,src:["shrBouz","shrTottori","shrHonda"]},
{h:"形態と見分け方",html:`
<figure class="fig" data-fig="shr-body"></figure>
<p><b>体形。</b>細長く平たい。後ろほど細い [確]。</p>
<p><b>背びれ。</b>目の上から尾の近くまで続く [確]。</p>
<p><b>雄と雌。</b>雄は成長するとおでこが張り出す [確]。</p>
<p><b>色。</b>背は青緑、腹は黄色。小さな黒点が散る [確]。</p>
<p><b>色の変化。</b>釣り上げると刻々と色が変わる [確]。</p>
<figure class="fig" data-fig="shr-compare"></figure>
<p><b>エビスシイラ。</b>体高が高く、背びれの軟条が少ない [確]。</p>
<p><b>舌の歯。</b>本種は小さな楕円。エビスシイラは大きな四角 [確]。</p>
<p class="note">エビスシイラはシイラの若魚や雌と間違われやすい [確]。</p>`,src:["shrFb","shrFbE","shrBouz","shrBouzE","shrHonda"]},
{h:"分布と生息環境",html:`
<p><b>世界。</b>北緯50度〜南緯40度の暖かい海 [確]。</p>
<p><b>国内。</b>北海道〜九州、琉球列島、小笠原 [確]。</p>
<p><b>すむ層。</b>表層。多くは水深20mより浅い [確]。</p>
<p><b>夜と昼。</b>東シナ海では昼の8割以上を水深5m以浅で過ごした [確]。</p>
<p><b>最大深度。</b>同じ追跡で約94m [確]。</p>
<p><b>回遊。</b>初夏に北上し、秋に南下する [確]。</p>
<p><b>日本海。</b>対馬暖流に乗り、北海道まで来る [確]。</p>
<figure class="fig" data-fig="shr-temp"></figure>
<p class="note">はえ縄の記録では21〜30℃の海で獲れた（児島 1966）[確]。</p>`,src:["shrBouz","shrLin","shrKochi","shrKoj"]},
{h:"生活史",html:`
<p><b>産卵。</b>20℃以上の沖で、春〜夏に何回も産む [確]。</p>
<p><b>卵の数。</b>1回に8万〜100万粒 [確]。</p>
<p><b>卵。</b>直径約1.5mmで浮く。2〜3日でふ化 [確]。</p>
<p><b>稚魚。</b>6〜10月、流れ藻の下で見つかる [確]。</p>
<figure class="fig" data-fig="shr-grow"></figure>
<p><b>成長。</b>1歳38cm、3歳90cm、5歳122cm [確]。</p>
<p><b>成熟。</b>尾叉長60cmを超えると成熟（日本近海）[確]。</p>
<p><b>富山湾。</b>9〜12月は雌雄とも成熟した魚がいなかった [確]。</p>
<figure class="fig" data-fig="shr-life"></figure>
<p class="note">日本近海のどこで産卵するかは要確認。</p>`,src:["shrKochi","shrHonda","shrKoj","shrToyama","shrFb"]},
{h:"食性と行動",html:`
<p><b>獲物。</b>胃の中身は重さで約95%が魚 [確]。</p>
<p><b>そのほか。</b>甲殻類が約5%。イカも食べる [確]。</p>
<p><b>成長と餌。</b>小さいうちはカイアシ類、のちに魚へ [確]。</p>
<p><b>浮き物。</b>流木や流れ藻に集まり、そこの小魚を食べる [説]。</p>
<p><b>朝夕。</b>明け方と夕方に潜り方が大きく変わった [確]。</p>
<p><b>理由。</b>上下に動く餌を追うためと考えられる [説]。</p>
<figure class="fig" data-fig="shr-season"></figure>
<p class="note">児島（1966）は986尾の胃を調べた [確]。</p>`,src:["shrKoj","shrFb","shrLin","shrHonda"]}
],
calSrc:["shrHonda","shrKochi","shrToyama","shrTottori"],
calendar:{rows:[
["1","南の海","—","—","×","—"],
["2","南の海","—","—","×","—"],
["3","南の海","—","—","×","—"],
["4","北上の始まり","黒潮沿いの沖","中〜大","×","—"],
["5","北上","沖の潮目","中〜大","△","船のルアー"],
["6","北上・旬","沖の潮目・浮き物","中〜大","○","船のルアー・泳がせ"],
["7","群れが沿岸へ","浮き物・潮目","小〜大","◎","船のルアー・ショア"],
["8","群れが多い","浮き物・磯・堤防先","小〜大","◎","ルアー・泳がせ"],
["9","群れが多い","浮き物・磯・堤防先","小〜大","◎","ルアー・泳がせ"],
["10","南下の始まり","沖の浮き物","中〜大","◎","船のルアー"],
["11","南下","沖","中","△","船のルアー"],
["12","南の海","—","—","×","—"]],
note:"釣期は夏〜秋（Honda）[確]。漁期は各県の試験場 [確]。本州中部の月ごとの評価は経験則 [経]。"},
tactics:[
["船のキャスティング","6〜10月","沖の潮目・流木・パヤオ","日中","表層","PEラインのルアータックル","トップ・ミノー","浮き物を見つけて投げる [経]"],
["船の泳がせ","6〜10月","沖の浮き物まわり","日中","表層","泳がせ仕掛け","活きイワシ","Hondaが勧める餌釣り [確]"],
["ショアのルアー","7〜9月","黒潮が当たる磯・堤防先・サーフ","朝夕","表層","遠投できるルアータックル","メタルジグ・トップ","ベイトが岸に寄ったときだけ [確]"],
["投げ釣り（餌）","—","—","—","—","—","—","表層を泳ぐ魚で、底の投げ釣りでは狙えない [説]"]],
tacticsNote:"群れなら連続で掛かる（TSURI HACK）[確]。磯ではライフジャケットと磯靴が必須 [確]。",
logic:[
{q:"「流木や浮き物の下にシイラがいる」",v:"裏付けあり",c:"k",a:"浮き物に集まる習性を、シイラ漬けとして漁に使っている。",src:["shrTottori","shrSak","shrKoj"]},
{q:"「シイラは昼に表層で食う」",v:"裏付けあり",c:"k",a:"昼の8割以上を水深5m以浅で過ごした。",src:["shrLin"]},
{q:"「水温が高い年は釣れる」",v:"一部あり",c:"s",a:"富山湾では7月の水温と漁獲に正の相関（R=0.69）。",src:["shrToyama"]},
{q:"「おでこの張った大物は雄」",v:"裏付けあり",c:"k",a:"成熟した雄は頭の前に骨質の突起ができる。",src:["shrFb","shrBouz"]},
{q:"「1匹掛けたら群れが続く」",v:"経験則のみ",c:"e",a:"群れで行動する。連続で掛かる理屈を測った研究は未確認。",src:["shrHack","shrFb"]}],
fishery:`
<p><b>全国。</b>1993〜95年の平均は年9,962t [確]。</p>
<figure class="fig" data-fig="shr-gear"></figure>
<p><b>シイラ漬け。</b>竹の筏に集めてまき網で囲む [確]。</p>
<p><b>歴史。</b>鳥取では天正年間（1573〜91）に釣りの記録 [確]。</p>
<p><b>高知。</b>1987年1,764tが最多。2012年以降は800〜1,000t [確]。</p>
<p><b>富山湾。</b>2023年に過去最多の2,452t [確]。</p>
<p><b>島根。</b>年500〜1,000tを漁獲 [確]。</p>
<p><b>評価。</b>IUCNは「低懸念」（LC）。国の資源評価は要確認 [確]。</p>`,
fisherySrc:["shrSak","shrTottori","shrKochi","shrToyama","shrShimane","shrFb"],
food:`
<p><b>旬。</b>産卵前の晩春〜初夏と秋〜冬 [確]。</p>
<p><b>身。</b>淡いピンクで癖が少ない [確]。</p>
<p><b>料理。</b>刺身・ムニエル・フライ・干物 [確]。</p>
<p><b>地域差。</b>新潟・山形では刺身で好まれる [確]。</p>
<p><b>注意。</b>ヒスタミンが早くでき、加熱でも消えない [確]。</p>
<p><b>扱い。</b>すぐ締めて冷やす。皮に腸炎ビブリオ [確]。</p>
<p class="note">海外ではシガテラの報告がある（FishBase）[確]。</p>`,
foodSrc:["shrBouz","shrHonda","shrShimane","shrFb"],
stories:[
{h:"天正からの記録",b:"鳥取では天正年間（16世紀）にシイラ釣りの記録がある。",f:"網の試験は1901年から。今は3地区だけが漬け漁を続ける。",src:["shrTottori"],c:"確"},
{h:"5年で人の背丈",b:"1歳で38cm、5歳で122cmに育つ。",f:"世界の最高年齢は4歳という記録。",src:["shrKochi","shrFb"],c:"確"},
{h:"富山湾で過去最多",b:"2023年、富山県の漁獲は2,452tで記録上最多だった。",f:"7月の北の日本海の水温と相関がある。",src:["shrToyama"],c:"確"},
{h:"ハワイへ輸出",b:"島根の冷凍フィレはマヒマヒとしてハワイに送られた。",f:"2000年代初めまで続いた。",src:["shrShimane"],c:"確"},
{h:"3℃の壁",b:"東シナ海で追跡したシイラは、表面水温から約3℃以内の層にとどまった。",f:"深く潜っても冷たい層は避ける。",src:["shrLin"],c:"確"},
{h:"縁起のよい万作",b:"山陰ではマンサク（万作）と呼ぶ。",f:"引きが強いのでマンリキ（万力）とも。",src:["shrTottori","shrBouz"],c:"確"}],
mysteries:[
"日本近海の産卵場ははっきりしない",
"なぜ浮き物に集まるのかは説が分かれる [説]",
"富山湾の漁獲が増えた理由は研究中",
"日本の群れの寿命は要確認",
"東シナ海と台湾の回遊のつながりは未解明"],
mysterySrc:["shrKoj","shrToyama","shrLin","shrFb"],
allSrc:["shrKoj","shrSak","shrKochi","shrToyama","shrTottori","shrShimane","shrLin","shrFb","shrFbE","shrBouz","shrBouzE","shrHonda","shrHack"]
});
