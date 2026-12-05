DRAW.kurosagi=function(o){const id="gks"+(++gid),F=`fill="var(--fin)" stroke="var(--fish-line)" stroke-width="1" stroke-linejoin="round"`;let s=`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a9578"/><stop offset=".4" stop-color="#d9dde0"/><stop offset="1" stop-color="#f4f6f7"/></linearGradient></defs><path ${F} d="M462,118 C500,96 540,62 584,40 C570,80 562,104 548,126 C562,148 570,172 584,212 C540,190 500,156 462,134 Z"/><path fill="var(--fin)" stroke="var(--fish-line)" stroke-width="1" d="M150,62 L170,10 L186,58 L200,14 L214,56 L232,26 L246,60 L262,40 L276,64 L320,60 C360,62 400,78 424,94 L380,92 Z"/><path d="M170,10 L186,58 L200,14 L214,56 L232,26" fill="none" stroke="#2a2a2a" stroke-width="3"/><path ${F} d="M300,188 L318,214 L334,190 C370,190 410,170 430,152 L380,166 Z"/><path d="M40,124 C60,96 110,64 170,54 C250,44 340,66 410,96 C440,108 462,118 466,126 C462,136 440,146 410,158 C340,186 250,204 170,198 C110,192 64,164 40,132 Z" fill="url(#${id})" stroke="var(--fish-line)" stroke-width="1.3"/><path d="M184,190 L196,236 L214,190 Z" fill="#e8c640" stroke="var(--fish-line)" stroke-width="1"/><path d="M196,236 L201,214 L209,214" fill="none" stroke="#222" stroke-width="3"/><path ${F} d="M150,126 C176,112 210,112 232,124 C210,136 176,138 152,132 Z"/><path d="M112,74 C96,104 96,150 116,182" fill="none" stroke="var(--fish-line)" stroke-width="1.2" opacity=".6"/>`;s+=o.ext?`<path d="M44,124 C34,134 22,150 16,164 L30,170 C36,156 46,142 52,134 Z" fill="#cfcfc4" stroke="var(--fish-line)" stroke-width="1.1"/>`:`<path d="M40,128 L58,132" stroke="var(--fish-line)" stroke-width="1.2"/>`;s+=`<circle cx="84" cy="108" r="15" fill="var(--eye)" stroke="var(--fish-line)" stroke-width="1.1"/><circle cx="83" cy="108" r="9" fill="#13212b"/><circle cx="80" cy="105" r="2.4" fill="#fff"/>`;(o.marks||[]).forEach(k=>{s+=mark(k);});return `<svg viewBox="${o.vbK||"0 0 600 244"}" role="img" aria-label="${o.label||"クロサギのイラスト"}">${s}</svg>`;};
GROUPS.find(g=>g.id==="suna").f.push("クロサギ科");
Object.assign(SRC,{
ksgBouz:{t:"市場魚貝類図鑑（ぼうずコンニャク）「クロサギ」",u:"https://www.zukan-bouz.com/syu/%E3%82%AF%E3%83%AD%E3%82%B5%E3%82%AE"},
ksgFb:{t:"FishBase「Gerres equulus」",u:"https://www.fishbase.se/summary/Gerres-equulus.html"},
ksgWj:{t:"ウィキペディア日本語版「クロサギ (魚)」",u:"https://ja.wikipedia.org/wiki/%E3%82%AF%E3%83%AD%E3%82%B5%E3%82%AE_(%E9%AD%9A)"},
ksgWe:{t:"Wikipedia英語版「Japanese silver-biddy」",u:"https://en.wikipedia.org/wiki/Japanese_silver-biddy"},
ksgFam:{t:"ウィキペディア日本語版「クロサギ科」",u:"https://ja.wikipedia.org/wiki/%E3%82%AF%E3%83%AD%E3%82%B5%E3%82%AE%E7%A7%91"},
ksgIwa:{t:"Iwatsuki Y, Kimura S, Yoshino T（1999）Ichthyological Research 46(4)（FishBase掲載の主要文献。G. oyena などと区別）",u:"https://www.fishbase.se/summary/Gerres-equulus.html"},
ksgAge:{t:"Iqbal KM, Masuda Y, Suzuki H, Shinomiya A（2006）Age and growth of the Japanese silver-biddy, Gerres equulus, in western Kyushu, Japan. Fisheries Research 77(1):45-52",u:"https://doi.org/10.1016/j.fishres.2005.10.001"},
ksgRep:{t:"Iqbal KM, Ohtomi J, Suzuki H（2007）Reproductive biology of the Japanese silver-biddy, Gerres equulus, in western Kyushu, Japan. Fisheries Research 83(2-3):145-150",u:"https://doi.org/10.1016/j.fishres.2006.09.019"},
ksgBF:{t:"イクバル・鈴木・大富・増田（2008）八代海産クロサギのバッチ産卵数. 水産増殖 56(3):409-413",u:"https://www.jstage.jst.go.jp/article/aquaculturesci/56/3/56_409/_article/-char/ja"},
ksgLW:{t:"Iqbal KM, Suzuki H（2009）Length-weight relationships and condition factor of the Japanese silver-biddy in the Yatsushiro Sea. J. Appl. Ichthyol. 25:219-222",u:"https://doi.org/10.1111/j.1439-0426.2008.01207.x"},
ksgShim:{t:"Fujita S ほか（2002）Species composition and seasonal occurrence of fish larvae and juveniles in the Shimanto Estuary, Japan. Fisheries Science 68(2):364-370",u:"https://www.jstage.jst.go.jp/article/fishsci1994/68/2/68_2_364/_article/-char/en"},
ksgTh:{t:"TSURI HACK「市場価値ゼロの魚『クロサギ』を釣って食べてみた」",u:"https://tsurihack.com/9469"},
ksgDaiwa:{t:"ダイワ「カレイ、シロギスをちょい投げ仕掛けで釣る」",u:"https://www.daiwa.com/jp/beginner/place/karei_shirogisu_nage"}
});
Object.assign(FIGS,{
"ksg-body":()=>figKeysK("クロサギの体（見分けのポイント）",{kind:"kurosagi",ext:true,vbK:"0 -16 600 264",label:"番号付きのクロサギの図",marks:[[1,24,160,40,226],[2,84,108,70,30],[3,200,30,290,10],[4,200,226,290,232],[5,560,60,560,10]]},
["<b>口が下へ筒のように伸びる</b>。砂ごと餌を吸う（ぼうずコンニャク）","<b>目がとても大きい</b>（ぼうずコンニャク）","<b>背びれの先が黒い</b>。とげは9本（Wikipedia・FishBase）","<b>腹びれが黄色</b>で黒い帯が入る（FishBase）","<b>深く切れ込んだ尾</b>（模式図）"],"模式図。①は口を伸ばした状態。ふだんは口を引っ込めている。"),
"ksg-compare":()=>figPair("クロサギと似た魚",[["クロサギ","クロサギ科 クロサギ属",{kind:"kurosagi",label:"クロサギの模式図"},"銀色で背が高い。目が大きく背びれの先が黒い"],["ヒイラギ","ヒイラギ科",{kind:"hiiragi",label:"ヒイラギの模式図"},"もっと丸く小さい。ぬめりが強い"],["シロギス","キス科",{kind:"kisu",label:"シロギスの模式図"},"細長い。同じ砂地で一緒に釣れる"]],"ダイミョウサギとはよく似る。背びれのとげの数で分ける（ウィキペディア）。ヒイラギ・シロギスは本図鑑のページによる。"),
"ksg-size":()=>figBarsH("クロサギの大きさ（文献ごと）",[["成熟の最小（九州西部・メス）",14.1,"var(--r3)"],["最大の標準体長（FishBase）",23.2,"var(--sea)"],["ふつうの大きさ（全長）",25,"var(--r2)"]],"cm","成熟はIqbalほか（2007）、全長はぼうずコンニャク。標準体長は尾びれを含まない長さ。"),
"ksg-season":()=>figGantt("クロサギの一年（文献ごと）",[["産卵期（九州西部）",[[6,9,"var(--r3)"]]],["太りぐあいが高い（八代海）",[[6,9,"var(--ochre)"]]],["旬（脂がのる）",[[4,7,"var(--sea)"]]]],"産卵はIqbalほか（2007）・同（2008）、太りぐあいはIqbal・Suzuki（2009）、旬はぼうずコンニャク。本州中部の時期は要確認。"),
"ksg-fec":()=>figBarsH("1回に産む卵の数（八代海）",[["少ない例",1.5,"var(--r3)"],["多い例",9.2,"var(--r2)"]],"万粒","イクバルほか（2008）。体が大きいほど多い。産卵期前半（6〜7月）のほうが多い。"),
"ksg-life":()=>figLifeG("クロサギの一生",[["卵・仔魚","沿岸の海（詳細は要確認）","—","夏に何度も産む"],["稚魚","河口・アマモ場","数cm","四万十川河口で最多の稚魚"],["若魚","内湾・河口の砂泥地","〜14cm","岸近くで育つ"],["成魚","内湾・沿岸の砂地","〜25cm","約2歳で成熟。最高10歳"]])
});
FISH.push({
id:"kurosagi",name:"クロサギ",kana:"くろさぎ 黒鷺 アマギ アメ アゴナシ ムギメシ 黒鶏魚 Japanese silver-biddy",
sci:"Gerres equulus",author:"Temminck & Schlegel, 1844",
en:"Japanese silver-biddy",family:"クロサギ科 クロサギ属",
base:"本州中部太平洋側（相模湾〜遠州灘・浜名湖）の内湾・河口の砂泥地",
hero:{kind:"kurosagi"},heroCap:"銀色の平たい体。大きな目と黒い背びれの先",
rating:[0,0,1,2,2,3,3,3,3,2,1,0],spawn:[6,7,8,9],
lead:"口を筒のように伸ばし、砂の中の餌を吸う魚。内湾や河口の砂地にすみ、キス釣りやハゼ釣りで混じる。白身でくせがなく、刺身や塩焼きがうまい。",
profileSrc:["ksgBouz","ksgFb","ksgWe","ksgRep","ksgAge"],
profile:[
["和名","クロサギ（黒鷺）[確]"],
["学名","<i>Gerres equulus</i> [確]"],
["英名","Japanese silver-biddy [確]"],
["分類","クロサギ科 クロサギ属 [確]"],
["大きさ","ふつう全長25cm前後。最大標準体長23.2cm [確]"],
["寿命","九州西部で最高10歳 [確]"],
["産卵期","九州西部で6〜9月 [確]。本州中部は要確認"],
["主な釣り方","ちょい投げ・投げ釣り。キス・ハゼ釣りの外道 [経]"]
],
sections:[
{h:"分類と名前",html:`
<p>クロサギ科クロサギ属 [確]。</p>
<p><b>目。</b>本によりスズキ目・ニザダイ目などに分かれる [確]。</p>
<p><b>仲間。</b>日本にはクロサギ属とタイワンサギ属がいる [確]。</p>
<p><b>整理。</b>1999年に似た種と分けて記載し直された [確]。</p>
<p><b>記載。</b>シーボルトの標本をもとに名付けられた [確]。</p>
<p><b>和名。</b>伸びる口がサギのくちばしに似るためか [説]。</p>
<p><b>黒。</b>腹の中の膜が黒いためとの見方もある [説]。</p>
<p><b>地方名。</b>アマギ（高知）、アゴナシ、ムギメシなど [確]。</p>
<p class="note">鳥のクロサギとは無関係。名前が同じだけ [経]。</p>`,src:["ksgBouz","ksgFam","ksgIwa"]},
{h:"形態と見分け方",html:`
<figure class="fig" data-fig="ksg-body"></figure>
<p><b>体形。</b>平たく背の高い木の葉形 [確]。</p>
<p><b>色。</b>背はうす茶、体の横は銀白色 [確]。</p>
<p><b>口。</b>上あごが前下方へ大きく伸びる [確]。</p>
<p><b>ひれ。</b>背びれは9棘10軟条。尻びれは3棘7〜8軟条 [確]。</p>
<p><b>帯。</b>若魚や大きな個体に斜めの暗い帯が6〜8本 [確]。</p>
<p><b>鱗。</b>ざらつき、はがれやすい [確]。</p>
<figure class="fig" data-fig="ksg-compare"></figure>
<p><b>ダイミョウサギ。</b>よく似て、市場でも分けないことが多い [確]。</p>
<p class="note">口を伸ばした姿は生きているときに見やすい [経]。</p>`,src:["ksgBouz","ksgFb","ksgWj","ksgFam"]},
{h:"分布と生息環境",html:`
<p><b>日本。</b>千葉県外房〜九州の太平洋側、佐渡以南の日本海側 [確]。</p>
<p><b>南限。</b>屋久島まで。奄美より南にはいない [確]。</p>
<p><b>海外。</b>朝鮮半島南部 [確]。</p>
<p><b>すみか。</b>内湾・河口の砂泥地。汽水にも入る [確]。</p>
<p><b>深さ。</b>浅い所の底近く [確]。</p>
<p><b>隠れ方。</b>驚くと砂や泥にもぐることがある [確]。</p>
<p class="note">本州中部での数の多さや季節移動は知見乏しい（要確認）。</p>`,src:["ksgBouz","ksgWj","ksgFb"]},
{h:"生活史",html:`
<figure class="fig" data-fig="ksg-season"></figure>
<p><b>産卵期。</b>九州西部で6〜9月 [確]。</p>
<p><b>産み方。</b>夏の間に何度も産む [確]。</p>
<p><b>卵の数。</b>1回に約1.5万〜9.2万粒 [確]。</p>
<p><b>時期の差。</b>同じ年齢なら前半（6〜7月）に多く産む [確]。</p>
<figure class="fig" data-fig="ksg-fec"></figure>
<p><b>成熟。</b>メスは標準体長14.1cmから。約2歳 [確]。</p>
<p><b>成長。</b>メスのほうがやや速く育つ [確]。</p>
<p><b>寿命。</b>九州西部で雌雄とも最高10歳 [確]。</p>
<p><b>稚魚。</b>四万十川河口では稚魚の約2割を占め最多 [確]。</p>
<p><b>育つ場所。</b>アマモ場が大事な育ち場とされる [確]。</p>
<figure class="fig" data-fig="ksg-size"></figure>
<figure class="fig" data-fig="ksg-life"></figure>
<p class="note">数字は九州・四国の値。本州中部は要確認。</p>`,src:["ksgRep","ksgBF","ksgAge","ksgShim","ksgWj"]},
{h:"食性と行動",html:`
<p><b>食べ物。</b>底の小さな動物と藻類 [確]。</p>
<p><b>主な餌。</b>甲殻類など [確]。</p>
<p><b>食べ方。</b>口を伸ばし、砂や泥から餌をこし取る [確]。</p>
<p><b>暮らし。</b>浅い所の底近くを泳ぐ [確]。</p>
<p><b>群れ。</b>小さな群れで動くことが多い [経]。</p>
<p class="note">何をどれだけ食べるかの詳しい研究は知見乏しい。</p>`,src:["ksgWj","ksgBouz","ksgFam"]}
],
calSrc:["ksgRep","ksgLW","ksgBouz"],
calendar:{rows:[
["1","越冬","やや深い所","中","×","ほぼ釣れない"],
["2","越冬","やや深い所","中","×","ほぼ釣れない"],
["3","接岸?","内湾","中","△","ちょい投げ"],
["4","摂餌","内湾・河口","中","○","ちょい投げ"],
["5","摂餌","内湾・河口","中","○","ちょい投げ"],
["6","産卵期","内湾・河口","中〜大","◎","ちょい投げ・投げ"],
["7","産卵期","内湾・河口","中〜大","◎","ちょい投げ・投げ"],
["8","産卵期","内湾・河口","小〜大","◎","ちょい投げ・投げ"],
["9","産卵期","内湾・河口","小〜大","◎","ちょい投げ・投げ"],
["10","摂餌","内湾・河口","小〜中","○","ちょい投げ"],
["11","移動?","内湾","中","△","ちょい投げ"],
["12","越冬","やや深い所","中","×","ほぼ釣れない"]],
note:"産卵期は九州西部の値 [確]。本州中部の釣期と冬の居場所は推測 [経]。"},
tactics:[
["ちょい投げ","4〜10月","内湾の砂浜・河口・港の砂地","朝夕・日中","底","2〜3mの竿・小型スピニング・L型テンビン","アオイソメ・ジャリメを短く","針は小さめの流線型。口が小さい [経]"],
["投げ釣り","6〜9月","遠浅の内湾の砂浜","朝夕","底","3.9〜4.2mの投げ竿・オモリ20〜25号（要確認）","ジャリメ・アオイソメ","キス仕掛けで混じる。ゆっくり引く [経]"],
["ハゼ・キスの外道","夏〜秋","河口・汽水の砂泥地","日中","底","ハゼ用ののべ竿・ちょい投げ","ゴカイ類","汽水に入る性質に合う [説]"],
["ウキ釣り（底すれすれ）","夏","港・岸壁の砂地","日中","底すれすれ","磯竿1号・小型ウキ","アミエビ・ゴカイ","底の餌をついばむ性質に合う [説]"],
["サビキ","—","港","—","—","—","—","群れの小魚狙いでは釣れにくい（要確認）"]],
tacticsNote:"口が小さく、アタリが小さい [経]。キス用の小さな針が合う [経]。エサのたらしはキス用と同じ1cmほどが目安 [経]。鱗がはがれやすいので、持ち帰るならすぐ氷で冷やす [確]。",
logic:[
{q:"「口がよく伸びる」",v:"裏付けあり",c:"k",a:"上あごの骨の仕組みで前に伸ばせる。砂の中の餌を食べるため。",src:["ksgFam","ksgWj"]},
{q:"「キス釣りの外道」",v:"一部あり",c:"s",a:"同じ浅い砂地にすむ。ただ汽水や泥まじりの所により多い。",src:["ksgWj","ksgBouz"]},
{q:"「夏に脂がのる」",v:"一部あり",c:"s",a:"肥満度は6〜9月に高い。だが盛夏の産卵後は味が落ちやすい。",src:["ksgLW","ksgBouz"]},
{q:"「小魚だからすぐ育つ」",v:"否定的",c:"s",a:"九州では10歳の個体がいる。成熟まで約2年かかる。",src:["ksgAge","ksgWj"]},
{q:"「河口は子どもの育ち場」",v:"裏付けあり",c:"k",a:"四万十川河口で最も多い稚魚。アマモ場が大事とされる。",src:["ksgShim"]}],
fishery:`
<p><b>漁法。</b>底びき網・定置網・刺し網 [確]。</p>
<p><b>産地。</b>静岡県より西 [確]。</p>
<p><b>九州。</b>南日本の沿岸漁業の主な対象の一つ [確]。</p>
<p><b>市場。</b>関東では入荷が少なく安い [確]。</p>
<p><b>資源評価。</b>国の評価対象としての情報は確認できない（要確認）。</p>
<p><b>保全。</b>国際評価は未評価 [確]。</p>
<p class="note">遊漁の体長制限などは都県・漁協ごとに確認（要確認）。</p>`,
fisherySrc:["ksgBouz","ksgBF","ksgFb"],
food:`
<p><b>身。</b>くせのない白身。皮は薄い [確]。</p>
<p><b>旬。</b>春〜夏。産卵後は味が落ちやすい [確]。</p>
<p><b>生。</b>鮮度がよければ刺身がうまい [確]。</p>
<p><b>料理。</b>塩焼き・煮つけ・唐揚げ・なめろう [確]。</p>
<p><b>沖縄風。</b>豆腐と煮る「まーす煮」にも [確]。</p>
<p><b>卵。</b>卵巣はおいしいとされる [確]。</p>
<p><b>注意。</b>身が黒ずみやすく、皮の下に少し臭み [確]。</p>
<p class="note">焼くと水分が出て身が縮みやすい [経]。</p>`,
foodSrc:["ksgBouz","ksgTh"],
stories:[
{h:"麦飯という名",b:"和歌山ではムギメシと呼ぶ。",f:"麦の季節の晩春〜初夏に脂がのるため。",src:["ksgBouz"],c:"確"},
{h:"アマギが本命だった",b:"高知の呼び名はアマギ。",f:"田中茂穂はこれを標準和名とした。",src:["ksgBouz"],c:"確"},
{h:"河口の稚魚の王者",b:"四万十川河口の稚魚調査で最多。",f:"4万9千尾余りの約2割がクロサギ。",src:["ksgShim"],c:"確"},
{h:"シーボルトの魚",b:"シーボルトが持ち帰った標本で記載。",f:"『日本動物誌』の魚の一つ。",src:["ksgBouz"],c:"確"},
{h:"小さくても10歳",b:"25cmほどの魚だが寿命は長い。",f:"九州西部で雌雄とも最高10歳。",src:["ksgAge"],c:"確"},
{h:"春と夏で卵の数が違う",b:"産卵期の前半ほど卵が多い。",f:"同じ年齢で比べた結果。",src:["ksgBF"],c:"確"}],
mysteries:[
"本州中部での産卵期と産卵場所は要確認",
"冬にどこで過ごすかは知見乏しい",
"何をどれだけ食べるかの詳細は知見乏しい",
"ダイミョウサギとのすみ分けは要確認",
"稚魚がどこから河口へ入るかは知見乏しい"],
mysterySrc:["ksgRep","ksgShim","ksgWj"],
allSrc:["ksgBouz","ksgFb","ksgWj","ksgWe","ksgFam","ksgIwa","ksgAge","ksgRep","ksgBF","ksgLW","ksgShim","ksgTh","ksgDaiwa"]
});
