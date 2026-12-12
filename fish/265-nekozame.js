GROUPS.find(g=>g.id==="other").f.push("ネコザメ科");
DRAW.nekozame=o=>{const c="gnk"+(++gid),k="cnk"+gid,F=`fill="#8a7259" stroke="var(--fish-line)" stroke-width="1" stroke-linejoin="round"`,B="M14,140 C14,108 40,70 90,62 C130,58 160,66 200,74 C300,90 400,108 500,118 L500,136 C420,146 320,156 220,160 C150,164 80,166 40,160 C24,156 14,150 14,140 Z";
let s=`<defs><linearGradient id="${c}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b5640"/><stop offset=".5" stop-color="#a58a6b"/><stop offset=".85" stop-color="#eee4d2"/></linearGradient><clipPath id="${k}"><path d="${B}"/></clipPath></defs><path ${F} d="M496,118 C530,104 570,84 596,70 C592,100 580,126 560,140 C540,142 520,140 500,136 Z"/><path ${F} d="M188,78 C196,52 212,32 228,26 C232,46 244,66 262,84 Z"/><path ${F} d="M358,100 C366,80 378,66 390,62 C393,78 402,94 414,106 Z"/><path ${F} d="M300,156 C306,172 318,184 334,188 C334,174 330,162 324,154 Z"/><path ${F} d="M430,146 C436,160 444,168 458,170 C459,160 456,152 452,143 Z"/><path d="${B}" fill="url(#${c})" stroke="var(--fish-line)" stroke-width="1.3"/><g clip-path="url(#${k})" fill="#3d2f22" opacity=".16"><path d="M150,50 L200,50 L190,180 L140,180 Z"/><path d="M290,60 L330,60 L325,180 L282,180 Z"/><path d="M420,80 L450,80 L448,180 L418,180 Z"/></g>`;
s+=`<path d="M188,78 L226,28" stroke="#f3ead8" stroke-width="2.2" stroke-linecap="round"/><path d="M358,100 L388,62" stroke="#f3ead8" stroke-width="2" stroke-linecap="round"/><path ${F} d="M118,154 C126,180 150,204 192,210 C188,190 180,172 168,158 Z"/>`;
for(let i=0;i<5;i++)s+=`<path d="M${128+i*7},${116+i} C${126+i*7},${126+i} ${127+i*7},${136} ${130+i*7},${146}" fill="none" stroke="var(--fish-line)" stroke-width="1.1" opacity=".7"/>`;
s+=`<path d="M46,84 C62,70 96,66 116,74" fill="none" stroke="var(--fish-line)" stroke-width="2"/><path d="M20,130 C24,140 30,148 36,152" fill="none" stroke="var(--fish-line)" stroke-width="1.3"/><path d="M28,154 C36,160 50,160 58,154" fill="none" stroke="var(--fish-line)" stroke-width="1.6"/><ellipse cx="80" cy="92" rx="8" ry="5" fill="var(--eye)" stroke="var(--fish-line)" stroke-width="1.2"/><ellipse cx="80" cy="92" rx="4" ry="3.4" fill="#13212b"/>`;
(o.marks||[]).forEach(m=>{s+=mark(m);});return `<svg viewBox="${o.vbK||"0 16 600 200"}" role="img" aria-label="${o.label||"ネコザメのイラスト"}">${s}</svg>`;};
Object.assign(SRC,{
nkzBouz:{t:"市場魚貝類図鑑（ぼうずコンニャク）「ネコザメ」",u:"https://www.zukan-bouz.com/syu/%E3%83%8D%E3%82%B3%E3%82%B6%E3%83%A1"},
nkzFB:{t:"FishBase「Heterodontus japonicus（Japanese bullhead shark）」",u:"https://www.fishbase.se/summary/Heterodontus-japonicus.html"},
nkzWen:{t:"Wikipedia英語版「Japanese bullhead shark」（主な出典 Compagno 2002）",u:"https://en.wikipedia.org/wiki/Japanese_bullhead_shark"},
nkzNb2:{t:"日本大学生物資源科学部博物館 企画展示「ネコザメ」解説パネル（どんな生き物？）",u:"https://hp.brs.nihon-u.ac.jp/~NUBSmuseum/images/kikakuten/R02-mini/nekozame-02.pdf"},
nkzNb4:{t:"日本大学生物資源科学部博物館 企画展示「ネコザメの歯」解説パネル",u:"https://hp.brs.nihon-u.ac.jp/~NUBSmuseum/images/kikakuten/R02-mini/nekozame-04.pdf"},
nkzAzr:{t:"アザラシの海の生き物図鑑「ネコザメ」",u:"https://www.azarasi.jp/details/nekozame.html"},
nkzScb:{t:"SCUBA MONSTERS「ネコザメ【ダイビング生物情報】」",u:"https://scuba-monsters.com/japanese-bullhead-shark/"},
nkzTh:{t:"TSURI HACK「ネコザメの卵が衝撃！飼育の仕方や変わった生態について解説！」",u:"https://tsurihack.com/1740"},
nkzAsc:{t:"ASCII.jp「横浜・八景島シーパラダイスの飼育員生きもの日記 第38回」（2024年）",u:"https://ascii.jp/elem/000/004/197/4197051/"},
nkzAnat:{t:"Fine structure of dental epithelial cells and the enameloid during the enameloid formation stages in an elasmobranch, Heterodontus japonicus．Anat Embryol 200(5):477-486（1999）",u:"https://pesquisa.bvsalud.org/brasil/resource/pt/mdl-10526016"},
nkzOgw:{t:"O'Gower AK, McLaughlin RH（1971）Life History and Underwater Studies of a Heterodont Shark．Ecological Monographs 41(4):271-289（近縁種ポートジャクソンネコザメ）",u:"https://doi.org/10.2307/1948494"}
});
Object.assign(FIGS,{
"nkz-body":()=>figKeysK("ネコザメの体（見分けのポイント）",{kind:"nekozame",vbK:"0 0 600 230",label:"番号付きのネコザメの図",marks:[[1,80,70,60,22],[2,212,48,170,22],[3,40,156,30,212],[4,160,190,200,222],[5,320,120,330,222]]},
["<b>頭が体でいちばん高い</b>。目の上が盛り上がる（ぼうず）","<b>背びれは2つ。それぞれ前に棘</b>（日大博物館）","<b>前歯はとげ状、奥歯は平たい臼状</b>（日大博物館）","<b>大きな胸びれ</b>。腹びれと交互に動かし海底を歩く（英語版）","体側に<b>はっきりした斑紋はない</b>（ぼうず）"],"模式図。濃淡の帯には個体差がある。"),
"nkz-compare":()=>figPair("ネコザメと、浜で釣れるほかのサメ",[["ネコザメ","ネコザメ科 ネコザメ属",{kind:"nekozame",label:"ネコザメの模式図"},"頭が高く角ばる。背びれに棘。卵を産む"],["ホシザメ","ドチザメ科 ホシザメ属",{kind:"same",label:"ホシザメの模式図"},"頭は低く細い。背に白い点。棘なし。子を産む"]],"ネコザメはぼうず・日大博物館、ホシザメはぼうず（ホシザメの項）。"),
"nkz-depth":()=>figBarsH("すむ水深と卵を産む水深（m）",[["卵を産む深さ",9,"var(--ochre)"],["英語版：深い側",37,"var(--r2)"],["日大博物館：これより浅い",40,"var(--r2)"],["FishBase：深い側",100,"var(--r3)"]],"m","英語版は6〜37m、FishBase は6〜100m。卵は8〜9mの岩や海藻に産む。"),
"nkz-season":()=>figGantt("ネコザメの一年（日本）",[["産卵",[[3,9,"var(--r2)"]]],["産卵の盛期",[[3,4,"var(--r3)"]]],["伊豆大島の観察",[[6,6,"var(--ochre)"]]],["ふ化（約1年後）",[[3,9,"var(--sea)"]]]],"産卵期・盛期は FishBase と英語版。伊豆大島は SCUBA MONSTERS の現地情報。"),
"nkz-life":()=>figLifeG("ネコザメの一生",[["産卵","岩の隙間・海藻","3〜9月","2個ずつ、6〜12回"],["卵","水深8〜9m","約1年","らせんのひだで岩に固定"],["ふ化","浅い岩礁","全長約18cm","岩に紛れてじっとする"],["成魚","40m以浅の岩礁・藻場","雄は69cmで成熟","最大1.2m"]])
});
FISH.push({
id:"nekozame",name:"ネコザメ",kana:"ねこざめ 猫鮫 サザエワリ サザイワリ サザエワニ サザエワタ コロザメ ウサギザメ トラザメ ネコ ネコブカ トラブカ ゴオベイ サデワリ ショウガエシ マヤブカ Japanese bullhead shark Heterodontus japonicus",
sci:"Heterodontus japonicus",author:"Miklouho-Maclay & Macleay, 1884",
en:"Japanese bullhead shark",family:"ネコザメ科 ネコザメ属",
base:"本州中部の太平洋沿岸（伊豆・相模湾・三浦など）の浅い岩礁と藻場。水深40m以浅",
hero:{kind:"nekozame"},heroCap:"ネコのような高い頭。背びれの棘と、貝を砕く臼の歯",
rating:[1,1,1,2,2,2,2,2,2,2,1,1],spawn:[3,4,5,6,7,8,9],
lead:"猫顔のおとなしいサメ。サザエを割って食べ、ドリル形の卵を産む。夜の投げ釣りやぶっこみで掛かる。",
profileSrc:["nkzBouz","nkzFB","nkzWen","nkzNb2"],
profile:[
["和名","ネコザメ（猫鮫）[確]"],
["学名","<i>Heterodontus japonicus</i> [確]"],
["英名","Japanese bullhead shark [確]"],
["分類","ネコザメ目 ネコザメ科 ネコザメ属 [確]"],
["大きさ","ふつう1m前後。最大1.2m [確]"],
["寿命","知見乏しい"],
["産卵期","3〜9月。卵を産む（卵生）[確]"],
["すみか","浅い岩礁と藻場 [確]"],
["主な釣り方","夜の投げ・ぶっこみの外道 [経]"],
["食味","淡泊でクセがない（ぼうず評価3/5）[説]"]
],
sections:[
{h:"分類と名前",html:`
<p>ネコザメ目ネコザメ科ネコザメ属 [確]。</p>
<p><b>記載。</b>1884年。東京沖の雌が基準 [確]。</p>
<p><b>旧学名。</b>はじめは <i>Cestracion japonicus</i> [確]。</p>
<p><b>和名。</b>頭がネコに似る。1831年の『魚鑑』にも記述 [確]。</p>
<p><b>英名。</b>bullhead は「牛の頭」 [確]。</p>
<p><b>地方名。</b>サザエワリ、ネコブカ、トラザメなど [確]。</p>
<p><b>注意。</b>標準和名トラザメは別科の別種 [確]。</p>
<p class="note">地方名サザエワリは、貝を砕く食性から [確]。</p>`,src:["nkzBouz","nkzWen","nkzAsc","nkzAzr"]},
{h:"形態と見分け方",html:`
<figure class="fig" data-fig="nkz-body"></figure>
<p><b>頭。</b>体で最も高く、角ばる [確]。</p>
<p><b>棘。</b>2つの背びれの前に丈夫な棘 [確]。</p>
<p><b>歯。</b>前はとげ状、奥は敷石状 [確]。</p>
<p><b>殻。</b>奥歯で砕き、殻はえら孔から出す [確]。</p>
<p><b>口。</b>下向きで、あごが強い [確]。</p>
<p><b>斑紋。</b>体側にはっきりした斑はない [確]。</p>
<figure class="fig" data-fig="nkz-compare"></figure>
<p><b>ホシザメ。</b>頭が低く、背に白点。棘がない [確]。</p>
<p class="note">三重ではナヌカザメと混同されることがある [確]。</p>`,src:["nkzBouz","nkzNb4","nkzTh","hszBouz"]},
{h:"分布と生息環境",html:`
<p><b>太平洋側。</b>岩手・福島・鹿島灘、銚子〜九州南岸 [確]。</p>
<p><b>日本海側。</b>新潟〜九州南岸。瀬戸内海にも [確]。</p>
<p><b>島。</b>小笠原諸島 [確]。</p>
<p><b>海外。</b>朝鮮半島南岸、済州島、台湾、中国 [確]。</p>
<p><b>場所。</b>浅い岩礁や藻場の海底 [確]。</p>
<figure class="fig" data-fig="nkz-depth"></figure>
<p><b>水深。</b>40m以浅とする資料と、100mまでとする資料 [確]。</p>
<p><b>ダイバーの観察。</b>主に10〜20m [説]。</p>
<p class="note">本州中部での水温の好みは知見乏しい。</p>`,src:["nkzBouz","nkzWen","nkzFB","nkzNb2","nkzAzr"]},
{h:"生活史",html:`
<figure class="fig" data-fig="nkz-season"></figure>
<p><b>産み方。</b>卵を産む。サメでは少数派 [確]。</p>
<p><b>時期。</b>日本では3〜9月。盛期は3〜4月 [確]。</p>
<p><b>数。</b>2個ずつ、季節に6〜12回 [確]。</p>
<p><b>卵の形。</b>らせん状のひだが3回巻く [確]。</p>
<p><b>場所。</b>水深8〜9mの岩や海藻 [確]。</p>
<p><b>共同の巣。</b>複数の雌が1か所に産む。最大15個 [確]。</p>
<p><b>子育て。</b>産んだ後は卵を守らない [確]。</p>
<p><b>ふ化。</b>約1年、全長約18cmで出る [確]。</p>
<figure class="fig" data-fig="nkz-life"></figure>
<p><b>成熟。</b>雄は全長69cm [確]。</p>
<p class="note">日本での年齢と成長の研究は知見乏しい。</p>`,src:["nkzFB","nkzWen","nkzAzr","nkzScb"]},
{h:"食性と行動",html:`
<p><b>主食。</b>サザエなどの貝、ウニ、エビ・カニ [確]。</p>
<p><b>小魚。</b>小魚も食べる [確]。</p>
<p><b>栄養段階。</b>3.6と推定 [説]。</p>
<p><b>歩く。</b>胸びれと腹びれを交互に動かす [確]。</p>
<p><b>昼と夜。</b>昼は岩陰で休み、夜に動くとされる [説]。</p>
<p><b>性格。</b>おとなしく、泳ぎは遅い [確]。</p>
<p><b>幼魚。</b>岩に紛れてじっとしていることが多い [説]。</p>
<p class="note">近縁種は夜に底の無脊椎動物を食べる（豪州）[説]。</p>`,src:["nkzWen","nkzFB","nkzNb2","nkzScb","nkzOgw"]}
],
calSrc:["nkzScb","nkzTh"],
calendar:{rows:[
["1","沿岸の岩礁にいる（説）","磯・堤防の岩礁","中〜大","△","夜のぶっこみ"],
["2","—","磯・堤防の岩礁","中〜大","△","夜のぶっこみ"],
["3","産卵の盛期","岩礁・藻場の浅場","中〜大","○","夜の投げ・ぶっこみ"],
["4","産卵の盛期","岩礁・藻場の浅場","中〜大","○","夜の投げ・ぶっこみ"],
["5","産卵期","岩礁・藻場の浅場","中〜大","○","夜の投げ・ぶっこみ"],
["6","産卵期","岩礁・藻場の浅場","中〜大","○","夜の投げ・ぶっこみ"],
["7","産卵期","岩礁・藻場","中〜大","○","夜の投げ・ぶっこみ"],
["8","産卵期","岩礁・藻場","中〜大","○","夜の投げ・ぶっこみ"],
["9","産卵の終わり","岩礁・藻場","中〜大","○","夜の投げ・ぶっこみ"],
["10","—","岩礁・藻場","中〜大","○","夜の投げ・ぶっこみ"],
["11","—","磯・堤防の岩礁","中〜大","△","夜のぶっこみ"],
["12","—","磯・堤防の岩礁","中〜大","△","夜のぶっこみ"]],
note:"狙って釣る人は少なく、多くは外道 [経]。ダイバーの観察では一年中見られる [説]。月ごとの釣れ具合は要確認。"},
tactics:[
["投げ釣り（サーフ・堤防）","春〜秋（要確認）","砂地と岩礁が混じる浜、堤防の先","夜","底","投げ竿＋天秤オモリ25〜30号・ハリス5〜8号 [経]","イソメ類、イカやサバの切り身","夜に底で餌を探す習性に合う [説]"],
["ぶっこみ釣り（夜）","通年（要確認）","磯や堤防の際、藻場の近く","夜","底","中通しオモリ＋丸セイゴ・ハリス6〜8号 [経]","カニ、エビ、イカの短冊","硬い殻ものを食べるので甲殻類も効く [説]"],
["船・磯の底もの（外道）","通年","浅い岩礁","夜〜朝","底","カサゴ・アイナメ用の仕掛け","エビ・切り身","根掛かりしやすい場所にいる [経]"],
["大型の取り込み","—","—","—","—","PE1.5〜2号＋リーダー5〜6号・ドラグはやや緩め [経]","—","1m級は重い。抜き上げずタモで [経]"]],
tacticsNote:"口に指を入れない。あごが強い（TSURI HACK）[確]。背びれの棘に注意。手袋をして持つ [経]。夜の磯は二人以上で、救命胴衣とライトを [経]。サメ類の採捕の決まりは都県ごとに要確認。食べない分は早めに放す [経]。",
logic:[
{q:"「サメは子を産む」",v:"否定的",c:"s",a:"ネコザメは卵を産む。らせん形の卵を岩に残す。",src:["nkzWen","nkzFB"]},
{q:"「サザエを割って食べる」",v:"裏付けあり",c:"k",a:"奥の臼状の歯で貝を砕き、殻をえら孔から出す。",src:["nkzNb4","nkzAzr"]},
{q:"「ネコザメには毒がある」",v:"一部あり",c:"s",a:"棘に弱い毒とする展示がある。一方、毒の文献が見当たらないとの指摘も。",src:["nkzNb4","nkzScb"]},
{q:"「夜釣りで掛かりやすい」",v:"一部支持",c:"s",a:"夜行性とされ、昼は岩陰で休む。釣果の統計は知見乏しい。",src:["nkzNb2","nkzTh"]},
{q:"「ネコザメはまずい」",v:"一部あり",c:"e",a:"鴨川の漁師はまずいと言う。一方、伊勢志摩では祝いの料理。",src:["nkzBouz","nkzAzr"]}],
fishery:`
<p><b>漁法。</b>刺し網や定置網に混じる [確]。</p>
<p><b>市場。</b>入荷は非常にまれ。値がつかないことも [確]。</p>
<p><b>昔の漁。</b>伊勢志摩では延縄で獲り、生け簀で保った [確]。</p>
<p><b>弱さ。</b>漁獲への弱さは高い（100点中70）[説]。</p>
<p><b>回復力。</b>低い。倍増に4.5〜14年と推定 [説]。</p>
<p><b>評価。</b>IUCN は低懸念（2019年）[確]。</p>
<p><b>渤海。</b>沖合から姿を消したとの報告 [説]。</p>
<p class="note">国の資源評価の対象外とみられる（要確認）。漁獲量の統計は知見乏しい。</p>`,
fisherySrc:["nkzBouz","nkzAzr","nkzFB","nkzWen"],
food:`
<p><b>身。</b>淡泊でクセがない [確]。</p>
<p><b>皮。</b>ざらざらで厚い。典型的なサメ肌 [確]。</p>
<p><b>料理。</b>頭の煮つけ、みそ汁、湯引き、唐揚げ [確]。</p>
<p><b>さめなます。</b>伊勢志摩の祝いの郷土料理 [確]。</p>
<p><b>紀州。</b>湯引きを酢みそで食べる [確]。</p>
<p><b>旬。</b>不明 [確]。</p>
<p><b>選び方。</b>活魚で、体が丸く太ったもの [確]。</p>
<p class="note">新鮮ならアンモニア臭は出にくい [説]。締めてすぐ冷やす [経]。</p>`,
foodSrc:["nkzBouz","nkzAzr","nkzTh"],
stories:[
{h:"卵はドリルの形",b:"らせんのひだが3回巻く。",f:"波に揺られて岩の割れ目に入り込み、流されない。",src:["nkzWen","nkzAzr","nkzAsc"],c:"確"},
{h:"みんなで使う産卵場",b:"卵を産む場所は水深8〜9m。",f:"複数の雌が1か所に産み、最大15個。産んだら去る。",src:["nkzWen"],c:"確"},
{h:"結婚式までは生け簀で",b:"伊勢志摩の祝い料理「さめなます」。",f:"昭和には延縄で獲り、当日まで生かしておいた。",src:["nkzAzr"],c:"確"},
{h:"江戸の本にも「サザエ割り」",b:"1831年の『魚鑑』。",f:"頭がネコに似て、サザエを割って食べると書かれた。",src:["nkzAzr","nkzBouz"],c:"確"},
{h:"歯の研究のモデル",b:"サメの歯の表面はエナメロイド。",f:"その作られ方を、ネコザメの歯で電子顕微鏡観察した。",src:["nkzAnat"],c:"確"},
{h:"「毒ザメ」説の出どころ",b:"「ネコザメ 毒」は検索候補に出る。",f:"棘の傷が化膿したための誤解では、との推測がある。",src:["nkzScb"],c:"説"},
{h:"渤海から消えた",b:"中国北部の内海の沖合。",f:"気候変動が原因の可能性が指摘された。",src:["nkzWen"],c:"説"}],
mysteries:[
"年齢と成長、寿命は知見乏しい",
"背びれの棘に毒があるかは要確認",
"ふ化までの日数（約10か月〜約1年）は要確認",
"共同の産卵場を何尾で使うかは知見乏しい",
"夜の行動範囲と季節移動は知見乏しい",
"渤海から消えた理由は要確認"],
mysterySrc:["nkzFB","nkzScb","nkzAzr","nkzWen","nkzOgw"],
allSrc:["nkzBouz","nkzFB","nkzWen","nkzNb2","nkzNb4","nkzAzr","nkzScb","nkzTh","nkzAsc","nkzAnat","nkzOgw","hszBouz"]
});
