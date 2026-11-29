DRAW.ei=o=>{const sp=o.sp||"aka",id="gei"+(++gid),C=sp==="tobi"?["#3d3a33","#57524a","#57524a"]:["#7a4f26","#9a6a38","#d98a3a"];let s=`<defs><radialGradient id="${id}" cx=".45" cy=".5" r=".6"><stop offset="0" stop-color="${C[0]}"/><stop offset=".72" stop-color="${C[1]}"/><stop offset="1" stop-color="${C[2]}"/></radialGradient></defs>`;
s+=sp==="tobi"?`<path d="M330,116 L596,119 L596,121 L330,124 Z" fill="${C[0]}" stroke="var(--fish-line)" stroke-width=".8"/><path d="M50,120 C50,108 62,104 78,106 C120,90 170,40 210,20 C230,60 290,96 340,112 L340,128 C290,144 230,180 210,220 C170,200 120,150 78,134 C62,136 50,132 50,120 Z" fill="url(#${id})" stroke="var(--fish-line)" stroke-width="1.3"/>`
:`<path d="M330,112 L590,119 L590,121 L330,128 Z" fill="${C[0]}" stroke="var(--fish-line)" stroke-width=".8"/><path d="M58,120 C70,100 110,52 200,40 C250,34 300,62 332,96 C346,110 346,130 332,144 C300,178 250,206 200,200 C110,188 70,140 58,120 Z" fill="url(#${id})" stroke="var(--fish-line)" stroke-width="1.3"/>`;
const sx=sp==="tobi"?372:384;s+=`<path d="M${sx-14},117 L${sx+22},118 L${sx+22},120 L${sx-14},121 Z" fill="#e8dcc0" stroke="var(--fish-line)" stroke-width=".8"/>`;for(let x=sx-10;x<sx+20;x+=5)s+=`<path d="M${x},117 l2,-3 l1,3" fill="#e8dcc0" stroke="var(--fish-line)" stroke-width=".5"/>`;
const ex=sp==="tobi"?92:132;[108,132].forEach(y=>{s+=`<ellipse cx="${ex}" cy="${y}" rx="6" ry="4.5" fill="#f1e6c8" stroke="var(--fish-line)" stroke-width="1"/><circle cx="${ex}" cy="${y}" r="2.6" fill="#13212b"/><ellipse cx="${ex+18}" cy="${y+(y<120?-3:3)}" rx="5" ry="3" fill="#2a1a0c"/>`;});
(o.marks||[]).forEach(m=>{s+=mark(m);});return `<svg viewBox="${o.vbK||"30 10 580 220"}" role="img" aria-label="${o.label||"エイのイラスト"}">${s}</svg>`;};
GROUPS.find(g=>g.id==="other").f.push("アカエイ科");
Object.assign(SRC,{
aeFuru:{t:"Furumitsu K, Wyffels JT, Yamaguchi A（2019）Reproduction and embryonic development of the red stingray Hemitrygon akajei from Ariake Bay, Japan．Ichthyological Research 66:419-436",u:"https://link.springer.com/article/10.1007/s10228-019-00687-9"},
aeRedesc:{t:"Furumitsu K, Yamaguchi A（2025）Redescription of Hemitrygon akajei with description of the cryptic stingray species Hemitrygon ariakensis sp. nov.．Ichthyological Research 73(3):341-369",u:"https://link.springer.com/10.1007/s10228-025-01048-5"},
aeNagasaki:{t:"長崎大学 プレスリリース（2025年12月25日）160年越しの新発見 アカエイが複数種であることを解明し、新種を記載",u:"https://www.nagasaki-u.ac.jp/ja/guidance/kouhou/press/pdf/1296file1_20251225101920.pdf"},
aeTamaki:{t:"Tamaki A, Harada K, Sogawa Y, Takeuchi S（2020）Effect of stingray (Hemitrygon akajei) foraging on a ghost shrimp population on an intertidal sandflat, western Kyushu．Marine and Freshwater Research 71(9):1128-1148",u:"https://publish.csiro.au/MF/MF19265"},
aeTaniuchi:{t:"谷内透 科研費03660183（1991）エイ類の年齢、成長、繁殖および食性に関する研究",u:"https://kaken.nii.ac.jp/en/grant/KAKENHI-PROJECT-03660183"},
aeTobi:{t:"Yamaguchi A, Furumitsu K, Wyffels J（2021）Reproductive biology and embryonic diapause of the eagle ray Aetobatus narutobiei．Frontiers in Marine Science 8:768701",u:"https://www.frontiersin.org/journals/marine-science/articles/10.3389/fmars.2021.768701/pdf"},
aeBouz:{t:"市場魚貝類図鑑（ぼうずコンニャク）「アカエイ」",u:"https://www.zukan-bouz.com/syu/%E3%82%A2%E3%82%AB%E3%82%A8%E3%82%A4"},
aeHonda:{t:"Honda釣り倶楽部 魚図鑑 アカエイ",u:"https://www.honda.co.jp/fishing/picture-book/akaei/"},
aeAichi:{t:"愛知県水産試験場「干潟のごちそう（アカエイ編）」",u:"https://www.pref.aichi.jp/uploaded/attachment/46068.pdf"},
aeEnv:{t:"環境省 せとうちネット 危険な生き物「アカエイ」",u:"https://www.env.go.jp/water/heisa/heisa_net/setouchiNet/seto/g1/g1chapter1/kikennaikimono/akaei.html"},
aeMsd:{t:"MSDマニュアル家庭版「アカエイによる刺し傷」",u:"https://www.msdmanuals.com/ja-jp/home/25-%E5%A4%96%E5%82%B7%E3%81%A8%E4%B8%AD%E6%AF%92/%E5%92%AC%E3%81%BF%E5%82%B7%E3%81%A8%E5%88%BA%E3%81%97%E5%82%B7/%E3%82%A2%E3%82%AB%E3%82%A8%E3%82%A4%E3%81%AB%E3%82%88%E3%82%8B%E5%88%BA%E3%81%97%E5%82%B7"},
aeFb:{t:"FishBase「Hemitrygon akajei, Whip stingray」",u:"https://www.fishbase.se/summary/Dasyatis-akajei.html"}
});
Object.assign(FIGS,{
"ae-body":()=>figKeysK("アカエイの体（背中から見たところ）",{kind:"ei",label:"番号付きのアカエイの図",marks:[[1,132,108,110,34],[2,240,90,250,30],[3,74,140,60,200],[4,390,118,400,46],[5,520,120,520,196]]},
["<b>目と噴水孔</b>：目のすぐ後ろに水を吸う穴（模式図）","<b>背中は茶褐色</b>：腹は白（愛知水試）","<b>体の縁</b>：橙色がかることが多い（模式図）","<b>尾の毒棘</b>：長さ約10cm。ノコギリ状（ぼうずコンニャク・環境省）","<b>むち状の長い尾</b>：英名は Whip stingray（FishBase）"],"模式図。体の色は個体で違う。"),
"ae-compare":()=>figPair("アカエイと似たエイ",[["アカエイ","アカエイ科 アカエイ属",{kind:"ei",label:"アカエイの模式図"},"丸みのあるひし形。尾の裏のひだは黒。各地の内湾"],["アリアケアカエイ","アカエイ科 アカエイ属",{kind:"ei",label:"アリアケアカエイの模式図"},"見た目はそっくり。尾の裏のひだは黒く縁が白。有明海中心"],["ナルトビエイ","トビエイ科 マダラトビエイ属",{kind:"ei",sp:"tobi",label:"ナルトビエイの模式図"},"翼のようにとがったひれ。頭が突き出る。二枚貝を食べる"]],"見分け方は長崎大学（2025）・Yamaguchi ほか（2021）。形は模式図。"),
"ae-mature":()=>figBarsH("成熟の大きさ（体盤幅・半数が成熟）",[["有明海の雄",32.2,"var(--sea)"],["東京湾の雄",35,"var(--sea)"],["有明海の雌",52.2,"var(--r3)"],["東京湾の雌",50,"var(--r3)"],["生まれた時（最大）",13,"var(--ochre)"]],"cm","有明海と出生時は Furumitsu ほか（2019）、東京湾は谷内（1991）の約値。"),
"ae-litter":()=>figBarsH("1回に産む子の数",[["アカエイ（平均）",12.3,"var(--r2)"],["アカエイ（最多）",25,"var(--r3)"],["ナルトビエイ（平均）",3.4,"var(--sea)"],["ナルトビエイ（最多）",7,"var(--sea)"]],"尾","どちらも有明海。Furumitsu ほか（2019）、Yamaguchi ほか（2021）。"),
"ae-season":()=>figGantt("アカエイの一年（有明海）",[["交尾",[[1,4,"var(--sea)"],[10,12,"var(--sea)"]]],["排卵",[[5,5,"var(--r2)"]]],["妊娠",[[5,8,"var(--r1)"]]],["出産",[[7,8,"var(--r3)"]]],["よく掛かる",[[5,10]]]],"繁殖は Furumitsu ほか（2019）。掛かる時期は経験則。"),
"ae-life":()=>figLifeG("アカエイの一生",[["交尾","内湾","10〜4月","雌は精子をためる可能性"],["妊娠","母の子宮","5〜8月","約3か月。前半は胚が見えない"],["出産","内湾の浅場","7月下旬〜8月","体盤幅10.5〜13cmで生まれる"],["成魚","砂泥底","雌50cm超で成熟","雌のほうが大きい"]])
});
FISH.push({
id:"akaei",name:"アカエイ",kana:"あかえい 赤鱝 赤鱏 アカヨ イユ エイガンチョウ アズキエエ カタホリ チャンガラブタ エイ",
sci:"Hemitrygon akajei",author:"(Müller & Henle, 1841)",
en:"Whip stingray / Red stingray",family:"アカエイ科 アカエイ属",
base:"本州中部の内湾の砂泥底・干潟（東京湾・三河湾など）。繁殖の数字は主に有明海",
hero:{kind:"ei"},heroCap:"砂に潜む、毒棘を持つ内湾のエイ",
rating:[0,0,1,1,2,3,3,3,3,2,1,0],spawn:[7,8],
lead:"日本の内湾で最も身近なエイ。砂に潜み、尾に毒のとげを持つ。投げ釣りの大物外道の代表。2025年、そっくりな別種が隠れていたと分かった。",
profileSrc:["aeBouz","aeFb","aeHonda","aeFuru"],
profile:[
["和名","アカエイ（赤鱝）[確]"],
["学名","<i>Hemitrygon akajei</i> (Müller & Henle, 1841) [確]"],
["英名","Whip stingray・Red stingray [確]"],
["分類","トビエイ目 アカエイ科 アカエイ属 [確]"],
["大きさ","体盤長80cm以上。最大90cmほど [確]"],
["寿命","知見乏しい（要確認）"],
["旬","夏 [確]"],
["主な釣り方","投げ釣り・ぶっこみ（外道が多い）[確]"]
],
sections:[
{h:"分類と名前",html:`
<p>トビエイ目アカエイ科アカエイ属 [確]。</p>
<p><b>属が変わった。</b>以前は <i>Dasyatis</i> 属 [確]。</p>
<p><b>記載。</b>1841年、シーボルトらの標本6個体で記載 [確]。</p>
<p><b>隠れた別種。</b>2025年、アリアケアカエイを新種として記載 [確]。</p>
<p>160年以上アカエイと混同されていた [確]。</p>
<p><b>地方名。</b>アカヨ・イユ・エイガンチョウ・カタホリなど [確]。</p>
<p class="note">古い研究には別種が混じる可能性がある（要確認）。</p>`,src:["aeBouz","aeRedesc","aeNagasaki"]},
{h:"形態と見分け方",html:`
<figure class="fig" data-fig="ae-body"></figure>
<p><b>形。</b>丸みのあるひし形の平たい体 [確]。</p>
<p><b>色。</b>背は茶褐色、腹は白 [確]。</p>
<p><b>毒棘。</b>尾の付け根近くに約10cmのとげ [確]。</p>
<p><b>尾。</b>成魚は尾の背に0〜6本の大きなとげ [確]。</p>
<p><b>尾の裏。</b>ひだが黒い [確]。</p>
<figure class="fig" data-fig="ae-compare"></figure>
<p><b>アリアケアカエイ。</b>尾の裏のひだは黒く縁が白 [確]。</p>
<p>腹の5番目のえら穴の辺りに横溝がある [確]。</p>
<p class="note">若魚の体はなめらか。体盤幅15cm未満はとげがない [確]。</p>`,src:["aeBouz","aeAichi","aeRedesc","aeNagasaki","aeFb"]},
{h:"分布と生息環境",html:`
<p><b>国内。</b>北海道〜九州南岸、小笠原諸島 [確]。</p>
<p><b>海外。</b>朝鮮半島・台湾・中国沿岸 [確]。</p>
<p><b>水深。</b>3〜780mの記録。ふつうは10〜50m [確]。</p>
<p><b>すみか。</b>浅い砂地や干潟。砂に潜っていることが多い [確]。</p>
<p><b>汽水。</b>河口にも入る [確]。</p>
<p class="note">5〜6月ごろ浅瀬の砂地に集まるとされる [確]。</p>`,src:["aeBouz","aeHonda","aeFb","aeEnv"]},
{h:"生活史",html:`
<p><b>産み方。</b>卵でなく子を産む。胎盤はない [確]。</p>
<p><b>交尾。</b>有明海では10〜4月の7か月 [確]。</p>
<p><b>排卵。</b>5月。妊娠は約3か月 [確]。</p>
<p><b>出産。</b>7月下旬〜8月中旬 [確]。</p>
<p><b>子の数。</b>7〜25尾、平均12.3尾。大きい雌ほど多い [確]。</p>
<figure class="fig" data-fig="ae-litter"></figure>
<figure class="fig" data-fig="ae-season"></figure>
<figure class="fig" data-fig="ae-life"></figure>
<p><b>成熟。</b>雄は体盤幅32cm、雌は52cmで半数が成熟 [確]。</p>
<figure class="fig" data-fig="ae-mature"></figure>
<p><b>妊娠率。</b>約90%。毎年そろって産む [確]。</p>
<p class="note">年齢と寿命は確かな値が未確認（要確認）。</p>`,src:["aeFuru","aeTaniuchi","aeAichi"]},
{h:"食性と行動",html:`
<p><b>食べ物。</b>砂地の甲殻類やゴカイの仲間 [確]。</p>
<p><b>成長で変わる。</b>東京湾では大きくなると魚の割合が増える [確]。</p>
<p><b>食べ方。</b>平たい体で獲物を押さえ込む [確]。</p>
<p><b>穴を掘る。</b>九州の干潟に深さ最大20cmの採餌穴を残す [確]。</p>
<p><b>歯。</b>雄の歯は成熟すると尖る [確]。</p>
<p class="note">攻撃はしてこない。踏まれて刺すことが多い [確]。</p>`,src:["aeBouz","aeAichi","aeTaniuchi","aeTamaki"]}
],
calSrc:["aeHonda","aeFuru","aeEnv","aeBouz"],
calendar:{rows:[
["1","交尾期","やや深場","中〜大","×","—"],
["2","交尾期","やや深場","中〜大","×","—"],
["3","交尾期","内湾","中〜大","△","投げ"],
["4","交尾期の終わり","内湾","中〜大","△","投げ"],
["5","排卵・妊娠","浅い砂地","中〜大","○","投げ・ぶっこみ"],
["6","妊娠","浅い砂地","中〜大","◎","投げ・ぶっこみ"],
["7","出産期","浅場・干潟","小〜大","◎","投げ・ぶっこみ"],
["8","出産期","浅場・干潟","小〜大","◎","投げ・ぶっこみ"],
["9","活発","内湾","小〜大","◎","投げ・ぶっこみ"],
["10","交尾期の始まり","内湾","小〜大","○","投げ"],
["11","交尾期","内湾","中〜大","△","投げ"],
["12","交尾期","やや深場","中〜大","×","—"]],
note:"一年中釣れる（Honda）[確]。繁殖は有明海の値 [確]。冬の深場移動と月ごとの評価は経験則 [経]。"},
tactics:[
["投げ釣り（キス・カレイの外道）","5〜10月","砂浜・サーフ・内湾の砂泥底","夕方〜夜","底","投げ竿＋天秤＋太めのハリス","イソメ類","重く動かない根掛かりのような引き [経]"],
["ぶっこみ（夜の大物）","6〜9月","河口・港の砂泥底","夜","底","太い道糸＋中通しオモリ","サバ・イカの切り身","大型は仕掛けが持たない（Honda）[確]"],
["泳がせ（外道）","通年","堤防・船","日中〜夜","底","泳がせ仕掛け","活き魚","ヒラメ狙いに掛かる [確]"],
["船の底物（外道）","通年","内湾の船","日中","底","胴突き・天秤","エビ・イソメ","取り込みは船長に相談 [経]"]],
tacticsNote:"専門に狙う人は少ない（Honda）[確]。取り込みは尾をタオルで押さえ、棘に触れない [経]。ハリは無理に外さず糸を切るのも手 [経]。釣り場の規則は要確認。",
logic:[
{q:"「エイは襲ってこない」",v:"裏付けあり",c:"k",a:"攻撃せず、干潟で踏んで刺される事故が多い。",src:["aeBouz","aeMsd"]},
{q:"「浅瀬はすり足で歩け」",v:"一部あり",c:"s",a:"踏む事故が多いことは確か。すり足の効果を測った研究は未確認。",src:["aeHonda","aeEnv"]},
{q:"「刺されたらお湯につける」",v:"一部あり",c:"s",a:"毒は熱に弱く、やけどしない湯で温めるとされる。必ず受診する。",src:["aeEnv","aeMsd"]},
{q:"「夏の浅場にエイが多い」",v:"一部あり",c:"s",a:"5〜6月に浅瀬に集まり、7〜8月に出産する。中部の調査は未確認。",src:["aeEnv","aeFuru"]},
{q:"「エイは臭い」",v:"裏付けあり",c:"k",a:"鮮度が落ちるとアンモニア臭。水さらしで抜ける。",src:["aeHonda","aeAichi"]}],
fishery:`
<p><b>獲り方。</b>空バリ漁・底曳網・簀立漁・定置網 [確]。</p>
<p><b>多い所。</b>東京湾・三河湾・大阪湾など干潟のある内湾 [確]。</p>
<p><b>市場。</b>関東では少なく安い。今は未利用魚とされる [確]。</p>
<p><b>関西。</b>韓国料理向けの需要がある [確]。</p>
<p><b>評価。</b>IUCNでは準絶滅危惧（2019年）[確]。</p>
<p class="note">国内の漁獲統計や資源評価は確認できず（要確認）。</p>`,
fisherySrc:["aeBouz","aeFb"],
food:`
<p><b>旬。</b>夏。味は一年を通してあまり変わらない [確]。</p>
<p><b>臭み。</b>血と体の粘液が生臭さの元 [確]。</p>
<p><b>料理。</b>煮付け・煮こごり・唐揚げ・ヒレの干物 [確]。</p>
<p><b>評価。</b>エイ類の中では味の評価が高い [確]。</p>
<p><b>毒棘。</b>硬く長靴も貫く。小型にもある [確]。</p>
<p><b>刺されたら。</b>激痛。失神や吐き気が出ることもある [確]。</p>
<p class="note">持ち帰るなら棘を切り落とし、素手で触らない [経]。刺されたら必ず受診 [確]。</p>`,
foodSrc:["aeBouz","aeHonda","aeAichi","aeEnv","aeMsd"],
stories:[
{h:"160年隠れていた双子",b:"アカエイの中に、そっくりな別種アリアケアカエイが隠れていた。",f:"2010年に気づき、15年かけて2025年に新種記載。",src:["aeNagasaki","aeRedesc"],c:"確"},
{h:"名画のエイは別種だった",b:"グラバー図譜でアカエイとされた唯一の図は、アリアケアカエイだった。",f:"図の細かい特徴から2025年に判明した。",src:["aeNagasaki"],c:"確"},
{h:"エイ類で最多級の子だくさん",b:"有明海の雌は1回に7〜25尾、平均12.3尾を産む。",f:"エイの仲間で報告された中で最も多いとされる。",src:["aeFuru"],c:"確"},
{h:"雌は精子をためる？",b:"交尾は10〜4月、排卵は5月。間が長く、精子をためると考えられる。",f:"アカエイ科では初めての指摘とされる。",src:["aeFuru"],c:"説"},
{h:"1か月半で赤ちゃんに",b:"妊娠の前半は胚が見えず、その後1〜1.5か月で一気に育つ。",f:"短い休眠の可能性が指摘されている。",src:["aeFuru"],c:"説"},
{h:"干潟のスナモグリを減らした",b:"1994年、九州の干潟にエイの採餌穴が急に増えた。",f:"1m²あたり1300匹超のスナモグリが2001年には数百匹に減った。",src:["aeTamaki"],c:"確"}],
mysteries:[
"年齢と寿命。東京湾では脊椎骨の輪紋の読み方に課題 [確]",
"過去の研究にアリアケアカエイが混じっていたか [説]",
"精子をためる仕組みは未確認 [説]",
"本州中部の内湾での季節移動は知見乏しい",
"国内の漁獲量と資源の状態は要確認"],
mysterySrc:["aeTaniuchi","aeRedesc","aeFuru"],
allSrc:["aeFuru","aeRedesc","aeNagasaki","aeTamaki","aeTaniuchi","aeTobi","aeBouz","aeHonda","aeAichi","aeEnv","aeMsd","aeFb"]
});
