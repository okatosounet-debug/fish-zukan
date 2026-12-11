DRAW.itofuefuki=o=>{let s=DRAW.fuefuki(Object.assign({},o,{plain:true,marks:[]})).replace("ハマフエフキのイラスト",o.label||"イトフエフキのイラスト").replace(/#8f8a68/g,"#8a7656").replace(/#c9c2a0/g,"#cdbb98").replace(/#ece6d2/g,"#f6f1e6").replace(/#b7b08f/g,"#d8ccb0");const c=(/clipPath id="([^"]+)"/.exec(s)||[])[1];let g="";[[70,52],[100,88],[128,124]].forEach(([a,b])=>{g+=`<path d="M90,${a+8} C220,${a} 360,${b-14} 500,${b-6}" fill="none" stroke="#9a6a3a" stroke-width="5" opacity=".55"/>`;});[[300,60],[360,74],[420,92]].forEach(([x,y])=>{g+=`<path d="M${x},${y} L${x+22},${y+50}" stroke="#2a201a" stroke-width="6" opacity=".35" stroke-linecap="round"/>`;});g+=`<rect x="186" y="92" width="24" height="22" rx="2" fill="#1d1410" opacity=".85"/>`;if(c)s=s.replace(`<path d="M130,58`,`<g clip-path="url(#${c})">${g}</g><path d="M130,58`);s=s.replace(`<path fill="#d8ccb0" stroke="var(--fish-line)" stroke-width="1" stroke-linejoin="round" d="M150,46`,`<path d="M170,28 C164,0 160,-22 152,-40" fill="none" stroke="var(--fish-line)" stroke-width="2.4" stroke-linecap="round"/><path fill="#d8ccb0" stroke="var(--fish-line)" stroke-width="1" stroke-linejoin="round" d="M150,46`);return s.replace(/viewBox="[^"]*"/,`viewBox="${o.vbK||"10 -48 596 258"}"`).replace("</svg>",(o.marks||[]).map(mark).join("")+"</svg>");};
Object.assign(SRC,{
itfBouz:{t:"市場魚貝類図鑑（ぼうずコンニャク）「イトフエフキ」",u:"https://www.zukan-bouz.com/syu/%E3%82%A4%E3%83%88%E3%83%95%E3%82%A8%E3%83%95%E3%82%AD"},
itfFB:{t:"FishBase「Lethrinus genivittatus, Longspine emperor」",u:"https://www.fishbase.se/summary/Lethrinus-genivittatus.html"},
itfFBg:{t:"FishBase「Population growth: Lethrinus genivittatus」（ニューカレドニアの成長式）",u:"https://fishbase.se/popdyn/PopGrowthList.php?ID=1865"},
itfBis:{t:"JAMSTEC BISMaL「Lethrinus genivittatus イトフエフキ」出現記録",u:"https://www.godac.jamstec.go.jp/bismal/j/view/9012302"},
itfAM:{t:"Australian Museum「Threadfin Emperor, Lethrinus genivittatus」",u:"https://australian.museum/learn/animals/fishes/threadfin-emperor-lethrinus-genivittatus/"},
itfNak:{t:"Nakamura Y ほか（2009）The effects of distance from coral reefs on seagrass nursery use by 5 emperor fishes at the southern Ryukyu Islands, Japan. Fisheries Science 75:1401-1408",u:"https://link.springer.com/article/10.1007/s12562-009-0163-4"}
});
Object.assign(FIGS,{
"itf-body":()=>figKeysK("イトフエフキの体（見分けのポイント）",{kind:"itofuefuki",label:"番号付きのイトフエフキの図",marks:[[1,154,-34,230,-30],[2,198,103,250,200],[3,300,80,330,-30],[4,330,74,420,200],[5,60,106,40,-30]]},
["<b>背びれの第2棘が糸のように長い</b>。属で唯一（FishBase）。取れやすい（ぼうず）","胸びれの上に<b>四角い黒斑</b>（FAO・Australian Museum）","<b>褐色の縦筋が2〜3本</b>（FAO・Australian Museum）","体の横に<b>斜めの黒っぽい帯</b>が散らばる（FAO）","頬に鱗がない。属の特徴（FAO）"],"模式図。死ぬと色がくすむ（ぼうず）。"),
"itf-compare":()=>figPair("イトフエフキと似た仲間",[["イトフエフキ","フエフキダイ科 フエフキダイ属",{kind:"itofuefuki",label:"イトフエフキの模式図"},"背びれの棘が糸状。四角い黒斑。全長25cmまで"],["フエフキダイ","フエフキダイ科 フエフキダイ属",{kind:"fuefukidai",label:"フエフキダイの模式図"},"糸状の棘はない。目のまわりに途切れた青線。60cmに達する"],["ハマフエフキ","フエフキダイ科 フエフキダイ属",{kind:"fuefuki",label:"ハマフエフキの模式図"},"頬に青い斜めの帯。80cm超"]],"イトフエフキはFAO・ぼうず、ほか2種は本図鑑の各ページの出典による。"),
"itf-size":()=>figBarsH("大きさの目安（cm）",[["卵の直径",0.08,"var(--r1)"],["よく見る大きさ（全長）",15,"var(--sea)"],["雌が雄に変わる（全長）",18,"var(--r2)"],["国内の標準体長（目安）",20,"var(--r3)"],["最大（全長）",25,"var(--ochre)"]],"cm","FAO（Carpenter・Allen 1989）、FishBase、ぼうずコンニャク。"),
"itf-grow":()=>figBarsH("成長の頭打ち（ニューカレドニア・尾叉長 cm）",[["雌の極限体長",16.2,"var(--ochre)"],["雄の極限体長",18.5,"var(--sea)"]],"cm","FishBaseの成長式（雌K0.86・雄K0.87）。若いうちに急いで育ち、すぐ止まる。最高年齢は7歳。"),
"itf-season":()=>figGantt("イトフエフキの一年",[["産卵の盛期（ニューカレドニア）",[[7,12,"var(--r1)"]]],["旬（推測・日本）",[[5,6,"var(--ochre)"]]],["釣れやすい（本州中部・経験則）",[[7,11,"var(--sea)"]]]],"産卵はFAO（南半球の値）。旬はぼうずコンニャクの推測。日本での産卵期は知見乏しい。"),
"itf-temp":()=>figThermo("卵と水温",[[20,"卵は約20℃で1.6日でふ化（FAO）"]],"卵は直径0.8mmの浮く卵（FAO）。日本の水温での観察は知見乏しい。")
});
FISH.push({
id:"itofuefuki",name:"イトフエフキ",kana:"いとふえふき 糸笛吹 タバミ タバメ ロウグイ ドオグイ ドキ シクジロ イノームルー Longspine emperor Threadfin emperor Lethrinus genivittatus nematacanthus",
sci:"Lethrinus genivittatus",author:"Valenciennes, 1830",
en:"Longspine emperor",family:"フエフキダイ科 フエフキダイ属",
base:"本州中部太平洋側（館山〜紀伊半島）の藻場・砂礫域。紀伊半島に多い。生態の数字は南の海の報告",
hero:{kind:"itofuefuki"},heroCap:"背びれの一本が糸のように伸びる。小さなフエフキダイ",
rating:[0,0,0,1,1,2,2,3,3,3,2,0],spawn:[7,8,9,10,11,12],
lead:"背びれの棘が一本だけ糸のように長い、手のひらサイズのフエフキダイ。藻場の小物だが味は上品。",
profileSrc:["itfBouz","itfFB","ffdFao"],
profile:[
["和名","イトフエフキ（糸笛吹）[確]"],
["学名","<i>Lethrinus genivittatus</i> [確]"],
["英名","Longspine emperor・Threadfin emperor [確]"],
["分類","フエフキダイ科 フエフキダイ属 [確]"],
["大きさ","普通15cm。最大全長25cm [確]"],
["寿命","最高7歳 [確]"],
["産卵期","7〜12月が盛期（ニューカレドニア）。日本は知見乏しい [確]"],
["主な釣り方","ちょい投げ・投げ・波止のエサ釣りの外道 [経]"]
],
sections:[
{h:"分類と名前",html:`
<p>フエフキダイ科フエフキダイ属 [確]。</p>
<p><b>記載。</b>1830年、ヴァランシエンヌ [確]。</p>
<p><b>旧名。</b>長く<i>L. nematacanthus</i>の名で知られた [確]。</p>
<p><b>混乱。</b><i>genivittatus</i>の名は多くの別種に誤用された [確]。</p>
<p><b>和名。</b>糸状に伸びる背びれの棘から、とされる [説]。</p>
<p><b>別の説。</b>体の黄色い筋を絹糸に見立てた、とも [説]。</p>
<p><b>地方名。</b>タバミ・ロウグイ（和歌山）、ドキ（長崎）など [確]。</p>`,src:["itfBouz","itfFB","ffdFao"]},
{h:"形態と見分け方",html:`
<figure class="fig" data-fig="itf-body"></figure>
<p><b>糸状の棘。</b>背びれの第2棘が最も長い [確]。</p>
<p><b>長さ。</b>体高の半分を大きく超えることも [確]。</p>
<p><b>取れやすい。</b>釣ると切れていることがある [確]。</p>
<p><b>黒斑。</b>胸びれの上に四角い黒い斑 [確]。</p>
<p><b>色。</b>背は淡褐色、腹は白。縦筋が2〜3本 [確]。</p>
<p><b>ひれ。</b>背びれ10棘9軟条、しりびれ3棘8軟条 [確]。</p>
<p><b>側線鱗。</b>46〜47枚。頬に鱗なし [確]。</p>
<figure class="fig" data-fig="itf-compare"></figure>
<p class="note">死ぬと色がくすむ。棘が切れたら黒斑で見る [確]。</p>`,src:["ffdFao","itfFB","itfAM","itfBouz"]},
{h:"分布と生息環境",html:`
<p><b>日本海側。</b>佐渡〜九州西岸 [確]。</p>
<p><b>太平洋側。</b>館山〜九州南岸。伊豆諸島も [確]。</p>
<p><b>南。</b>種子島・琉球列島 [確]。</p>
<p><b>多い所。</b>紀伊半島で個体数が多いようだ [説]。</p>
<p><b>国外。</b>済州島・台湾・インドネシア・豪州北部など [確]。</p>
<p><b>すみか。</b>浅い砂地・藻場・マングローブ・礁の斜面 [確]。</p>
<p><b>水深。</b>5〜25m [確]。</p>
<p><b>汽水。</b>河口に入り、川に入ることも [確]。</p>
<p class="note">徳島では南方系のフエフキ類の増加が報告された [確]。</p>`,src:["itfBouz","ffdFao","itfFB","itfBis","itfAM","ysfTks"]},
{h:"生活史",html:`
<figure class="fig" data-fig="itf-season"></figure>
<p><b>産卵。</b>ニューカレドニアで7〜12月に長い盛期 [確]。</p>
<figure class="fig" data-fig="itf-temp"></figure>
<p><b>卵。</b>浮く球形の卵。直径0.8mm [確]。</p>
<p><b>ふ化。</b>約20℃で1.6日 [確]。</p>
<p><b>性転換。</b>雌から雄に変わる [確]。</p>
<p><b>変わる大きさ。</b>全長18cm前後 [確]。</p>
<p><b>豪州。</b>雌の方が小さく、数が多い [確]。</p>
<figure class="fig" data-fig="itf-grow"></figure>
<p><b>成長。</b>極限体長16〜19cm。成長はとても速い [確]。</p>
<figure class="fig" data-fig="itf-size"></figure>
<p><b>寿命。</b>最高7歳 [確]。</p>
<p class="note">日本での産卵期・成熟・年齢は知見乏しい。</p>`,src:["ffdFao","itfFB","itfFBg"]},
{h:"食性と行動",html:`
<p><b>食べ物。</b>主に甲殻類と小魚 [確]。</p>
<p><b>栄養段階。</b>3.7と推定 [確]。</p>
<p><b>群れ。</b>単独か小さな群れ [確]。</p>
<p><b>移動。</b>回遊しない魚とされる [確]。</p>
<p><b>藻場育ち。</b>同属の稚魚は藻場を育ち場にする [確]。</p>
<p class="note">本種の稚魚が日本の藻場を使うかは要確認。</p>`,src:["ffdFao","itfFB","itfNak"]}
],
calSrc:["itfBouz","ffdFao","ysfTks"],
calendar:{rows:[
["1","越冬（要確認）","やや深い砂礫域（要確認）","小〜中","×","—"],
["2","越冬（要確認）","やや深い砂礫域","小〜中","×","—"],
["3","水温上昇","砂礫域","小〜中","×","—"],
["4","接岸（要確認）","藻場・砂礫域","小〜中","△","ちょい投げ"],
["5","旬（推測）","藻場・砂礫域","中","△","ちょい投げ・投げ"],
["6","旬（推測）","藻場","中","○","ちょい投げ・投げ"],
["7","摂餌","藻場・砂地","中","○","投げ・波止"],
["8","摂餌","藻場・砂地","中","◎","投げ・波止"],
["9","摂餌","藻場・砂地","中","◎","投げ・波止"],
["10","摂餌","藻場・砂礫域","中","◎","投げ・波止"],
["11","水温低下","砂礫域","小〜中","○","波止・定置網"],
["12","深みへ（要確認）","砂礫域","小〜中","×","—"]],
note:"旬は晩春〜初夏の推測 [説]。日本の産卵期は知見乏しい。月ごとの評価は経験則 [経]。"},
tactics:[
["投げ釣り","7〜10月","紀伊半島・四国南岸の藻場まじりの砂浜","朝夕","底","投げ竿25〜30号・PE0.8〜1.5号＋力糸・天秤オモリ20〜25号・流線8〜10号（要確認）","イソメ類","藻場の際をゆっくり引く [経]"],
["ちょい投げ","5〜10月","港内・藻場まわりの砂地","日中〜夕方","底","2〜3mの竿・ナイロン2〜3号・ジェット天秤8〜15号・2本針（要確認）","アオイソメ","キス・ハゼ狙いの外道で混じる [経]"],
["波止のエサ釣り（ウキ・探り）","7〜11月","藻場に面した堤防・ゴロタ","朝夕","中層〜底","磯竿1〜1.5号・道糸2〜3号・ハリス1.5〜2号・チヌ針1〜2号（要確認）","オキアミ・イソメ","小さいアタリで合わせる [経]"],
["小型ルアー","夏〜秋","藻場の砂地（要確認）","日中","底","ライトゲーム竿・PE0.3〜0.4号・リーダー1.5〜2号（要確認）","小型ジグヘッド＋ワーム","狙った報告は少なく知見乏しい"]],
tacticsNote:"引きは小気味よいが軽い。ドラグは緩めでよい [経]。背びれの棘は鋭い。タオルで持つ [経]。藻場は滑る。磯靴とライフジャケットを着る [経]。体長制限・採捕規則は府県・漁協に要確認。",
logic:[
{q:"「小さいフエフキダイは若い魚」",v:"否定的",c:"s",a:"本種は全長25cmまでの小型種。15cm前後で成魚。",src:["ffdFao","itfFB"]},
{q:"「藻場の魚なので外海にはいない」",v:"否定的",c:"s",a:"藻場や砂地のほか、礁の外側の斜面にもすむ。",src:["ffdFao","itfFB"]},
{q:"「南の魚が本州で増えている」",v:"一部支持",c:"s",a:"徳島で南方系のフエダイ・フエフキ類の増加が報告。原因は未確定。",src:["ysfTks"]},
{q:"「大きい個体はみな雄」",v:"支持",c:"s",a:"雌から雄に変わる。全長18cm前後で性転換するとされる。",src:["itfFB","ffdFao"]},
{q:"「小物は味が落ちる」",v:"否定的",c:"k",a:"上品な白身で美味とされる。ただし身はやや水っぽい。",src:["itfBouz"]}],
fishery:`
<p><b>漁法。</b>定置網に混じる [確]。</p>
<p><b>西日本。</b>1980年代から定置網にしばしば混じった [確]。</p>
<p><b>関東。</b>以前は珍しかった。今は珍しくない [確]。</p>
<p><b>流通。</b>小型で商品価値は低い。関東ではほぼ流通しない [確]。</p>
<p><b>海外。</b>小さく、漁業の重要度は低い [確]。</p>
<p><b>強さ。</b>回復力は中程度。倍増に1.4〜4.4年 [説]。</p>
<p><b>漁獲への弱さ。</b>低い（100点中17）と推定 [説]。</p>
<p><b>IUCN。</b>低懸念（2009年）[確]。</p>
<p class="note">国の資源評価の対象外（要確認）。種別の統計はほぼない。</p>`,
fisherySrc:["itfBouz","ffdFao","itfFB"],
food:`
<p><b>身。</b>上品な白身で味がよい [確]。</p>
<p><b>弱点。</b>身はやや水っぽく、もろい [確]。</p>
<p><b>皮。</b>やや厚く、皮目に風味がある [確]。</p>
<p><b>鱗。</b>薄いがやや硬い。骨は硬くない [確]。</p>
<p><b>料理。</b>焼霜造り・塩焼き・煮つけ・唐揚げ・みそ汁 [確]。</p>
<p><b>中華。</b>剁辣椒（唐辛子漬け）の蒸し物も合う [確]。</p>
<p class="note">選ぶなら色が濃く、目が澄んだもの [確]。</p>`,
foodSrc:["itfBouz"],
stories:[
{h:"属でただ一本の糸",b:"フエフキダイ属は40種近い大所帯。",f:"背びれの第2棘が長く伸びるのは本種だけ。",src:["itfFB"],c:"確"},
{h:"糸は切れやすい",b:"名前の決め手になる棘。",f:"取れやすく、釣った魚では切れていることも。",src:["itfBouz"],c:"確"},
{h:"1日半で生まれる",b:"浮く小さな卵を産む。",f:"約20℃なら1.6日でふ化する。",src:["ffdFao"],c:"確"},
{h:"雌から雄へ",b:"フエフキダイの仲間に多い性転換。",f:"本種は全長18cm前後で雄に変わるとされる。",src:["itfFB"],c:"確"},
{h:"7年の短い一生",b:"成長は極めて速い。",f:"若いうちにほぼ育ち切り、最高でも7歳。",src:["itfFB","itfFBg"],c:"確"},
{h:"名前が渋滞した魚",b:"学名の歴史の話。",f:"本種の学名は多くの別種に誤用されてきた。",src:["itfFB"],c:"確"},
{h:"関東でも珍しくなくなった",b:"かつては西日本の定置網の魚。",f:"今は関東でも見かけるという。",src:["itfBouz"],c:"説"}],
mysteries:[
"日本での産卵期・産卵場は知見乏しい",
"本州中部で越冬し定着しているかは要確認",
"稚魚が日本の藻場をどう使うかは要確認",
"糸状の棘が何の役に立つのかは知見乏しい",
"日本での年齢と成長は知見乏しい",
"関東で増えた理由が水温か黒潮かは要確認"],
mysterySrc:["itfBouz","itfFB","itfNak","ysfTks"],
allSrc:["itfBouz","itfFB","itfFBg","ffdFao","itfBis","itfAM","itfNak","ysfTks"]
});
