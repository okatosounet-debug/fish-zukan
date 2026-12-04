DRAW.minokasago=o=>{const id="gmk"+(++gid),h=o.hana,c=h?"#8a3424":"#b5533c",M=`fill="#f2c9b8" fill-opacity=".55" stroke="var(--fish-line)" stroke-width=".8"`,B="M26,124 C34,86 90,66 170,66 C262,66 362,80 432,102 C470,112 490,114 500,116 L500,134 C480,140 452,148 420,156 C340,172 240,180 160,178 C90,176 38,162 26,130 Z";let s=`<defs><clipPath id="${id}"><path d="${B}"/></clipPath></defs>`;for(let i=0;i<13;i++){const x=112+i*15,t=-6+Math.abs(i-3)*5;s+=`<path ${M} d="M${x},70 L${x+3},${t} L${x+15},70 Z"/><path d="M${x+3},70 L${x+3},${t}" stroke="${c}" stroke-width="2.2" stroke-dasharray="7 5"/>`;}s+=`<path ${M} d="M300,74 C330,40 380,44 414,86 Z"/><path ${M} d="M356,160 L372,206 L398,202 L424,152 Z"/><path ${M} d="M494,112 C520,100 552,92 590,88 L590,162 C552,158 520,150 494,138 Z"/>`;[[150,176,160,236],[150,176,186,240]].forEach(p=>{s+=`<path ${M} d="M${p[0]},${p[1]} L${p[2]},${p[3]} L${p[2]+18},${p[3]-4} Z"/>`;});s+=`<path d="${B}" fill="#efe2d6" stroke="var(--fish-line)" stroke-width="1.3"/><g clip-path="url(#${id})">`;for(let x=40;x<500;x+=26)s+=`<path d="M${x},50 C${x+10},100 ${x-4},150 ${x+8},200" stroke="${c}" stroke-width="${x<130?9:12}" fill="none"/>`;s+=`</g>`;const r=[];for(let a=-62;a<=62;a+=9.5)r.push(a);let fan="M150,128";r.forEach(a=>{const q=a*Math.PI/180,L=240-Math.abs(a)*1.2;fan+=` L${150+L*Math.cos(q)},${128+L*Math.sin(q)}`;});s+=`<path ${M} d="${fan} Z"/>`;r.forEach(a=>{const q=a*Math.PI/180,L=240-Math.abs(a)*1.2,X=150+L*Math.cos(q),Y=128+L*Math.sin(q);s+=`<path d="M150,128 L${X},${Y}" stroke="${c}" stroke-width="2.4" stroke-dasharray="14 8"/>`;if(!h)s+=`<path d="M${150+L*.72*Math.cos(q-.04)},${128+L*.72*Math.sin(q-.04)} L${150+L*.72*Math.cos(q+.04)},${128+L*.72*Math.sin(q+.04)}" stroke="#fff" stroke-width="3" opacity=".8"/>`;});[[520,108],[546,124],[570,104],[540,146],[566,138],[340,62],[380,64],[404,176]].forEach((p,i)=>{if(h||i%2)s+=`<circle cx="${p[0]}" cy="${p[1]}" r="${h?4:2.4}" fill="#1e1410" opacity="${h?.85:.4}"/>`;});s+=`<path d="M84,82 C78,58 66,44 58,30 M84,82 C88,62 82,50 86,38" stroke="${c}" stroke-width="2" fill="none"/><path d="M26,126 C40,134 56,138 72,136" fill="none" stroke="var(--fish-line)" stroke-width="2"/><circle cx="80" cy="96" r="11" fill="var(--eye)" stroke="var(--fish-line)" stroke-width="1.1"/><circle cx="79" cy="96" r="5.4" fill="#13212b"/><circle cx="77" cy="94" r="1.6" fill="#fff"/>`;(o.marks||[]).forEach(m=>{s+=mark(m);});return `<svg viewBox="${o.vbK||"10 -16 590 280"}" role="img" aria-label="${o.label||(h?"ハナミノカサゴ":"ミノカサゴ")+"のイラスト"}">${s}</svg>`;};
Object.assign(SRC,{
mnkBouz:{t:"市場魚貝類図鑑（ぼうずコンニャク）「ミノカサゴ」",u:"https://www.zukan-bouz.com/syu/%E3%83%9F%E3%83%8E%E3%82%AB%E3%82%B5%E3%82%B4"},
mnkFb:{t:"FishBase「Pterois lunulata, Luna lion fish」",u:"https://www.fishbase.se/summary/13132"},
mnkWen:{t:"Wikipedia英語版「Luna lionfish」",u:"https://en.wikipedia.org/wiki/Luna_lionfish"},
mnkWja:{t:"ウィキペディア日本語版「ミノカサゴ」",u:"https://ja.wikipedia.org/wiki/%E3%83%9F%E3%83%8E%E3%82%AB%E3%82%B5%E3%82%B4"},
mnkMM25:{t:"松沼瑞樹・本村浩之（2025）フサカサゴ科ミノカサゴ亜科に帰属する属の標準和名．Ichthy 54:69-71",u:"https://www.museum.kagoshima-u.ac.jp/ichthy/INHFJ_2025_054_069.pdf"},
mnkMM11:{t:"松沼瑞樹・本村浩之（2011）ミズヒキミノカサゴ（新称）Pterois mombasae の日本からの初記録．魚類学雑誌58(1):27-40",u:"https://www.museum.kagoshima-u.ac.jp/staff/motomura/2011_04_mizuhikiminokasago.pdf"},
mnkSado:{t:"新潟大学 佐渡自然共生科学センター 臨海実験所「Pterois lunulata」",u:"https://www.sc.niigata-u.ac.jp/sc/sadomarine/english/marinelife/minokasago.html"},
mnkKaken:{t:"塩見一雄（1989）魚類の刺毒に関する生化学的研究．科研費 実績報告書（KAKENHI-PROJECT-63560202）",u:"https://kaken.nii.ac.jp/en/report/KAKENHI-PROJECT-63560202/635602021989jisseki"},
mnkGard:{t:"Gardner PG ほか（2015）Reproductive biology of invasive lionfish (Pterois spp.). Frontiers in Marine Science 2:7",u:"https://www.frontiersin.org/articles/10.3389/fmars.2015.00007/full"},
mnkAL:{t:"Albins MA & Lyons PJ（2012）Invasive red lionfish Pterois volitans blow directed jets of water at prey fish. MEPS 448:1-5",u:"https://int-res.com/abstracts/meps/v448/p1-5"},
mnkTH:{t:"TSURI HACK「じつはミノカサゴが超旨いって知ってました？」",u:"https://tsurihack.com/8064"},
mnkTot:{t:"鳥取県「海の危険な生き物」（注意喚起資料）",u:"https://www.pref.tottori.lg.jp/secure/923265/kikenseibutu.pdf"}
});
Object.assign(FIGS,{
"mnk-body":()=>figKeysK("ミノカサゴの体（見分けのポイント）",{kind:"minokasago",vbK:"10 -34 590 316",label:"番号付きのミノカサゴの図",marks:[[1,300,200,330,270],[2,160,-4,220,-26],[3,50,150,30,270],[4,540,128,560,-26],[5,230,120,140,270]]},
["<b>大きな胸びれ</b>。軟条は枝分かれしない（ぼうずコンニャク）","<b>長い背びれの棘に毒</b>（ぼうずコンニャク）","<b>頭の腹面に模様がない</b>（ぼうずコンニャク）","<b>尾びれの黒点は薄いか少ない</b>（ウィキペディア）","<b>体の帯に格子状の模様</b>（Wikipedia英語版）"],"模式図。棘や帯の数は単純化している。"),
"mnk-compare":()=>figPair("ミノカサゴと似た魚",[["ミノカサゴ","フサカサゴ科 ミノカサゴ属",{kind:"minokasago",label:"ミノカサゴの模式図"},"尾びれの黒点が薄い。北海道南部〜九州"],["ハナミノカサゴ","フサカサゴ科 ミノカサゴ属",{kind:"minokasago",hana:true,label:"ハナミノカサゴの模式図"},"赤褐色が濃い。尾びれに黒点。下あごにも模様"],["オニカサゴ","フサカサゴ科 オニカサゴ属",{kind:"onikasago",label:"オニカサゴの模式図"},"皮弁が多い。浅い岩礁にすむ"]],"違いはウィキペディア・TSURI HACK、オニカサゴは本図鑑のページによる。"),
"mnk-size":()=>figBarsH("ミノカサゴの大きさ（資料による違い）",[["最大全長（FishBase）",35,"var(--r2)"],["釣り記事の目安の上限（TSURI HACK）",40,"var(--ochre)"],["普通の全長（FishBase）",25,"var(--sea)"],["体長（ぼうずコンニャク）",25,"var(--sea)"],["佐渡で撮影された成魚",20,"var(--r1)"]],"cm","釣り記事の30〜40cmは他資料より大きい（要確認）。"),
"mnk-depth":()=>figBarsH("ミノカサゴの記録された深さ",[["FishBase の範囲（下限）",172,"var(--r2)"],["FishBase の範囲（上限）",132,"var(--r2)"],["佐渡の成魚（2月・11℃）",26,"var(--sea)"],["佐渡の幼魚（9月・24℃）",20,"var(--sea)"]],"m","日本では浅い岩礁で見られる（ぼうずコンニャク）。FishBase の値との差は要確認。"),
"mnk-season":()=>figGantt("ミノカサゴの一年（本州中部）",[["産卵期（推測）",[[8,9,"var(--r3)"]]],["旬（ぼうずコンニャク）",[[4,8]]],["岸で見かける（経験則）",[[6,11,"var(--sea)"]]]],"産卵期・旬はぼうずコンニャクの筆者の推測。岸での時期は経験則 [経]。"),
"mnk-life":()=>figLifeG("ミノカサゴの一生",[["卵","ゼラチン質の塊で産む","—","属では浮く卵塊"],["仔魚","浮遊","—","本種の知見乏しい"],["幼魚","砂底・岩礁","5cm（佐渡・9月）","黒潮に運ばれるとみられる [説]"],["成魚","浅い岩礁","25cm前後（最大35cm）","単独で小魚・甲殻類を食べる"]])
});
FISH.push({
id:"minokasago",name:"ミノカサゴ",kana:"みのかさご 蓑笠子 ヤマノカミ キミオコゼ シダオコゼ マテシバシ ナヌカバシリ キヨモリ ミノウオ Luna lionfish Japanese lionfish",
sci:"Pterois lunulata",author:"Temminck & Schlegel, 1843",
en:"Luna lionfish",family:"フサカサゴ科 ミノカサゴ属",
base:"本州中部の太平洋岸（相模湾・伊豆・紀伊半島）と日本海側の浅い岩礁・砂底",
hero:{kind:"minokasago"},heroCap:"蓑のような胸びれと、毒のある長い背びれ",
rating:[1,1,1,1,1,2,2,2,2,2,1,1],spawn:[8,9],
lead:"蓑をまとったような大きなひれの魚。背びれに強い毒がある。見た目に反して身は上質な白身で、知る人ぞ知る美味だ。",
profileSrc:["mnkBouz","mnkFb","mnkWen","mnkMM25"],
profile:[
["和名","ミノカサゴ [確]"],
["学名","<i>Pterois lunulata</i> [確]"],
["英名","Luna lionfish・Japanese lionfish [確]"],
["分類","フサカサゴ科 ミノカサゴ属 [確]"],
["大きさ","全長25cm前後。最大35cm [確]"],
["寿命","知見乏しい（要確認）"],
["産卵期","8月末〜9月か（推測）[説]"],
["主な釣り方","堤防の探り釣り・ウキ釣りの外道 [確]"]
],
sections:[
{h:"分類と名前",html:`
<p>フサカサゴ科ミノカサゴ亜科ミノカサゴ属 [確]。</p>
<p><b>日本の仲間。</b>同属はハナミノカサゴとの2種 [確]。</p>
<p><b>記載。</b>1843年、基準産地は長崎湾 [確]。</p>
<p><b>学名。</b><i>lunulata</i>は「三日月形の」[確]。</p>
<p><b>由来。</b>胸びれの三日月の斑からとみられる [説]。</p>
<p><b>和名。</b>神奈川県三崎の呼び名。ひれを蓑に見立てた [確]。</p>
<p><b>同種説。</b>遺伝子では<i>P. russelii</i>と同じ種の可能性 [説]。</p>
<p class="note">大隅半島で<i>P. russelii</i>に似た個体の報告がある。精査中 [確]。</p>`,src:["mnkBouz","mnkWen","mnkMM25"]},
{h:"形態と見分け方",html:`
<figure class="fig" data-fig="mnk-body"></figure>
<p><b>ひれ。</b>胸・背・しりびれがとても大きい [確]。</p>
<p><b>胸びれ。</b>軟条はすべて枝分かれしない [確]。</p>
<p><b>膜。</b>胸びれの膜は軟条の先まで届く [確]。</p>
<p><b>属の特徴。</b>しりびれの棘は3本 [確]。</p>
<p><b>うろこ。</b>側線上方の鱗は7〜10枚 [確]。</p>
<p><b>大型。</b>背・しり・尾の軟条部に斑が出る [確]。</p>
<figure class="fig" data-fig="mnk-compare"></figure>
<p><b>決め手。</b>尾びれの黒点が濃いのはハナミノカサゴ [確]。</p>
<p class="note">斑の有無は資料でぶれる。複数の特徴で見る [経]。</p>`,src:["mnkBouz","mnkMM11","mnkWen","mnkWja","mnkTH"]},
{h:"分布と生息環境",html:`
<p><b>日本。</b>北海道〜九州の日本海側、津軽海峡〜屋久島の太平洋側 [確]。</p>
<p><b>瀬戸内海。</b>分布する [確]。</p>
<p><b>海外。</b>朝鮮半島・台湾〜オーストラリア北岸 [確]。</p>
<p><b>すみか。</b>浅い岩礁域 [確]。</p>
<p><b>砂底。</b>岩が点在する開けた砂底にも [確]。</p>
<figure class="fig" data-fig="mnk-depth"></figure>
<p><b>佐渡。</b>2月に水温11℃の砂底で成魚 [確]。</p>
<p class="note">FishBase の水深132〜172mは浅場の記録と合わない（要確認）。</p>`,src:["mnkBouz","mnkFb","mnkWen","mnkSado"]},
{h:"生活史",html:`
<figure class="fig" data-fig="mnk-season"></figure>
<p><b>産み方。</b>卵生。ゼラチン質に包まれた卵 [確]。</p>
<p><b>産卵期。</b>8月末〜9月と推測される [説]。</p>
<p><b>属の例。</b>卵塊は中空のゼリーで、水に浮く [確]。</p>
<p><b>頻度。</b>カリブ海の外来種は2〜3日おきに産む [確]。</p>
<p><b>卵数。</b>同じく1回1800〜約4万2千粒 [確]。</p>
<figure class="fig" data-fig="mnk-size"></figure>
<p><b>本種。</b>卵数・成熟体長は知見乏しい（要確認）。</p>
<figure class="fig" data-fig="mnk-life"></figure>
<p class="note">増える力は中程度。倍加1.4〜4.4年の推定 [説]。</p>`,src:["mnkBouz","mnkGard","mnkFb"]},
{h:"食性と行動",html:`
<p><b>食べ物。</b>小魚と甲殻類 [確]。</p>
<p><b>栄養段階。</b>3.7の推定 [説]。</p>
<p><b>暮らし。</b>多くは単独で泳ぐ [確]。</p>
<p><b>気性。</b>追い回すと人に向かってくる [説]。</p>
<p><b>水鉄砲。</b>近縁種は獲物に水を吹きかけて狩る [確]。</p>
<p><b>効果。</b>獲物の向きを変え、頭から飲み込みやすい [説]。</p>
<p class="note">本種での水鉄砲の観察は確認できず（要確認）。</p>`,src:["mnkFb","mnkTH","mnkWja","mnkAL"]}
],
calSrc:["mnkBouz","mnkTH"],
calendar:{rows:[
["1","低活性","やや深い岩礁","小","△","船"],
["2","低活性","岩礁・砂底","小","△","船"],
["3","低活性","岩礁","小","△","船"],
["4","旬始め","岩礁","中","△","探り・船"],
["5","旬","岩礁","中","△","探り・ウキ"],
["6","活発","浅い岩礁","中","○","探り・ウキ"],
["7","活発","浅い岩礁","中","○","探り・ウキ・ルアー"],
["8","産卵期か","浅い岩礁","中","○","探り・ウキ・ルアー"],
["9","産卵期か","浅い岩礁","中","○","探り・ウキ・ルアー"],
["10","活発","岩礁","中","○","探り・ルアー"],
["11","落ち","岩礁","小〜中","△","探り"],
["12","低活性","やや深い岩礁","小","△","船"]],
note:"旬・産卵期はぼうずコンニャクの推測 [説]。釣れ具合と居場所は経験則 [経]。"},
tactics:[
["探り釣り（堤防）","6〜10月","澄んだ港の壁際・テトラ","日中","底〜中層","短竿・ブラクリ3〜5号・道糸2〜3号","サンマの切り身・オキアミ","姿を見つけて目の前に落とす [確]"],
["ジグヘッド・ワーム","6〜10月","港の岩礁・壁際","朝夕","中層〜底","ライトロッド・PE0.4〜0.6号・リーダー6〜8lb","ジグヘッド2〜5g・小型ワーム","カサゴと同じ要領で誘う [確]"],
["ウキ釣り（小物）","6〜10月","堤防・磯の足元","日中〜夕","中層","磯竿1〜1.5号・ハリス1.5〜2号","オキアミ","メジナやアジ狙いの外道 [経]"],
["投げ釣り（サーフ）","6〜10月","岩の点在する浜","日中","底","投げ竿25〜30号・PE1〜1.5号","イソメ","釣れることがある。狙う釣りではない [確]"],
["船の五目","通年","沖の岩礁","日中","底","各釣りの標準仕掛け","エビ・イソメ","外道で上がることがある [経]"]],
tacticsNote:"多くは外道 [確]。釣れたら素手で触らない [確]。グリップとプライヤーで扱う [確]。針外しが危ないならハリスを切って放す [確]。死んでも毒は残る [確]。刺されたら火傷しない45〜50℃ほどの湯に約1時間（釣り記事）[経]。痛みが強い・息苦しいときはすぐ医療機関へ [確]。",
logic:[
{q:"「ミノカサゴは食べられない」",v:"否定的",c:"s",a:"上質な白身で、刺身・煮付け・汁物になる。流通しにくいだけ。",src:["mnkBouz","mnkTH"]},
{q:"「毒はお湯で弱まる」",v:"一部あり",c:"s",a:"毒はタンパク質で熱に弱いとされる。本種での温度と時間の検証は要確認。",src:["mnkKaken","mnkTH"]},
{q:"「ひれを広げて獲物を追い込む」",v:"一部あり",c:"s",a:"近縁種では水を吹きかける狩りが報告。本種の追い込み方は要確認。",src:["mnkAL"]},
{q:"「派手な魚は群れない」",v:"裏付けあり",c:"k",a:"単独で泳ぐことが多く、外道で1尾ずつ釣れる。",src:["mnkTH"]}],
fishery:`
<p><b>漁法。</b>定置網など [確]。</p>
<p><b>産地。</b>比較的暖かい地域。漁獲量は安定しない [確]。</p>
<p><b>流通。</b>ほぼ産地周辺だけ。関東には希に入る [確]。</p>
<p><b>理由。</b>水分が多く、下ろすのが危ない [確]。</p>
<p><b>評価。</b>IUCNは低懸念（LC、2009年）[確]。</p>
<p><b>国の評価。</b>資源評価の対象とは確認できず（要確認）。</p>
<p><b>遊漁の規制。</b>本種だけの制限は確認できず（要確認）。</p>
<p class="note">観賞魚として人気。持ち帰る前に県の漁業調整規則を確認（要確認）。</p>`,
fisherySrc:["mnkBouz","mnkFb"],
food:`
<p><b>身。</b>白身で水分が多い [確]。</p>
<p><b>旬。</b>4〜8月とされる。大型ほど美味 [説]。</p>
<p><b>皮。</b>厚く強い。うろこは弱い [確]。</p>
<p><b>コツ。</b>水分を抜く。焼くと硬くなりやすい [確]。</p>
<p><b>料理。</b>煮付け・刺身・焼霜造り・ちり・唐揚げ [確]。</p>
<p><b>汁物。</b>あらから上品なだしが出る [確]。</p>
<p class="note">調理前にハサミで棘を切り落とす [確]。</p>`,
foodSrc:["mnkBouz","mnkTH"],
stories:[
{h:"七日走り回る",b:"広島ではナヌカバシリと呼ぶ。",f:"刺されたら痛みで7日走り回る意味とされる。",src:["mnkWja"],c:"説"},
{h:"待て、しばし",b:"三重の呼び名はマテシバシ。",f:"見つけてもすぐ触るなという戒め。",src:["mnkBouz"],c:"確"},
{h:"清盛の名を持つ魚",b:"山口ではキヨモリと呼ぶとされる。",f:"華やかな衣の下に武器を隠す姿から。",src:["mnkWja"],c:"説"},
{h:"毒の正体は大きなタンパク",b:"致死作用と溶血作用は同じ成分。",f:"分子量は約9万と推定された。",src:["mnkKaken"],c:"確"},
{h:"獲物に水鉄砲",b:"近縁のハナミノカサゴの観察。",f:"獲物に水を吹き、頭から飲み込む。",src:["mnkAL"],c:"確"},
{h:"佐渡の冬に生きる",b:"南の魚の印象が強い。",f:"佐渡では水温11℃の2月に成魚が撮影された。",src:["mnkSado"],c:"確"}],
mysteries:[
"本種の産卵期と産卵行動は推測の段階",
"<i>P. russelii</i>と同じ種かは要確認",
"記録水深（浅場と132m以深）の食い違いは要確認",
"年齢と成長は知見乏しい",
"冬の日本海での越冬の仕組みは要確認"],
mysterySrc:["mnkBouz","mnkWen","mnkFb","mnkSado"],
allSrc:["mnkBouz","mnkFb","mnkWen","mnkWja","mnkMM25","mnkMM11","mnkSado","mnkKaken","mnkGard","mnkAL","mnkTH","mnkTot"]
});
