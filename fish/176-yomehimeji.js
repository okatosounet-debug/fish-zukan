DRAW.yomehimeji=function(o){const c="gym"+(++gid),D="#3b3128",F=`fill="#efe4d6" stroke="var(--fish-line)" stroke-width="1" stroke-linejoin="round"`;let s=`<defs><linearGradient id="${c}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b59a82"/><stop offset=".45" stop-color="#eadccd"/><stop offset="1" stop-color="#fbf6f0"/></linearGradient></defs><path ${F} d="M500,116 L586,82 L572,120 L500,120 Z"/><path ${F} d="M500,124 L586,158 L572,120 L500,120 Z"/>`;[.25,.5,.75].forEach(u=>{s+=`<path d="M${500+86*u},${116-34*u} L${500+72*u},120 M${500+86*u},${124+34*u} L${500+72*u},120" stroke="${D}" stroke-width="5" opacity=".75"/>`;});s+=`<path ${F} d="M170,88 L190,58 L205,56 L240,88 Z"/><path d="M186,62 L190,58 L205,56 L214,66 Z" fill="${D}"/><path ${F} d="M300,93 L320,74 L368,76 L380,99 Z"/><path d="M316,78 L320,74 L368,76 L372,84 Z" fill="${D}"/><path ${F} d="M322,148 L332,164 L376,160 L386,142 Z"/><path ${F} d="M150,150 L160,170 L186,150 Z"/><path d="M156,156 L176,152 M160,164 L172,158" stroke="${D}" stroke-width="2.4"/><path d="M30,122 C40,100 80,88 140,86 C240,84 380,96 480,110 L505,114 L505,126 L480,130 C380,146 240,154 140,152 C80,150 40,140 30,122 Z" fill="url(#${c})" stroke="var(--fish-line)" stroke-width="1.3"/><path d="M34,116 C60,108 90,104 130,106 C240,110 380,112 504,116" fill="none" stroke="#6a4a34" stroke-width="7" stroke-linecap="round" opacity=".8"/>`;[[150,128],[190,96],[214,132],[250,98],[282,134],[318,102],[352,132],[392,104],[430,126],[460,110],[170,138],[300,120]].forEach(p=>{s+=`<circle cx="${p[0]}" cy="${p[1]}" r="4.2" fill="#a0533a" opacity=".7"/>`;});s+=`<path d="M110,124 C130,116 160,120 172,130 C156,138 130,138 112,132 Z" fill="#efe4d6" stroke="var(--fish-line)" stroke-width="1"/><path d="M104,98 C96,114 98,134 108,146" fill="none" stroke="var(--fish-line)" stroke-width="1.1" opacity=".7"/><path d="M30,122 L52,125" stroke="var(--fish-line)" stroke-width="1.5"/><path d="M44,132 C46,150 52,162 62,172 M50,132 C54,148 62,158 74,166" fill="none" stroke="#e6c235" stroke-width="3.2" stroke-linecap="round"/><circle cx="76" cy="108" r="9" fill="var(--eye)" stroke="var(--fish-line)" stroke-width="1.1"/><circle cx="76" cy="108" r="4.2" fill="#13212b"/>`;(o.marks||[]).forEach(m=>{s+=mark(m);});return `<svg viewBox="${o.vbK||"0 50 600 130"}" role="img" aria-label="${o.label||"ヨメヒメジのイラスト"}">${s}</svg>`;};
Object.assign(SRC,{
ymhBouz:{t:"市場魚貝類図鑑（ぼうずコンニャク）「ヨメヒメジ」",u:"https://www.zukan-bouz.com/syu/%E3%83%A8%E3%83%A1%E3%83%92%E3%83%A1%E3%82%B8"},
ymhFb:{t:"FishBase「Upeneus tragula（Freckled goatfish）」",u:"https://www.fishbase.se/summary/Upeneus-tragula.html"},
ymhFbE:{t:"FishBase「Ecology - Upeneus tragula」（Sano・Shimizu・Nose 1984 ほかを引用）",u:"https://fishbase.se/Ecology/Upeneus_tragula"},
ymhFbG:{t:"FishBase「Population Growth - Upeneus tragula」（スエズ湾・ブルネイの成長式）",u:"https://www.fishbase.se/popdyn/PopGrowthList.php?ID=5443"},
ymhUG:{t:"Uiblein F, Gouws G（2014）Marine Biology Research 10(7):655-681（ヒメジ属の分子・形態による分類。FishBase掲載の主要文献）",u:"https://www.fishbase.se/summary/Upeneus-tragula.html"},
ymhAM:{t:"Australian Museum「Bartail Goatfish, Upeneus tragula」",u:"https://australian.museum/Bartail-Goatfish-Upeneus-tragula-Richardson-1846"},
ymhFoA:{t:"Fishes of Australia「Bartail Goatfish, Upeneus tragula」",u:"https://fishesofaustralia.net.au/Home/species/1197"},
ymhIsh:{t:"石田健次（1986）日本海南西海域におけるヒメジの底生生活期について. 日本水産学会誌 52(2):215-221",u:"https://www.jstage.jst.go.jp/article/suisan1932/52/2/52_2_215/_article/-char/ja"},
ymhAng:{t:"アングラーズ 釣果記録「ヨメヒメジ」（静岡県 片浜海岸・ぶっこみ釣り、2024年11月）",u:"https://anglers.jp/catches/6419870"}
});
Object.assign(FIGS,{
"ymh-body":()=>figKeysK("ヨメヒメジの体（見分けのポイント）",{kind:"yomehimeji",vbK:"0 24 600 196",label:"番号付きのヨメヒメジの図",marks:[[1,56,160,40,206],[2,120,106,130,40],[3,200,60,230,32],[4,548,100,560,40],[5,250,98,330,206]]},
["<b>下あごに黄色いひげが2本</b>（FishBase・Australian Museum）","<b>吻から目を通り尾へ続く暗い縦帯</b>（FishBase）","<b>背びれの先に大きな暗色斑</b>。第1・第2とも（Fishes of Australia）","<b>尾びれの上下に暗い横帯</b>（ぼうずコンニャク・同）","<b>体側に茶〜赤茶の斑点</b>が散る（ぼうずコンニャク）"],"模式図。夜は斑がまだらに濃くなる（Fishes of Australia）。"),
"ymh-compare":()=>figPair("ヨメヒメジと似た魚",[["ヨメヒメジ","ヒメジ科 ヒメジ属",{kind:"yomehimeji",label:"ヨメヒメジの模式図"},"白っぽい体に暗い縦帯と斑点。尾の上下に横帯"],["ヒメジ","ヒメジ科 ヒメジ属",{kind:"himeji",label:"ヒメジの模式図"},"体は淡い赤。縦帯なし。尾の上葉だけに赤帯"],["シロギス","キス科",{kind:"kisu",label:"シロギスの模式図"},"ひげがない。同じ砂地で釣れ、身質が似る"]],"ヒメジ・シロギスは本図鑑のページによる。身質の比較はぼうずコンニャク。"),
"ymh-size":()=>figBarsH("大きさの目安（文献ごと）",[["ヒメジの成熟（日本海南西）",9,"var(--r3)"],["ヨメヒメジの成熟（FishBase）",11,"var(--ochre)"],["ヨメヒメジの最大（全長）",30,"var(--r2)"]],"cm","ヨメヒメジは小型ヒメジ類で最大の種（ぼうずコンニャク）。ヒメジは石田（1986）。"),
"ymh-grow":()=>figLine("年齢と全長（スエズ湾の成長式から計算）",[{n:"全長",c:"var(--sea)",d:[[0,5.5],[1,11.8],[2,15.1],[3,16.8]]}],["1歳","2歳","3歳","4歳"],"cm","FishBaseの成長式（L∞18.7cm、K0.648）による計算値。日本の値は要確認。"),
"ymh-depth":()=>figBarsH("すむ深さの上限（文献ごと）",[["ヨメヒメジ（FishBase）",42,"var(--r3)"],["ヨメヒメジ（豪州）",60,"var(--sea)"],["ヒメジ（日本海南西）",120,"var(--r2)"]],"m","ヨメヒメジは0〜1mの浅場から（FishBase・Fishes of Australia）。ヒメジは20m以深が中心（石田1986）。"),
"ymh-season":()=>figGantt("ヨメヒメジの一年",[["産卵期（日本）",[[6,8,"var(--r3)"]]],["旬",[[4,8,"var(--ochre)"]]],["釣れやすい（本州中部）",[[6,11,"var(--sea)"]]]],"産卵「夏」と旬はぼうずコンニャク。月は目安で要確認。釣期は経験則。"),
"ymh-life":()=>figLifeG("ヨメヒメジの一生",[["卵・仔魚","沿岸（詳細は要確認）","—","夏に産卵"],["稚魚","海草藻場・浅い砂地","数cm","藻場で育つ（FishBase）"],["若魚","岸近くの砂地・河口","〜11cm","河口の下流にも入る"],["成魚","岩場の間の砂地","〜30cm","単独〜小群で底をあさる"]])
});
FISH.push({
id:"yomehimeji",name:"ヨメヒメジ",kana:"よめひめじ 嫁比売知 トラヒメジ イジャン グジダー カタカシ Freckled goatfish Bartail goatfish",
sci:"Upeneus tragula",author:"Richardson, 1846",
en:"Freckled goatfish",family:"ヒメジ科 ヒメジ属",
base:"本州中部太平洋側（駿河湾〜紀伊半島）の岩場まじりの浅い砂地",
hero:{kind:"yomehimeji"},heroCap:"黄色いひげ2本と、吻から尾へ走る暗い縦帯",
rating:[0,0,0,1,1,2,3,3,3,2,2,0],spawn:[6,7,8],
lead:"黄色いひげで砂をさぐる小型のヒメジ。白っぽい体に暗い縦帯と斑点が目印。西日本の浅い砂地に多く、投げ釣りやちょい投げで混じる。皮ごと焼くと香りがよい。",
profileSrc:["ymhBouz","ymhFb","ymhFoA"],
profile:[
["和名","ヨメヒメジ（嫁比売知）[確]"],
["学名","<i>Upeneus tragula</i> [確]"],
["英名","Freckled goatfish、Bartail goatfish [確]"],
["分類","ヒメジ科 ヒメジ属 [確]"],
["大きさ","最大全長30cm [確]"],
["深さ","水深0〜60m [確]"],
["産卵期","夏 [確]。月は要確認"],
["主な釣り方","投げ釣り・ちょい投げ。キス釣りの外道 [経]"]
],
sections:[
{h:"分類と名前",html:`
<p>ヒメジ科ヒメジ属 [確]。</p>
<p><b>記載。</b>1846年。模式産地は中国の広州 [確]。</p>
<p><b>分類の見直し。</b>似た種の群れとして整理が進む [確]。</p>
<p><b>和名。</b>意味や語源はまったく不明 [確]。</p>
<p><b>旧名。</b>田中茂穂はトラヒメジと名付けた [確]。</p>
<p><b>地方名。</b>イジャン（伊良部島）、グジダー（種子島）など [確]。</p>
<p class="note">「嫁」の字の由来を示す資料は見当たらない（要確認）。</p>`,src:["ymhBouz","ymhFoA","ymhUG"]},
{h:"形態と見分け方",html:`
<figure class="fig" data-fig="ymh-body"></figure>
<p><b>体形。</b>やや平たく細長い。鱗は大きい [確]。</p>
<p><b>色。</b>白〜淡いピンク [確]。</p>
<p><b>縦帯。</b>吻から目を通り尾の付け根へ1本 [確]。</p>
<p><b>帯の色。</b>赤・茶・黒と個体で違う [確]。</p>
<p><b>斑点。</b>体側に茶色のゴマ状の斑 [確]。</p>
<p><b>ひげ。</b>黄色。生時は淡茶や橙のことも [確]。</p>
<p><b>ひれ。</b>背びれ8棘9軟条。側線鱗28〜31枚 [確]。</p>
<p><b>尾。</b>上下の葉に暗い横帯 [確]。</p>
<figure class="fig" data-fig="ymh-compare"></figure>
<p class="note">夜は赤茶のまだら模様が強く出る [確]。</p>`,src:["ymhFb","ymhAM","ymhFoA","ymhBouz"]},
{h:"分布と生息環境",html:`
<p><b>太平洋側。</b>茨城〜九州南岸・屋久島、八丈島 [確]。</p>
<p><b>ほか。</b>瀬戸内海、福井・兵庫・山口の日本海側 [確]。</p>
<p><b>南。</b>九州北岸・西岸、琉球列島 [確]。</p>
<p><b>海外。</b>インド・西太平洋の熱帯〜暖温帯 [確]。</p>
<p><b>すみか。</b>浅い岩場の間の砂地 [確]。</p>
<p><b>汽水。</b>河口や川の下流にも入る [確]。</p>
<p><b>深さ。</b>0〜42m（FishBase）、1〜60m（豪州）[確]。</p>
<figure class="fig" data-fig="ymh-depth"></figure>
<p><b>多さ。</b>西日本にやや多く、関東ではほとんど獲れない [確]。</p>
<p class="note">駿河湾奥の砂浜でも釣果の記録がある [確]。</p>`,src:["ymhBouz","ymhFb","ymhFoA","ymhIsh","ymhAng"]},
{h:"生活史",html:`
<figure class="fig" data-fig="ymh-season"></figure>
<p><b>産卵期。</b>日本では夏 [確]。</p>
<p><b>成熟。</b>全長11cmほどから [確]。</p>
<p><b>世代時間。</b>約1.7年と推定 [確]。</p>
<p><b>成長。</b>スエズ湾の式では2歳で約12cm [確]。</p>
<figure class="fig" data-fig="ymh-grow"></figure>
<p><b>稚魚。</b>海草の藻場にいる [確]。</p>
<figure class="fig" data-fig="ymh-size"></figure>
<figure class="fig" data-fig="ymh-life"></figure>
<p class="note">日本での年齢・成長・産卵場は知見乏しい（要確認）。</p>`,src:["ymhBouz","ymhFb","ymhFbG","ymhFbE"]},
{h:"食性と行動",html:`
<p><b>食べ物。</b>小さな甲殻類や底の無脊椎動物 [確]。</p>
<p><b>食べ方。</b>ひげで砂の中をさぐる [説]。</p>
<p><b>群れ。</b>ふだん単独。ときに小〜中の群れ [確]。</p>
<p><b>大きさ。</b>どの大きさでも群れを作る [確]。</p>
<p><b>夜。</b>斑のまだら模様が濃くなる [確]。</p>
<p class="note">日本での胃の中身の研究は見当たらない（要確認）。</p>`,src:["ymhFbE","ymhFoA","ymhFb"]}
],
calSrc:["ymhBouz","ymhAng"],
calendar:{rows:[
["1","越冬","やや深い砂地","中","×","ほぼ釣れない"],
["2","越冬","やや深い砂地","中","×","ほぼ釣れない"],
["3","低活性","やや深い砂地","中","×","ほぼ釣れない"],
["4","接岸?","浅い砂地","中","△","投げ釣り"],
["5","摂餌","浅い砂地","中","△","投げ・ちょい投げ"],
["6","産卵期","浅い砂地・岩場の際","中〜大","○","投げ・ちょい投げ"],
["7","産卵期","浅い砂地・岩場の際","中〜大","◎","投げ・ちょい投げ"],
["8","産卵期","浅い砂地・河口","中〜大","◎","投げ・ちょい投げ"],
["9","摂餌","浅い砂地・河口","小〜大","◎","投げ・ちょい投げ"],
["10","摂餌","浅い砂地","小〜大","○","投げ・ちょい投げ"],
["11","移動?","砂地","中","○","投げ（ぶっこみ）"],
["12","移動?","やや深い砂地","中","×","ほぼ釣れない"]],
note:"産卵期「夏」はぼうずコンニャク [確]。本州中部の釣期と冬の居場所は推測 [経]。"},
tactics:[
["投げ釣り","6〜11月","岩場まじりの砂浜・駿河湾奥の砂浜","朝夕","底","3.9〜4.2mの投げ竿・PE0.8〜1号・オモリ20〜25号（要確認）","ジャリメ・アオイソメ","キス仕掛けをゆっくり引く。根の際で止める [経]"],
["ちょい投げ","6〜10月","港の砂地・岩場の間の砂地","日中","底","2〜3mの竿・小型スピニング・L型テンビン","ジャリメ・アオイソメを短く","口が小さいのでキス用の小針 [経]"],
["ぶっこみ","10〜11月","砂浜","夕まずめ","底","投げ竿・置き竿","イソメ類","アタリは小さい。竿先をよく見る [経]"],
["船のキス釣り","夏","水深10〜30mの砂地","日中","底","船キス竿・PE0.8号前後","ジャリメ・アオイソメ","岩礁に近い砂地で混じりやすい [説]"],
["ワーム（チョイ投げ）","夏〜秋","港・砂浜","朝夕","底","ライトゲームロッド・PE0.3〜0.4号","2インチ前後の虫系ワーム","底をずる引き。ひげで探る魚に合う [説]"]],
tacticsNote:"本州中部では数が少なく、狙って釣るのは難しい [経]。キス・ヒメジ狙いで混じる魚と考える [経]。持ち帰るならすぐ氷で冷やす [経]。遊漁の決まりは都府県・漁協ごとに確認（要確認）。",
logic:[
{q:"「ヒメジ類は深い所の魚」",v:"一部あり",c:"s",a:"ヒメジは20m以深が中心。本種は0〜1mの浅場からいる。",src:["ymhIsh","ymhFb","ymhFoA"]},
{q:"「ひげで砂の中の餌を探す」",v:"一部あり",c:"s",a:"底の小動物を食べる。ひげの使い方は本種の研究が少ない。",src:["ymhFbE"]},
{q:"「ヒメジは単独でいる」",v:"一部あり",c:"s",a:"ふだん単独だが、小〜中の群れも作る。",src:["ymhFbE"]},
{q:"「海の魚は川に入らない」",v:"否定的",c:"s",a:"本種は河口や川の下流にも入る。",src:["ymhFb"]},
{q:"「キスのような身」",v:"裏付けあり",c:"k",a:"身質はキスに似る。うま味はやや劣るとされる。",src:["ymhBouz"]}],
fishery:`
<p><b>漁法。</b>刺し網・定置網 [確]。</p>
<p><b>量。</b>まとまっては獲れない [確]。</p>
<p><b>市場。</b>関東ではまだ見られない [確]。</p>
<p><b>沖縄。</b>雑魚として競りに並ぶ [確]。</p>
<p><b>値段。</b>非常に安い [確]。</p>
<p><b>海外。</b>商業漁業と観賞魚の対象 [確]。</p>
<p><b>資源評価。</b>国の評価対象としての情報は確認できない（要確認）。</p>
<p><b>保全。</b>IUCNでは低懸念（LC、2015年）[確]。</p>
<p class="note">漁獲への弱さは低いと推定 [確]。</p>`,
fisherySrc:["ymhBouz","ymhFb"],
food:`
<p><b>身。</b>くせのない白身。皮に独特の風味 [確]。</p>
<p><b>旬。</b>春〜夏 [確]。</p>
<p><b>骨。</b>中骨以外は柔らかい。鱗は薄く取りやすい [確]。</p>
<p><b>熱。</b>加熱しても硬く締まりにくい [確]。</p>
<p><b>料理。</b>焼霜造り・皮霜造り・フライ・天ぷら・塩焼き [確]。</p>
<p><b>あら。</b>よいだしが出る [確]。</p>
<p><b>評価。</b>味は「非常に美味」とされる [確]。</p>
<p class="note">フライは皮付きがよいとされる [確]。</p>`,
foodSrc:["ymhBouz"],
stories:[
{h:"名前の謎",b:"「嫁」の意味も語源もまったく不明。",f:"かつてはトラヒメジと呼ばれた。",src:["ymhBouz"],c:"確"},
{h:"小型ヒメジの最大種",b:"小さなヒメジ類の中で一番大きい。",f:"全長30cmに達する。",src:["ymhBouz","ymhFb"],c:"確"},
{h:"夜はまだら模様",b:"昼の白っぽい体が夜に変わる。",f:"茶〜赤茶のまだらが濃く出る。",src:["ymhFoA"],c:"確"},
{h:"縦帯は三色",b:"同じ種なのに帯の色が違う。",f:"赤・茶・黒の個体がいる。",src:["ymhFb"],c:"確"},
{h:"海の魚が川へ",b:"ヒメジ類なのに河口を上る。",f:"川の下流にも入ることが知られる。",src:["ymhFb"],c:"確"},
{h:"中国生まれの学名",b:"最初の標本は中国の広州から。",f:"1846年にリチャードソンが記載。",src:["ymhFoA"],c:"確"}],
mysteries:[
"日本での産卵期の月と産卵場は要確認",
"日本での年齢と成長は知見乏しい",
"「嫁」の名の由来は不明",
"本州中部での季節移動は知見乏しい",
"ヒメジとの深さのすみ分けの詳細は要確認"],
mysterySrc:["ymhBouz","ymhFbG","ymhIsh"],
allSrc:["ymhBouz","ymhFb","ymhFbE","ymhFbG","ymhUG","ymhAM","ymhFoA","ymhIsh","ymhAng"]
});
