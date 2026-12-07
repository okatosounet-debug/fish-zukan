DRAW.zezera=o=>{const id="gzz"+(++gid),sp=o.sp||"",m=sp==="male",y=sp==="yodo",h=y?10:0,F=`fill="${m?"#4a4650":"#d6cdb4"}" fill-opacity=".85" stroke="var(--fish-line)" stroke-width="1" stroke-linejoin="round"`,B=`M16,122 C16,104 40,${92-h} 90,${88-h} C200,${80-h} 360,${92-h/2} 500,112 L500,${136+h/2} C380,${146+h} 240,${158+h} 130,${156+h} C60,${154+h} 18,${142+h/2} 16,122 Z`;let s=`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${m?"#2a2630":"#8a7c5c"}"/><stop offset=".5" stop-color="${m?"#4c4652":"#d3c8a8"}"/><stop offset=".78" stop-color="${m?"#6e6876":"var(--belly)"}"/><stop offset="1" stop-color="var(--belly)"/></linearGradient><clipPath id="${id}c"><path d="${B}"/></clipPath></defs><path ${F} d="M196,${86-h} L210,${36-h} L226,${40-h} C236,${56-h} 246,${66-h} 268,${84-h} Z"/><path ${F} d="M250,${156+h} L264,${182+h} L284,${154+h} Z"/><path ${F} d="M372,${148+h} L382,${176+h} L414,${172+h} L416,${142+h} Z"/><path ${F} d="M496,114 C522,98 552,74 590,58 C580,92 570,110 564,124 C570,138 580,156 590,190 C552,174 522,150 496,134 Z"/><path d="${B}" fill="url(#${id})" stroke="var(--fish-line)" stroke-width="1.3"/><g clip-path="url(#${id}c)">`;if(!m){for(let i=0;i<9;i++)s+=`<ellipse cx="${118+i*44}" cy="${122-i*.5}" rx="9" ry="7" fill="#3a3024" opacity=".6"/>`;for(let i=0;i<7;i++)s+=`<ellipse cx="${140+i*52}" cy="${92-h+i*2}" rx="8" ry="5" fill="#3a3024" opacity=".45"/>`;}s+=`</g><path ${F} d="M112,146 C140,150 170,160 192,172 C164,172 136,164 114,154 Z"/><path d="M104,${94-h} C92,112 94,136 106,150" fill="none" stroke="var(--fish-line)" stroke-width="1.1" opacity=".7"/><path d="M110,120 C240,118 390,120 498,124" fill="none" stroke="var(--fish-line)" stroke-width=".8" opacity=".5"/><path d="M22,134 C28,140 36,142 44,140" fill="none" stroke="var(--fish-line)" stroke-width="1.5"/>`;if(m)for(let i=0;i<6;i++)s+=`<circle cx="${118+i*9}" cy="${150+i*2.4}" r="1.6" fill="#f2eee2"/>`;const r=y?7:9.5;s+=`<circle cx="66" cy="${112-h/2}" r="${r}" fill="var(--eye)" stroke="var(--fish-line)" stroke-width="1.1"/><circle cx="65" cy="${112-h/2}" r="${r*.55}" fill="#13212b"/><circle cx="63" cy="${110-h/2}" r="1.5" fill="#fff"/>`;(o.marks||[]).forEach(k=>{s+=mark(k);});return `<svg viewBox="${o.vbK||"6 20 592 186"}" role="img" aria-label="${o.label||"ゼゼラのイラスト"}">${s}</svg>`;};
Object.assign(SRC,{
zzrBouz:{t:"市場魚貝類図鑑（ぼうずコンニャク）「ゼゼラ」",u:"https://www.zukan-bouz.com/syu/%E3%82%BC%E3%82%BC%E3%83%A9"},
zzrOsk:{t:"大阪府立環境農林水産総合研究所 淡水魚図鑑「ゼゼラ」",u:"https://www.knsk-osaka.jp/zukan/zukan_database/tansui/7550b2c27c3946f/6653867ff2338ac.html"},
zzrKyo:{t:"京都府レッドデータブック2015「ゼゼラ」",u:"https://www.pref.kyoto.jp/kankyo/rdb/bio/db/fis0020.html"},
zzrKyoY:{t:"京都府レッドデータブック2015「ヨドゼゼラ」",u:"https://www.pref.kyoto.jp/kankyo/rdb/bio/db/fis0042.html"},
zzrHyo:{t:"兵庫県レッドデータブック 魚類14「ゼゼラ」",u:"https://www.kankyo.pref.hyogo.lg.jp/application/files/6315/0598/3807/14_.pdf"},
zzrAic:{t:"愛知県レッドデータブック 汽水・淡水魚類「ゼゼラ」（谷口義則）",u:"https://kankyojoho.pref.aichi.jp/rdb/pdf/animals/species/tansuigyo/%E3%82%BC%E3%82%BC%E3%83%A9.pdf"},
zzrNies:{t:"国立環境研究所 侵入生物データベース「ゼゼラ」",u:"https://www.nies.go.jp/biodiversity/invasive/DB/detail/50510.html"},
zzrIbk:{t:"茨城県水産試験場 内水面支場 いばらき魚顔帳「カマツカ」（029・ゼゼラとの区別）",u:"https://www.pref.ibaraki.jp/nourinsuisan/naisuishi/gyogancho/documents/029_kamatsuka_1.pdf"},
zzrFb:{t:"FishBase「Biwia zezera」",u:"https://www.fishbase.se/summary/Biwia-zezera.html"},
zzrJaw:{t:"ウィキペディア日本語版「ゼゼラ」",u:"https://ja.wikipedia.org/wiki/%E3%82%BC%E3%82%BC%E3%83%A9"},
zzrKH10:{t:"Kawase, Hosoya（2010）Biwia yodoensis, a new species from the Lake Biwa/Yodo River basin, Japan. Ichthyological Exploration of Freshwaters 21(1)",u:"https://fishbase.se/references/FBRefSummary.php?id=84058"},
zzrAqt:{t:"アクア・トト ぎふ（2025）モツゴ稚魚とゼゼラ稚魚の展示始めました",u:"https://aquatotto.com/%E3%83%A2%E3%83%84%E3%82%B4%E7%A8%9A%E9%AD%9A%E3%81%A8%E3%82%BC%E3%82%BC%E3%83%A9%E7%A8%9A%E9%AD%9A%E3%81%AE%E5%B1%95%E7%A4%BA%E5%A7%8B%E3%82%81%E3%81%BE%E3%81%97%E3%81%9F/"}
});
Object.assign(FIGS,{
"zzr-body":()=>figKeysK("ゼゼラの体（見分けのポイント）",{kind:"zezera",label:"番号付きのゼゼラの図",marks:[[1,22,128,40,190],[2,66,112,70,40],[3,250,120,250,196],[4,226,48,300,32],[5,140,94,150,32]]},
["<b>口ひげがない</b>。カマツカ・ツチフキとの区別点（茨城県）","<b>吻は短く丸い</b>。口は下向きで小さい（京都府）","<b>体側に暗色の丸い斑</b>が縦に並ぶ（京都府・愛知県）","<b>背びれの外縁がくの字に湾入</b>する（京都府）","<b>背中線にも淡黒色の斑</b>が並ぶ（京都府）"],"模式図。斑の濃さには個体差がある。"),
"zzr-compare":()=>figPair("ゼゼラと似た底の小魚",[["ゼゼラ","コイ科 ゼゼラ属",{kind:"zezera",label:"ゼゼラの模式図"},"ひげなし。目が大きい。側線鱗36〜38"],["ヨドゼゼラ","コイ科 ゼゼラ属",{kind:"zezera",sp:"yodo",label:"ヨドゼゼラの模式図"},"目が小さく、体高と尾柄が高い。側線鱗34〜35"],["カマツカ","コイ科 カマツカ属",{kind:"kamatsuka",label:"カマツカの模式図"},"口ひげがある。吻が長い。全長約20cm"]],"京都府RDB・茨城県（魚顔帳）による。ヨドゼゼラは2010年に新種記載。"),
"zzr-male":()=>figPair("繁殖期の雄",[["ふだんの姿","斑が並ぶ",{kind:"zezera",label:"ふだんのゼゼラの模式図"},"灰白色の地に暗色の斑"],["繁殖期の雄","黒くなる",{kind:"zezera",sp:"male",label:"繁殖期の雄の模式図"},"斑が消えて黒くなる。胸びれ前縁に追星2列"]],"京都府RDB・愛知県RDB。愛知県は「紫黒色」と記す。"),
"zzr-size":()=>figBarsH("大きさは資料で幅がある（cm）",[["京都府RDB（体長）",6,"var(--sea)"],["FishBase最大（体長）",6.2,"var(--ochre)"],["侵入生物DB（全長）",8,"var(--r2)"],["愛知県RDB（体長）",10,"var(--r3)"]],"cm","ふつうは5〜6cm。測り方（体長・全長）の違いにも注意。"),
"zzr-grow":()=>figBarsH("ゼゼラの成長（大阪府の資料）",[["生まれて半年（3〜4cm）",4,"var(--sea)"],["生まれて1年（7cm弱）",7,"var(--r3)"]],"cm","大阪府立環境農林水産総合研究所。1年で成熟し、多くは寿命約1年。"),
"zzr-season":()=>figGantt("ゼゼラの一年（資料ごと）",[["産卵（京都府）",[[4,7,"var(--r2)"]]],["産卵（大阪府：4月中旬〜7月下旬）",[[4,7,"var(--ochre)"]]],["旬（ぼうずコンニャク）",[[12,12,"var(--sea)"],[1,4,"var(--sea)"]]]],"産卵は夕方〜夜（大阪府）。"),
"zzr-life":()=>figLifeG("ゼゼラの一生",[["産卵","ヨシ・マコモの根","4〜7月","雄のなわばりに雌が産む"],["卵","根に付着","—","粘着卵。雄が守る"],["稚魚","河原の一時的な水域など","夏","動物プランクトンを食べる"],["成魚","淀みの砂泥底","満1年で成熟","多くは産卵後に死ぬ"]])
});
FISH.push({
id:"zezera",name:"ゼゼラ",kana:"ぜぜら 膳所 イイサン ボウズ ボウズモロコ ムギワラバエ エンドス ドスモロコ ハナタレ チョウチンコ Biwa gudgeon",group:"kawa",
sci:"Biwia zezera",author:"Ishikawa, 1895",
en:"Biwa gudgeon",family:"コイ科 ゼゼラ属",
base:"本州中部の平野の川・湖（自然分布は濃尾平野・琵琶湖。関東の霞ヶ浦などは移入）",
hero:{kind:"zezera"},heroCap:"ひげのない丸い口先と、体側に並ぶ暗色の斑",
rating:[0,0,0,1,1,1,1,1,1,1,0,0],spawn:[4,5,6,7],
lead:"琵琶湖の膳所で見つかった、ひげのない小さな底の魚。雄が水草の根になわばりを持ち、卵を守る。1年で大人になり、多くは1年で一生を終える。",
profileSrc:["zzrBouz","zzrKyo","zzrOsk","zzrFb","zzrJaw"],
profile:[
["和名","ゼゼラ [確]"],
["学名","<i>Biwia zezera</i> [確]"],
["英名","Biwa gudgeon [確]"],
["分類","コイ目 コイ科（カマツカ亜科）ゼゼラ属 [確]"],
["大きさ","体長5〜6cm前後 [確]"],
["寿命","多くは約1年 [確]"],
["産卵期","4〜7月 [確]"],
["主な釣り方","小物釣りの外道（狙う人は少ない）[経]"]
],
sections:[
{h:"分類と名前",html:`
<p>コイ科カマツカ亜科ゼゼラ属 [確]。</p>
<p><b>記載。</b>1895年、石川千代松が記載 [確]。</p>
<p><b>和名。</b>琵琶湖の膳所で見つかったことから [確]。</p>
<p><b>学名。</b>種小名 zezera も膳所にちなむ [確]。</p>
<p><b>イイサン。</b>滋賀の呼び名。頭が取れやすいことから [説]。</p>
<p><b>地方名。</b>ボウズ・ムギワラバエ（京都）など多数 [確]。</p>
<p><b>分かれた種。</b>2010年、淀川系の集団がヨドゼゼラに [確]。</p>
<p class="note">古い記録のゼゼラにはヨドゼゼラが混じる [説]。</p>`,src:["zzrBouz","zzrJaw","zzrKyo","zzrKH10"]},
{h:"形態と見分け方",html:`
<figure class="fig" data-fig="zzr-body"></figure>
<p><b>体。</b>細長い。前は縦に、後ろは横に平たい [確]。</p>
<p><b>口。</b>吻は短く丸い。口は下向きで小さい [確]。</p>
<p><b>ひげ。</b>ない。カマツカ類との区別点 [確]。</p>
<p><b>模様。</b>体側と背中線に暗色の斑が並ぶ [確]。</p>
<p><b>背びれ。</b>外縁がくの字にへこむ [確]。</p>
<figure class="fig" data-fig="zzr-compare"></figure>
<p><b>ヨドゼゼラ。</b>目が小さく、体高と尾柄が高い [確]。</p>
<p><b>側線鱗。</b>ゼゼラ36〜38、ヨドゼゼラ34〜35 [確]。</p>
<figure class="fig" data-fig="zzr-male"></figure>
<p><b>繁殖期の雄。</b>斑が消えて黒くなる [確]。</p>
<p><b>追星。</b>胸びれの前縁に2列並ぶ [確]。</p>
<figure class="fig" data-fig="zzr-size"></figure>
<p class="note">側線鱗の数え方は資料で少し違う（要確認）。</p>`,src:["zzrKyo","zzrKyoY","zzrIbk","zzrAic","zzrJaw"]},
{h:"分布と生息環境",html:`
<p><b>自然分布。</b>濃尾平野・琵琶湖・山陽・九州北部 [確]。</p>
<p><b>日本固有種。</b>海外にはいない [確]。</p>
<p><b>移入先。</b>関東平野・新潟・宮城・静岡など [確]。</p>
<p><b>経路。</b>琵琶湖産アユの放流に混じった [確]。</p>
<p><b>霞ヶ浦。</b>1960年以降に確認 [確]。</p>
<p><b>茨城。</b>久慈川・那珂川などでも確認 [確]。</p>
<p><b>すみ場。</b>流れの少ない淀みの砂底〜砂泥底 [確]。</p>
<p><b>行動。</b>底にいるが、砂にはもぐらない [確]。</p>
<p class="note">兵庫の集団は移入の可能性があり、精査が必要 [確]。</p>`,src:["zzrBouz","zzrNies","zzrOsk","zzrIbk","zzrKyo","zzrHyo","zzrJaw"]},
{h:"生活史",html:`
<figure class="fig" data-fig="zzr-season"></figure>
<p><b>産卵期。</b>4〜7月 [確]。</p>
<p><b>なわばり。</b>雄がヨシやマコモの根に持つ [確]。</p>
<p><b>産卵。</b>夕方〜夜に産卵・放精する [確]。</p>
<p><b>卵。</b>ゼリー状で粘り、根に付く [確]。</p>
<p><b>隠れみの。</b>卵に砂や泥が付いて目立たない [確]。</p>
<p><b>卵の番。</b>雄が卵塊を守る [確]。</p>
<figure class="fig" data-fig="zzr-life"></figure>
<p><b>稚魚。</b>模様はまだなく、育つと現れる [確]。</p>
<figure class="fig" data-fig="zzr-grow"></figure>
<p><b>成長。</b>半年で3〜4cm、1年で7cm弱 [確]。</p>
<p><b>成熟。</b>雌雄とも満1年 [確]。</p>
<p><b>一生。</b>多くは産卵後に死に、寿命は約1年 [確]。</p>
<p class="note">卵の数・ふ化日数の数字は知見乏しい。</p>`,src:["zzrKyo","zzrOsk","zzrAic","zzrAqt","zzrHyo"]},
{h:"食性と行動",html:`
<p><b>口。</b>下向きの小さな口で泥の表面をつつく [確]。</p>
<p><b>食べ物。</b>底の藻類・デトリタス・小さな底生動物 [確]。</p>
<p><b>ほか。</b>動物プランクトン、イトミミズも [確]。</p>
<p><b>稚魚。</b>動物プランクトンを食べて育つ [確]。</p>
<p><b>釣り場。</b>小さなエサを底すれすれに置くと掛かる [経]。</p>
<p class="note">季節ごとの食性の変化は知見乏しい。</p>`,src:["zzrOsk","zzrKyo","zzrHyo","zzrJaw","zzrAqt"]}
],
calSrc:["zzrKyo","zzrOsk","zzrBouz"],
calendar:{rows:[
["1","低水温","深みの淀み","—","×","—"],
["2","低水温","深みの淀み","—","×","—"],
["3","早春","ワンド・水路","4〜6cm","×","—"],
["4","産卵期入り","ヨシ際の砂泥","5〜7cm","△","小物釣りの外道"],
["5","産卵期","ヨシ・マコモの根","5〜7cm","△","小物釣りの外道"],
["6","産卵期","ヨシ・マコモの根","5〜7cm","△","小物釣りの外道"],
["7","産卵期の終わり","淀みの砂泥底","5〜7cm","△","小物釣りの外道"],
["8","新子","浅い淀み","2〜4cm","△","ミャク釣り"],
["9","新子","淀み・ワンド","3〜4cm","△","ミャク釣り"],
["10","秋","淀み・ワンド","3〜5cm","△","タナゴ・モロコの外道"],
["11","晩秋","やや深い淀み","4〜6cm","×","—"],
["12","低水温","深みの淀み","—","×","—"]],
note:"産卵は4〜7月（京都府）、成長は大阪府の資料 [確]。釣れる時期と評価は経験則 [経]。"},
tactics:[
["ウキ釣り（小物）","4〜10月","ワンド・水路の砂泥底","日中","底すれすれ","1.5〜2.4mの小物竿・道糸0.4〜0.6号・極小ウキ・タナゴ針","赤虫・グルテン","ウキ下は底を少しはわせる [経]"],
["ミャク釣り","5〜10月","流れの緩い川の淀み","日中","底","ノベ竿・ガン玉・袖針1〜2号","赤虫・小さなミミズ","小さなアタリを目印で見る [経]"],
["タナゴ・モロコ釣りの外道","通年（冬は少ない）","霞ヶ浦・利根川の水路","日中","底","タナゴ仕掛け","黄身練り・赤虫","モロコ用のポイントで混じる [経]"],
["投げ・ルアー","—","—","—","—","—","—","対象にならない（要確認）"],
["取り込み・扱い","—","—","—","—","抜き上げでよい","—","頭が取れやすいので強く握らない [経]"]],
tacticsNote:"自然分布域では環境省の絶滅危惧II類。釣れたらすぐ放す [経]。関東などでは国内外来種。生かして他の水域へ運ばない [確]。",
logic:[
{q:"「底の小魚はみなカマツカの仲間で、ひげがある」",v:"否定的",c:"s",a:"ゼゼラはカマツカ亜科だが口ひげがない。",src:["zzrIbk","zzrJaw"]},
{q:"「小魚は卵を産みっぱなし」",v:"否定的",c:"s",a:"雄が根になわばりを持ち、卵塊を守る。",src:["zzrKyo","zzrAic","zzrNies"]},
{q:"「湖の小魚は何年も生きる」",v:"否定的",c:"s",a:"満1年で成熟し、多くは約1年で一生を終える。",src:["zzrOsk","zzrAic"]},
{q:"「関東のゼゼラも昔からの在来魚」",v:"否定的",c:"s",a:"アユの放流に混じって琵琶湖から入った。",src:["zzrNies","zzrOsk"]},
{q:"「どこにでもいる雑魚」",v:"一部あり",c:"s",a:"移入先では普通だが、原産地では減っている。",src:["zzrKyo","zzrAic","zzrOsk"]}],
fishery:`
<p><b>琵琶湖。</b>エリ漁でコアユと一緒に獲れる [確]。</p>
<p><b>扱い。</b>アユに混じると二級品とされ嫌われる [確]。</p>
<p><b>環境省。</b>絶滅危惧II類（VU）[確]。</p>
<p><b>府県。</b>京都府は絶滅危惧種、愛知県は準絶滅危惧 [確]。</p>
<p><b>大阪府。</b>絶滅危惧II類。淀川の実態は不明 [確]。</p>
<p><b>減少要因。</b>淀みや根の産卵場の消失、外来魚の食害 [確]。</p>
<p><b>遺伝的撹乱。</b>琵琶湖由来の個体が在来集団と交雑 [確]。</p>
<p><b>外来生物法。</b>規制の対象外（侵入生物DB）[確]。</p>
<p><b>漁業権・遊漁券。</b>小物釣りでも券が要る川・湖がある（要確認）。</p>
<p><b>禁漁期。</b>本種だけの禁漁期は確認できず（要確認）。</p>
<p class="note">各府県の漁業調整規則と漁協の規則を確認（要確認）。</p>`,
fisherySrc:["zzrJaw","zzrBouz","zzrKyo","zzrAic","zzrOsk","zzrNies"],
food:`
<p><b>煮つけ。</b>しょうゆ・酒・砂糖で煮るのが基本 [確]。</p>
<p><b>佃煮。</b>琵琶湖周辺で売られる [確]。</p>
<p><b>から揚げ。</b>琵琶湖付近で売られることがある [確]。</p>
<p><b>味。</b>見た目は悪いが味は悪くない [確]。</p>
<p><b>頭。</b>加熱すると取れやすい [確]。</p>
<p><b>内臓。</b>ほろ苦い [確]。</p>
<p><b>旬。</b>冬〜春 [確]。</p>
<p class="note">原産地では保護が優先。持ち帰りは控えたい [経]。</p>`,
foodSrc:["zzrBouz","zzrJaw"],
stories:[
{h:"井伊直弼のあだ名",b:"滋賀では「イイサン」と呼ぶ。",f:"頭が取れやすいことを、桜田門外の変にかけたとされる。",src:["zzrJaw"],c:"説"},
{h:"膳所生まれの名前",b:"和名も学名も琵琶湖畔の膳所から。",f:"地名がそのまま魚の名前になった。",src:["zzrJaw"],c:"確"},
{h:"泥で化粧する卵",b:"粘る卵に砂や泥が付き、目立たなくなる。",f:"雄はその卵塊を守る。",src:["zzrAqt","zzrAic"],c:"確"},
{h:"夜に結婚する",b:"産卵・放精は夕方から夜にかけて。",f:"ヨシやマコモの根元で行われる。",src:["zzrOsk"],c:"確"},
{h:"2010年に二つに分かれた",b:"琵琶湖・淀川のゼゼラの一部が別種に。",f:"淀川系がヨドゼゼラ。目の大きさで見分ける。",src:["zzrKH10","zzrKyoY"],c:"確"},
{h:"アユのおまけで全国へ",b:"琵琶湖産アユの放流に混じって広がった。",f:"霞ヶ浦では1960年以降に確認。",src:["zzrNies"],c:"確"}],
mysteries:[
"卵の数やふ化までの日数は知見乏しい",
"淀川でのゼゼラとヨドゼゼラのすみ分けの例外は要確認",
"移入集団が在来の小魚に与える影響は知見乏しい",
"兵庫などの集団が在来か移入かは要確認",
"雄が卵をどれくらいの期間守るかは知見乏しい"],
mysterySrc:["zzrJaw","zzrNies","zzrHyo","zzrOsk"],
allSrc:["zzrBouz","zzrOsk","zzrKyo","zzrKyoY","zzrHyo","zzrAic","zzrNies","zzrIbk","zzrFb","zzrJaw","zzrKH10","zzrAqt"]
});
